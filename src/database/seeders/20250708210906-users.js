'use strict';

const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('users', [
      {
        name: 'Admin',
        email: 'admin@example.com',
        password: await bcrypt.hash('123456', 10),
        cpf: '92616527006',
        role_id: 1,
        first_access: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'User',
        email: 'user@example.com',
        password: await bcrypt.hash('123456', 10),
        cpf: '54176413085',
        role_id: 2,
        first_access: false,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
