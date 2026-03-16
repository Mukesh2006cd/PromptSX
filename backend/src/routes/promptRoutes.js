import express from 'express';
import {
  createPrompt,
  getAllPrompts,
  getPromptById,
  updatePrompt,
  deletePrompt,
  likePrompt,
  getTrendingPrompts,
} from '../controllers/promptController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest, createPromptSchema } from '../middleware/validationMiddleware.js';

const router = express.Router();

router.get('/trending', getTrendingPrompts);
router.get('/', getAllPrompts);
router.post('/', protect, validateRequest(createPromptSchema), createPrompt);
router.get('/:id', getPromptById);
router.put('/:id', protect, validateRequest(createPromptSchema), updatePrompt);
router.delete('/:id', protect, deletePrompt);
router.post('/:id/like', protect, likePrompt);

export default router;
