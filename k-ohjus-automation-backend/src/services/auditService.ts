import pool from "../db/pool.js";

export const logAction = async (
  action: string,
  details?: string
) => {
  await pool.query(
    `INSERT INTO audit_log (
      action,
      details
    )
    VALUES ($1, $2)`,
    [action, details ?? null]
  );
};