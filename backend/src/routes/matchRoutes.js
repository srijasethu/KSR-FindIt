import { Router } from 'express';
import { getMyMatches, selectMatch } from '../controllers/matchController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/my', getMyMatches);
router.post('/:id/select', selectMatch);

export default router;
