import { Request, Response } from 'express'
import pool from '../db/pool.js'

//Function which can be exported
export const createContact = async (
//TypeScript type definitions
  req: Request,
  res: Response
) => {
  try {
    const {
      name,
      company,
      phone,
      email,
      message
    } = req.body
    if (
      !name?.trim() ||
      !email?.trim() ||
      !message?.trim()
    ) {
  return res.status(400).json({
    error: 'Missing required fields'
    })
  }
//Insert new contact from site
    const result = await pool.query(
      `INSERT INTO contacts
       (name, company, phone, email, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, company, phone, email, message]
    )
//Return created contact
    res.status(201).json({
      success: true,
      message: 'Contact created successfully',
      contact: result.rows[0]
})
  } catch (error) {
    console.error(error)

    res.status(500).json({
      success: false,
      error: 'Failed to create contact'
    })
  }
}

export const getContacts = async (
  req: Request,
  res: Response
) => {
  const result = await pool.query(
    'SELECT * FROM contacts ORDER BY created_at DESC'
  )
  res.json(result.rows)
}