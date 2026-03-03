import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware.js';
import { getMetrics } from './dashboard.controller.js';

const router = Router();
router.get('/metrics', authenticate, authorize('admin'), getMetrics);

export default router;
