import express from 'express'
import { createContact, getContacts, toggleHandled } from '../controllers/contactController.js'
import tokenExtractor from '../middleware/tokenExtractor.js'

const router = express.Router()

router.post('/', createContact)

router.get('/', tokenExtractor, getContacts)

router.patch('/:id', tokenExtractor, toggleHandled)

export default router