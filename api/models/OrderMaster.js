const Sequelize = require('sequelize');

const sequelize = require('../config/database');


const tableName = 'OrderMaster';

const OrderMaster = sequelize.define('OrderMaster', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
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
  ProductType: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  MaterialWeight: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ProductColor: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  RawMaterialName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Quantity: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  DeliveryDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Status: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  TotalRawMaterial: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  WagesForEmployee: {
    type: Sequelize.STRING,
    allowNull: false,
  },
}, { tableName });


// OrderMaster.belongsTo(ProductModel);

module.exports = OrderMaster;