import { type Request, type Response, type NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
import Token from '../models/Token';
import User from '../models/User';

declare module 'express' {
  interface Request {
    userId?: number;
  }
}

export default async (req: Request, res: Response, next: NextFunction) => {
  const { authorization } = req.headers;
  const [type, token] = authorization?.split(' ') || [];

  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Token inválido' });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET || '') as JwtPayload;

    const tokenSession = await Token.findOne({ where: { token } });

    if (!tokenSession) {
      return res.status(401).json({ error: 'Token inválido' });
    }

    const user = await User.findOne({
      where: {
        id: tokenSession.user_id,
        status: 'Ativo'
      }
    });

    if (!user) {
      return res.status(401).json({ error: 'Usuário não encontrado' });
    }

    req.userId = tokenSession.user_id;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};
