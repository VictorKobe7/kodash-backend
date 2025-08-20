import { Router } from 'express';
import RoleController from '../controllers/RoleController';

const roleRoutes = Router();

roleRoutes.get('/', RoleController.getAll);
roleRoutes.get('/:id', RoleController.getById);
roleRoutes.post('/', RoleController.create);
roleRoutes.put('/:id', RoleController.update);
roleRoutes.delete('/:id', RoleController.delete);

export default roleRoutes;
