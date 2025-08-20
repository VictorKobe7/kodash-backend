import User from '../models/User';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import Token from '../models/Token';
import Role from '../models/Role';
import { createError } from '../utils/CreateErrors';

class AuthService {
  async login(data: Record<string, any>) {
    const user = await User.findOne({
      where: {
        email: data.email,
        status: 'Ativo',
        first_access: false,
        deleted_at: null,
        deleted_by: null
      }
    });

    if (!user || !await bcrypt.compare(data.password, user.password || '')) {
      throw createError('Usuário ou senha inválidos', 401);
    }

    try {
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || '', { expiresIn: '1d' });

      const expirationDate = new Date();
      expirationDate.setDate(expirationDate.getDate() + 1);

      await Token.create({
        user_id: user.id,
        role_id: user.role_id,
        token,
        expires_at: expirationDate
      });

      return { token };
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao realizar o login', 500);
    }
  }

  async me(userId: number | undefined) {
    try {
      const user = await User.findByPk(userId, {
        attributes: ['id', 'name', 'email', 'first_access'],
        include: [{
          model: Role,
          as: 'roles',
          attributes: ['name']
        }]
      });

      return user;
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao buscar o usuário', 500);
    }
  }

  async firstAccess(data: Record<string, any>) {
    const user = await User.findOne({
      where: {
        cpf: data.cpf,
        status: 'Ativo'
      }
    });

    if (!user) {
      throw createError('Usuário não encontrado', 400);
    }

    if (!user.first_access) {
      throw createError('Usuário já possui acesso', 403);
    }

    try {
      await user.update({
        password: await bcrypt.hash(data.password, 10),
        first_access: false
      })
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao atualizar o registro', 500);
    }
  }

  async password(data: Record<string, any>) {
    const user = await User.findOne({
      where: {
        cpf: data.cpf,
        status: 'Ativo'
      }
    });

    if (!user) {
      throw createError('Usuário não encontrado', 400);
    }

    if (user.first_access) {
      throw createError('Usuário não possui acesso', 403);
    }

    try {
      await user.update({
        password: await bcrypt.hash(data.password, 10),
        first_access: false
      })
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao atualizar o registro', 500);
    }
  }

  async logout(userId: number | undefined) {
    try {
      const lastToken = await Token.findOne({
        where: { user_id: userId },
        order: [['createdAt', 'DESC']]
      });

      if (lastToken) {
        await lastToken.update({
          token: null,
          expires_at: new Date()
        });
      }
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao realizar o logout', 500);
    }
  }
}

export default new AuthService();
