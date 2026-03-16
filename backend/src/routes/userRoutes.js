import express from 'express';
import { getUserProfile, updateProfile, getUserPrompts } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:userId', getUserProfile);
router.put('/profile', protect, updateProfile);
router.get('/:userId/prompts', getUserPrompts);

export default router;
