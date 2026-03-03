import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth.middleware.js';
import { listUsers, assignDepartment } from './user.controller.js';

const router = Router();

router.use(authenticate, authorize('admin'));
router.get('/', listUsers);
router.patch('/:id/department', assignDepartment);

export default router;
