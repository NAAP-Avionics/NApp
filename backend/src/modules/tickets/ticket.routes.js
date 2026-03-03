import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, authorize } from '../../middleware/auth.middleware.js';
import { validate } from '../../middleware/validate.middleware.js';
import { createTicket, getMyTickets, updateTicketStatus, listTickets } from './ticket.controller.js';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  [body('category').isIn(['Facilities', 'IT', 'Academic', 'Safety', 'Others']), body('description').isLength({ min: 10 })],
  validate,
  createTicket
);
router.get('/me', authorize('student', 'instructor', 'admin'), getMyTickets);
router.get('/', authorize('instructor', 'admin'), listTickets);
router.patch('/:id/status', authorize('instructor', 'admin'), [body('status').isIn(['Submitted', 'In Review', 'Resolved'])], validate, updateTicketStatus);

export default router;
