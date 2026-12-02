import express from 'express'
import { createContact, getContacts, toggleHandled } from '../controllers/contactController.js'

const router = express.Router()

router.post('/', createContact)

router.get('/', getContacts)

router.patch('/:id', toggleHandled)

export default router