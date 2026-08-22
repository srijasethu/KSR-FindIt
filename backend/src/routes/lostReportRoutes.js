import { Router } from 'express';
import {
  createLostReport,
  getActiveLostReports,
  getLostReportById,
  getMyLostReports,
  updateLostReport,
  markLostAsFoundSelf,
  deleteLostReport,
} from '../controllers/lostReportController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { uploadLostImage } from '../middleware/uploadMiddleware.js';

const router = Router();

// Public / Active listings
router.get('/', getActiveLostReports);

// User's own lost reports
router.get('/my', authMiddleware, getMyLostReports);

// Single report details
router.get('/:id', getLostReportById);

// Protected creation and lifecycle actions
router.post('/', authMiddleware, uploadLostImage.single('image'), createLostReport);
router.put('/:id', authMiddleware, uploadLostImage.single('image'), updateLostReport);
router.post('/:id/mark-found', authMiddleware, markLostAsFoundSelf);
router.delete('/:id', authMiddleware, deleteLostReport);

export default router;
