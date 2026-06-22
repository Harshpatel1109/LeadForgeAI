import { Router } from 'express';
import { generateLeads } from '../controllers/leadController.js';

const router = Router();

// POST /api/leads/generate
// TODO: Connect auth middleware layer
router.post('/generate', generateLeads);

export default router;
