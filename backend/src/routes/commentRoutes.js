import express from 'express';
import {
  createComment,
  getCommentsByPrompt,
  deleteComment,
  likeComment,
} from '../controllers/commentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequest, commentSchema } from '../middleware/validationMiddleware.js';

const router = express.Router({ mergeParams: true });

router.get('/', getCommentsByPrompt);
router.post('/', protect, validateRequest(commentSchema), createComment);
router.delete('/:commentId', protect, deleteComment);
router.post('/:commentId/like', protect, likeComment);

export default router;
