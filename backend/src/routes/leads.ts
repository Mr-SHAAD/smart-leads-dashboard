import { Router } from 'express';
import { getLeads, createLead, updateLead, deleteLead, exportCSV } from '../controllers/leadController';
import { protect, adminOnly } from '../middleware/auth';

const router = Router();
router.use(protect);
router.get('/', getLeads);
router.get('/export', exportCSV);
router.post('/', createLead);
router.put('/:id', updateLead);
router.delete('/:id', adminOnly, deleteLead);

export default router;
