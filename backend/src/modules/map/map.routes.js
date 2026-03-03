import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';
import { getCampusPins } from './map.controller.js';

const router = Router();
router.get('/pins', authenticate, getCampusPins);

export default router;
