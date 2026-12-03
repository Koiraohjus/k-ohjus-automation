import express from 'express'
import { createContact, getContacts, toggleHandled, deleteContact} from '../controllers/contactController.js'
import tokenExtractor from '../middleware/tokenExtractor.js'

const router = express.Router()

router.post('/', createContact)

router.get('/', tokenExtractor, getContacts)

router.patch('/:id', tokenExtractor, toggleHandled)

router.delete('/:id', tokenExtractor, deleteContact)

export default router