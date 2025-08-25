const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'JobGiving';

const JobGiving = sequelize.define('JobGiving', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  GivenType: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  JobGivenDate: {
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
  CompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompany: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  DirectorName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  OrderNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  OrderDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerName: {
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
  RawMaterial: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Type: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Quantity: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  AvlQty: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  Weight: {
    type: Sequelize.INTEGER,
    allowNull: false
  },
  AvlWeight: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  Excess: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  Shortage: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
}, { tableName });

module.exports = JobGiving;