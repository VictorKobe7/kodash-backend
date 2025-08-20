import { Model, DataTypes, type Sequelize } from 'sequelize';

class Role extends Model {
  public id!: number;
  public name!: string;
  public deleted_at!: Date;
  public deleted_by!: number;

  static initModel(sequelize: Sequelize) {
    this.init(
      {
        name: {
          type: DataTypes.STRING,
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
      { sequelize, tableName: 'roles', underscored: true }
    );
  }

  public static associate(models: any) {
    this.hasMany(models.User, { foreignKey: 'role_id', as: 'roles' });
  }
}

export default Role;
