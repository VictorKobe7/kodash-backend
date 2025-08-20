import { Router } from 'express';
import auth from '../middleware/auth';
import authRoutes from './authRoutes';
import roleRoutes from './roleRoutes';
import userRoutes from './userRoutes';

const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/users', auth, userRoutes)
routes.use('/roles', auth, roleRoutes)

export default routes;
