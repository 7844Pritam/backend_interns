
import express from 'express';
import authController from '../controllers/authControllers.js';
import authMiddleware from '../middleware/authMiddleware.js';
const router = express.Router();

router.get("/login",authMiddleware,authController);

export default router;