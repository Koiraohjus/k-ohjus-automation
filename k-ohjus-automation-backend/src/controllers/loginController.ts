import { Request, Response} from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import pool from '../db/pool.js'
import { adminLoginsCounter } from '../metrics.js'
import { logAction } from "../services/auditService.js";

export const login = async (
    req: Request,
    res: Response
) => {
    const { username, password} = req.body
     try {
    const result = await pool.query(
      `SELECT *
       FROM users
       WHERE username = $1`,
      [username]
    )

    const user = result.rows[0]
    if (!user) {
      return res.status(401).json({
        error: 'Invalid username or password'       
      })
    }
    const passwordCorrect = await bcrypt.compare(
      password,
      user.password_hash
    )

    if (!passwordCorrect) {
      return res.status(401).json({
        error: 'Invalid username or password'
      })
    }

    const token = jwt.sign(
      {
        username: user.username,
        id: user.id
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: '7d'
      }
    )
    adminLoginsCounter.inc()

    await logAction(
      "ADMIN_LOGIN",
      `User: ${username}`
    )

    res.status(200).json({
      token,
      username: user.username
    })

  } catch (error) {
    console.error(error)

    res.status(500).json({
      error: 'Login failed'
    })
  }
}