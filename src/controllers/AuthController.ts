import { type Request, type Response } from 'express';
import AuthService from '../services/AuthService';

class AuthController {
  async login(req: Request, res: Response) {
    try {
      const response = await AuthService.login(req.body);
      return res.json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  async me(req: Request, res: Response) {
    try {
      const response = await AuthService.me(req.userId);
      return res.json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }

  async firstAccess(req: Request, res: Response) {
    try {
      const response = await AuthService.firstAccess(req.body);
      return res.status(200).json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  async password(req: Request, res: Response) {
    try {
      const response = await AuthService.password(req.body);
      return res.status(200).json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  };

  async logout(req: Request, res: Response) {
    try {
      const response = await AuthService.logout(req.userId);
      return res.json(response);
    } catch (error: any) {
      res.status(error.statusCode || 500).json({ error: error.message });
    }
  }
}

export default new AuthController();
