const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'RAWMaterial';

const RAWMaterial = sequelize.define('RAWMaterial', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  RAWMaterialType: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  RAWMaterial: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  StocktQty: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  
}, { tableName });

module.exports = RAWMaterial;