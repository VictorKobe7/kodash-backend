import { Request, Response } from 'express';
import RoleService from '../services/RoleService';

class RoleController {
  async getAll(_req: Request, res: Response) {
    try {
      const response = await RoleService.getAll();
      return res.json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const response = await RoleService.getById(Number(req.params.id));
      return res.json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const response = await RoleService.create(req.body);

      if (!response) {
        return res.status(400).json(response);
      }

      return res.status(201).json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  async update(req: Request, res: Response) {
    try {
      const response = await RoleService.update(Number(req.params.id), req.body);
      return res.status(200).json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const response = await RoleService.delete(Number(req.params.id), req.userId);
      return res.status(204).json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }
}

export default new RoleController();
