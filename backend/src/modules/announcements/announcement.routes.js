import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, authorize } from '../../middleware/auth.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { createAnnouncement, getAnnouncements } from './announcement.controller.js';

const router = Router();

router.get('/', authenticate, getAnnouncements);
router.post(
  '/',
  authenticate,
  authorize('admin', 'instructor'),
  [body('title').isLength({ min: 5 }), body('content').isLength({ min: 10 }), body('category').isIn(['Academic', 'Events', 'Emergency', 'Aviation Training Updates'])],
  validate,
  createAnnouncement
);

export default router;
