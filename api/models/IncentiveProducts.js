const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'IncentiveProducts';

const IncentiveProducts = sequelize.define('IncentiveProducts', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  IncentiveDate: {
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
  DurationPeriod: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  
}, { tableName });

module.exports = IncentiveProducts;