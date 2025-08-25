const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'ProductMaster';

const ProductMaster = sequelize.define('ProductMaster', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  ProductName: {
    type: Sequelize.STRING,
    // allowNull: false,
  },
  SizeName: {
    type: Sequelize.STRING,
    // allowNull: false,
  },
  ColourName: {
    type: Sequelize.STRING,
    // allowNull: false,
  },
  
}, { tableName });

module.exports = ProductMaster;