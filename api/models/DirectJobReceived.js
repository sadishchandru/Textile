const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'DirectJobReceived';

const DirectJobReceived = sequelize.define('DirectJobReceived', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  DirectJobReceivedDate: {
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
  ProductName: {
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
Wages: {
    type: Sequelize.STRING,
    allowNull: false,
},
CurrentWeight: {
    type: Sequelize.STRING,
    allowNull: false,
},
PendingQTY: {
    type: Sequelize.STRING,
    allowNull: false,
},
ReceivedQTY: {
    type: Sequelize.STRING,
    allowNull: false,
},
ModelName: {
    type: Sequelize.STRING,
    allowNull: false,
},
ProductModel: {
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
    type: Sequelize.STRING,
    allowNull: false,
},
NetAmount: {
    type: Sequelize.STRING,
    allowNull: false,
},
}, { tableName });

module.exports = DirectJobReceived;