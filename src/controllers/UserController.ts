import { Request, Response } from 'express';
import UserService from '../services/UserService';

class UserController {
  async getAll(_req: Request, res: Response) {
    try {
      const response = await UserService.getAll();
      return res.json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const response = await UserService.getById(Number(req.params.id));
      return res.json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const response = await UserService.create(req.body);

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
      const response = await UserService.update(Number(req.params.id), req.body);
      return res.status(200).json(response);
    } catch (error: any) {
      console.log(error);
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  async updatePassword(req: Request, res: Response) {
    try {
      const response = await UserService.updatePassword(Number(req.params.id), req.userId, req.body.currentPassword, req.body.password);
      return res.status(200).json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  async delete(req: Request, res: Response) {
    try {
      const response = await UserService.delete(Number(req.params.id), req.userId);
      return res.status(204).json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };
}

export default new UserController();
