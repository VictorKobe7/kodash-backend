'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('roles', 'deleted_by', {
      type: Sequelize.INTEGER,
      allowNull: true,
      after: 'deleted_at',
      references: {
        model: 'users',
        key: 'id'
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('roles', 'deleted_by');
  }
};
