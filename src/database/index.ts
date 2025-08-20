import { Sequelize } from 'sequelize';
import dbConfig from '../config/database';
import User from '../models/User';
import Role from '../models/Role';
import Token from '../models/Token';

const sequelize = new Sequelize(dbConfig);

Token.initModel(sequelize);
User.initModel(sequelize);
Role.initModel(sequelize);

Token.associate(sequelize.models);
User.associate(sequelize.models);
Role.associate(sequelize.models);

export default sequelize;
