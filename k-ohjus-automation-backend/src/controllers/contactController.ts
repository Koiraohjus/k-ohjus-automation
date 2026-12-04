import { Request, Response } from 'express'
import pool from '../db/pool.js'
import { sendContactNotification, sendConfirmationEmail } from "../services/emailService.js"
import { contactsCreatedCounter , contactsCompletedCounter, emailsSentCounter } from '../metrics.js'
import { logAction } from "../services/auditService.js";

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
    contactsCreatedCounter.inc()
    await logAction(
      "CONTACT_CREATED",
      email
    );
    const contact = {
      name,
      company,
      phone,
      email,
      message,
    };

//Return created contact
    res.status(201).json({
      success: true,
      message: 'Contact created successfully',
      contact: result.rows[0]
      }      
    )
    try {
      await sendContactNotification(contact);
      emailsSentCounter.inc()
    } catch (error) {
      console.error(error)
    }
    try{
      await sendConfirmationEmail(contact);
       emailsSentCounter.inc()
    } catch (error) {
      console.error(error)
    }
     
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
  try {const result = await pool.query(
    'SELECT * FROM contacts ORDER BY created_at DESC'
  )
  res.status(200).json(result.rows)
}  catch (error) {
    console.error(error)
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve contacts'
    })
  }
}

export const toggleHandled = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params
    const result = await pool.query(
      `UPDATE contacts
      SET handled = NOT handled
      WHERE id = $1
      RETURNING *`,
      [id]
    )
  
    res.status(200).json(result.rows[0])
  }catch (error){
    console.error(error)
    res.status(500).json({
      error: 'Failed to update contact'
    })
  }
}

export const deleteContact = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params

    await pool.query(
      `DELETE FROM contacts
       WHERE id = $1`,
      [id]
    )
    contactsCompletedCounter.inc()

    const contactResult = await pool.query(
      `SELECT name, email
      FROM contacts
      WHERE id = $1`,
      [id]
    );
    const contact = contactResult.rows[0];
    await logAction(
      "CONTACT_DELETED",
      `${contact.name} (${contact.email})`
    );
    res.status(204).end()

  } catch (error) {
    console.error(error)

    res.status(500).json({
      error: 'Failed to delete contact'
    })
  }
}
