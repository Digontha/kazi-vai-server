import express from 'express';
import { authController } from './user.controller';


const router = express.Router();

router.post('/admin/login', authController.loginAdminHandler);
router.post('/admin/create', authController.createAdminHandler);

export const AuthRoutes = router;
