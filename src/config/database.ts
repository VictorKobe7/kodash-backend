import dotenv from 'dotenv';
import { Dialect } from 'sequelize';
dotenv.config({ path: '.env' });

export default {
  dialect: process.env.DB_DRIVE as Dialect || 'mysql',
  host: process.env.DB_HOST || 'localhost',
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_DATABASE || 'kodash',
  drive: process.env.DB_DRIVE || 'mysql',
  port: process.env.DB_DATABASE_PORT as unknown as number || 3306,
  define: {
    timestamps: true,
    underscored: true
  }
};
