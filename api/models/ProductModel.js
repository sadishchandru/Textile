const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'ProductModel';

const ProductModel = sequelize.define('ProductModel', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  ProductModelDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  RawMaterialType: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  RawMaterialName: {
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
  RawMaterialStock: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  RequiredRawMaterialWeightorItem: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  WagesForOne: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  
}, { tableName });

module.exports = ProductModel;