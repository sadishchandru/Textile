const Sequelize = require('sequelize');

const sequelize = require('../config/database');
const tableName = 'JobReceived';

const JobReceived = sequelize.define('JobReceived', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  JobReceivedDate: {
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
  RawMaterial: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Type: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Quantity: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Weight: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  Wages: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  CurrentWeight: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  PendingQTY: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  ReceivedQTY: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  ModelName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductCode: {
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
  IncentiveApplicable: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  BeforeDays: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  AfterDays: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  BalanceWeight: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Conveyance: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Deduction: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Incentive: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Total: {
    type: Sequelize.INTEGER,
    allowNull: true,
  },
  NetAmount: {
    type: Sequelize.INTEGER,
    allowNull: true,
  },
  
}, { tableName });

module.exports = JobReceived;