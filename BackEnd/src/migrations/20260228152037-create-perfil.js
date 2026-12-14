'use strict';

const { sequelize } = require("../models");

module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.createTable('perfil', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nome: {
        type: Sequelize.STRING,
        allowNull: false
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false
      },

      tipo: {
        type: Sequelize.ENUM('ADMIN', 'CIDADAO', 'GOVERNADOR'),
        allowNull: false
      },

      resetToken: {
        type: sequelize.STRING,
        allowNull: true

      },

      
      tokenExpires: {
        type: sequelize.STRING,
        allowNull: true

      },

      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('perfil');
  }
};