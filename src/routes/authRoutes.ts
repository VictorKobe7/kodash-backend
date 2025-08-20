import { Router } from 'express';
import AuthController from '../controllers/AuthController';
import auth from '../middleware/auth';

const authRoutes = Router();

authRoutes.post('/login', AuthController.login);
authRoutes.get('/me', auth, AuthController.me);
authRoutes.post('/first-access', AuthController.firstAccess);
authRoutes.post('/password', AuthController.password);
authRoutes.post('/logout', auth, AuthController.logout);

export default authRoutes;
