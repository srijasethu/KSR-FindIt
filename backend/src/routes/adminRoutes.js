import { Router } from 'express';
import {
  getDisputes,
  resolveDispute,
  getPrivateFoundVault,
  getPlatformMetrics,
} from '../controllers/adminController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { adminMiddleware } from '../middleware/adminMiddleware.js';

const router = Router();

router.use(authMiddleware, adminMiddleware);

router.get('/disputes', getDisputes);
router.post('/disputes/:id/resolve', resolveDispute);
router.get('/found-vault', getPrivateFoundVault);
router.get('/metrics', getPlatformMetrics);

export default router;
