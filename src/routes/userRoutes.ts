import UserController from '../controllers/UserController';
import { Router } from 'express';

const userRoutes = Router();

userRoutes.get('/', UserController.getAll);
userRoutes.get('/:id', UserController.getById);
userRoutes.post('/', UserController.create);
userRoutes.put('/:id', UserController.update);
userRoutes.put('/password/:id', UserController.updatePassword);
userRoutes.delete('/:id', UserController.delete);

export default userRoutes;
