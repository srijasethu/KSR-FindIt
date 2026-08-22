import { Router } from 'express';
import {
  createFoundReport,
  getMyFoundReports,
  getFoundReportById,
  updateFoundReport,
  deleteFoundReport,
  getPrivateFoundImage,
} from '../controllers/foundReportController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { uploadFoundImage } from '../middleware/uploadMiddleware.js';

const router = Router();

// Strictly authenticated (Zero public listing!)
router.use(authMiddleware);

router.post('/', uploadFoundImage.single('image'), createFoundReport);
router.get('/my', getMyFoundReports);
router.get('/:id', getFoundReportById);
router.put('/:id', uploadFoundImage.single('image'), updateFoundReport);
router.delete('/:id', deleteFoundReport);

// Protected private found image serving (Section 53)
router.get('/:id/image', getPrivateFoundImage);

export default router;
