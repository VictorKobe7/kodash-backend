import { Op } from 'sequelize';
import Role from '../models/Role';
import User from '../models/User';
import { createError } from '../utils/CreateErrors';

interface CreateProps {
  name: string
}

class RoleService {
  async getAll() {
    try {
      const roles = await Role.findAll({
        where: {
          deleted_by: {
            [Op.is]: null
          },
          deleted_at: {
            [Op.is]: null
          }
        },
      });

      return roles;
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao buscar os perfis', 500);
    }
  }

  async getById(id: number) {
    try {
      const role = await Role.findByPk(id);
      return role;
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao buscar o perfil', 500);
    }
  }

  async create({ name }: CreateProps) {
    const existing = await Role.findOne({
      where: {
        name,
        deleted_at: null,
        deleted_by: null
      }
    });

    if (existing) {
      throw createError('Perfil já cadastrado', 409);
    }

    try {
      const role = await Role.create({ name });
      return role.id;
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao cadastrar o perfil', 500);
    }
  }

  async update(id: number, data: Record<string, any>) {
    const role = await Role.findByPk(id);

    if (!role) {
      throw createError('Perfil não encontrado', 400);
    }

    if (role.name === 'Admin') {
      throw createError('Perfil Admin não pode ser alterado', 403);
    }

    const existing = await Role.findOne({
      where: {
        id: { [Op.ne]: id },
        name: data.name,
        deleted_at: null,
        deleted_by: null
      }
    });

    if (existing) {
      throw createError('Perfil já cadastrado', 409);
    }

    try {
      await role.update(data);
      return role.id;
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao atualizar o perfil', 500);
    }
  }

  async delete(id: number, userId: number | undefined) {
    const user = await User.findOne({
      where: { role_id: id }
    });

    if (user) {
      throw createError('Perfil possui usuários cadastrados', 403);
    }

    const role = await Role.findByPk(id);

    try {
      await role?.update({
        deleted_at: new Date(),
        deleted_by: userId
      });
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao excluir o perfil', 500);
    }
  }
}

export default new RoleService();
