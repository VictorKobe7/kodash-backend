import { Op } from 'sequelize';
import Role from '../models/Role';
import User from '../models/User';
import bcrypt from 'bcrypt';
import { createError } from '../utils/CreateErrors';

interface CreateProps {
  name: string,
  email: string,
  cpf: string,
  role_id: number
}

class UserService {
  async getAll() {
    try {
      const users = await User.findAll({
        where: {
          deleted_by: {
            [Op.is]: null
          },
          deleted_at: {
            [Op.is]: null
          }
        },
        attributes: ['id', 'name', 'email', 'status'],
        include: [{
          model: Role,
          as: 'roles',
          attributes: ['name']
        }]
      });

      return users;
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao buscar usuários', 500);
    }
  }

  async getById(id: number) {
    try {
      const user = await User.findByPk(id);
      return user;
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao buscar o usuário', 500);
    }
  }

  async create({ name, email, cpf, role_id }: CreateProps) {
    const fieldsToCheck = [
      { field: 'email', value: email, label: 'E-mail' },
      { field: 'cpf', value: cpf, label: 'CPF' }
    ];

    const existingFields: string[] = [];

    await Promise.all(fieldsToCheck.map(async ({ field, value, label }) => {
      const existingField = await User.findOne({
        where: {
          [field]: value
        }
      });

      if (existingField) {
        existingFields.push(label);
      }
    }));

    if (existingFields.length > 0) {
      throw createError(`${existingFields.join(', ')} já cadastrado(s)`, 409);
    }

    try {
      const user = await User.create({ name, email, cpf, role_id });
      return user.id;
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao cadastrar o usuário', 500);
    }
  }

  async update(id: number, data: Record<string, any>) {
    const user = await User.findByPk(id);

    if (!user) {
      throw createError('Usuário não encontrado', 400);
    }

    const fieldsToCheck = [
      { field: 'email', value: data.email, label: 'E-mail' },
      { field: 'cpf', value: data.cpf, label: 'CPF' },
    ];

    const existingFields: string[] = [];

    await Promise.all(fieldsToCheck.map(async ({ field, value, label }) => {
      const existingField = await User.findOne({
        where: {
          [field]: value,
          id: { [Op.ne]: id }
        }
      });

      if (existingField) {
        existingFields.push(label);
      }
    }));

    if (existingFields.length > 0) {
      throw createError(`${existingFields.join(', ')} já cadastrado(s)`, 409);
    }

    data.status = data.status === true || data.status === 'Ativo' ? 'Ativo' : 'Inativo';

    try {
      await user.update(data);
      return user.id;
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao atualizar o usuário', 500);
    }
  }

  async updatePassword(id: number, userId: number | undefined, currentPassword: string, password: string) {
    const user = await User.findByPk(id);

    if (!user || user.id !== userId) {
      throw createError('Usuário não encontrado', 400);
    }

    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);

    if (!isPasswordValid) {
      throw createError('Senha atual inválida', 400);
    }

    try {
      await user.update({
        password: await bcrypt.hash(password, 10)
      })
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao atualizar o registro', 500);
    }
  }

  async delete(id: number, userId: number | undefined) {
    if (!id || !userId) {
      throw createError('Usuário não encontrado', 400);
    }

    if (id === userId) {
      throw createError('Usuário não pode ser excluído', 403);
    }

    const user = await User.findByPk(id);

    if (!user) {
      throw createError('Usuário não encontrado', 400);
    }

    try {
      await user.update({
        deleted_at: new Date(),
        deleted_by: userId,
        status: 'Inativo'
      });
    } catch (e: any) {
      console.error(e);
      throw createError('Erro ao excluir o usuário', 500);
    }
  }
}

export default new UserService();
