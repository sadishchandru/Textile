const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'DirectJobGiving';

const DirectJobGiving = sequelize.define('DirectJobGiving', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  DirectJobGivingDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  EmployeeCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  EmployeeName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  MainCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  MainCompanyDirectorName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyDirectorName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyDirectorName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ModelName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ModelCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductSize: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductColor: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Quantity: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Weight: {
    type: Sequelize.STRING,
    allowNull: false
  },
}, { tableName });

module.exports = DirectJobGiving;