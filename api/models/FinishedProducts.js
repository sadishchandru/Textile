const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'FinishedProducts';

const FinishedProducts = sequelize.define('FinishedProducts', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  ProductDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ModelCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ModelName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductSize: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  WagesForOne: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  
}, { tableName });

module.exports = FinishedProducts;