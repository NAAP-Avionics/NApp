import { Router } from 'express';
import { body } from 'express-validator';
import { validate } from '../../middleware/validate.middleware.js';
import { forgotPassword, login, register } from './auth.controller.js';

const router = Router();

router.post(
  '/register',
  [body('studentId').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 8 }), body('role').isIn(['student', 'instructor', 'admin'])],
  validate,
  register
);
router.post('/login', [body('email').isEmail(), body('password').notEmpty()], validate, login);
router.post('/forgot-password', [body('email').isEmail()], validate, forgotPassword);

export default router;
