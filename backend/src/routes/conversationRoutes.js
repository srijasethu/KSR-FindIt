import { Router } from 'express';
import {
  getConversations,
  getConversationById,
  createConversation,
  sendMessage,
  updateVerificationRating,
  scheduleHandover,
  confirmHandover,
} from '../controllers/conversationController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', getConversations);
router.get('/:id', getConversationById);
router.post('/', createConversation);
router.post('/:id/messages', sendMessage);

// Verification and Safe Handover
router.post('/:id/verification', updateVerificationRating);
router.post('/:id/handover', scheduleHandover);
router.post('/:id/handover/confirm', confirmHandover);

export default router;
