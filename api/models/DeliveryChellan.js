const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'DeliveryChellan';

const DeliveryChellan = sequelize.define('DeliveryChellan', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  DCNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  DCDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  DirectorName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Contractor: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompany: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubContractor: {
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
  ProductName: {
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
    type: Sequelize.STRING,
    allowNull: false,
  },
  AvlQty: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Weight: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  AvlWeight: {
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
  OrderQty: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  OrderWight: {
    type: Sequelize.STRING,
    allowNull: false,
  },
}, { tableName });

module.exports = DeliveryChellan;