import express from 'express';
import { login } from '../controller/auth.controller.js';
import {
  authMiddleware,
  fetchProfile,
  roleMiddleware,
} from '../middlewares/auth.middleware.js';
const router = express.Router();

router.post('/login', login);
router.put('/role', authMiddleware, roleMiddleware);
router.get('/me', authMiddleware, fetchProfile);

export default router;
