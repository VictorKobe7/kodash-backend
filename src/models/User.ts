import { Model, DataTypes, type Sequelize } from 'sequelize';

class User extends Model {
  public id!: number;
  public name!: string;
  public email!: string;
  public password!: string;
  public cpf!: string;
  public role_id!: number;
  public status!: string;
  public first_access!: boolean;
  public deleted_at!: Date;
  public deleted_by!: number;

  static initModel(sequelize: Sequelize) {
    this.init(
      {
        name: {
          type: DataTypes.STRING,
          allowNull: false
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true
        },
        password: {
          type: DataTypes.STRING,
          allowNull: true
        },
        cpf: {
          type: DataTypes.STRING,
          allowNull: false
        },
        status: {
          type: DataTypes.ENUM('Ativo', 'Inativo'),
          allowNull: false,
          defaultValue: 'Ativo'
        },
        first_access: {
          type: DataTypes.BOOLEAN,
          defaultValue: true,
          allowNull: false
        },
        deleted_at: {
          type: DataTypes.DATE,
          allowNull: true
        },
        deleted_by: {
          type: DataTypes.INTEGER,
          allowNull: true,
          references: {
            model: 'users',
            key: 'id'
          }
        }
      },
      { sequelize, tableName: 'users', underscored: true }
    );
  }

  static associate(models: any) {
    this.belongsTo(models.Role, { foreignKey: 'role_id', as: 'roles' });
    this.hasMany(models.Token, { foreignKey: 'user_id', as: 'token' });
  }
}

export default User;
