import { Model, DataTypes, type Sequelize } from 'sequelize';

class Token extends Model {
  public id!: number;
  public user_id!: number;
  public role_id!: string;
  public token!: string;
  public expires_at!: Date;

  static initModel(sequelize: Sequelize): void {
    this.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true
        },
        user_id: {
          type: DataTypes.INTEGER,
          allowNull: false
        },
        role_id: {
          type: DataTypes.STRING,
          allowNull: false
        },
        token: {
          type: DataTypes.STRING,
          allowNull: true
        },
        expires_at: {
          type: DataTypes.DATE,
          allowNull: false
        }
      },
      {
        sequelize,
        tableName: 'tokens'
      }
    );
  }

  static associate(models: any) {
    this.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
  }
}

export default Token;
