import express from 'express'
import { getAuditLog} from '../controllers/auditController.js'
import tokenExtractor from '../middleware/tokenExtractor.js'

const router = express.Router()

router.get("/", tokenExtractor, getAuditLog);

export default router;