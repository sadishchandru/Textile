const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'JobReallocation';

const JobReallocation = sequelize.define('JobReallocation', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  JobReallocationDate: {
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
  RawMaterialName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  RawMaterialType: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductModel: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductColor: {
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
  PendingQty: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ReceivedQTY: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ReAllocationEmployeeCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ReAllocationEmployeeName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ReAllocationCustomerName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  DirectorName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubContractor: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Quantity: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Weight: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Excess: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Shortage: {
    type: Sequelize.STRING,
    allowNull: false,
  },
}, { tableName });

module.exports = JobReallocation;