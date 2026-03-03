import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';
import { getMyNotifications, broadcastEmergency } from './notification.controller.js';

const router = Router();

router.get('/', authenticate, getMyNotifications);
router.post('/emergency-broadcast', authenticate, broadcastEmergency);

export default router;
