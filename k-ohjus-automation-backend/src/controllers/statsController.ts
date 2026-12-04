import { Request, Response } from 'express'
import pool from '../db/pool.js'
import { client } from "../metrics.js";

export const getStats = async (
  req: Request,
  res: Response
) => {
  const metrics = await client.register.getMetricsAsJSON();

const created =
    metrics.find(
      m => m.name === "contacts_created_total"
    )?.values?.[0]?.value || 0;

  const deleted =
    metrics.find(
      m => m.name === "contacts_completed_total"
    )?.values?.[0]?.value || 0;

  res.json({
    created,
    deleted,
  })
};