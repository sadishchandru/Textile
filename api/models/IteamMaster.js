const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'IteamMaster';

const IteamMaster = sequelize.define('IteamMaster', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  ItemMasterDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  RawMaterialType: {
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
  RequiredRaw: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  WagesForOne: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  
}, { tableName });

module.exports = IteamMaster;