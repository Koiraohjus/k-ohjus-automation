import { Request, Response } from 'express'
import pool from '../db/pool.js'

export const getAuditLog = async (
  _req: Request,
  res: Response
) => {
  const result = await pool.query(`
    SELECT *
    FROM audit_log
    ORDER BY created_at DESC
    LIMIT 50
  `);

  res.json(result.rows);
}