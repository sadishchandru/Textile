const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'CustomerBanking';

const CustomerBanking = sequelize.define('CustomerBanking', {
  ID:{
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  MainCompany: {
    type: Sequelize.STRING,
  },
  BankName: {
    type: Sequelize.STRING,
  },
  BankAcNo: {
    type: Sequelize.STRING,
  },
  BranchCode: {
    type: Sequelize.STRING,
  },
  BranchName: {
    type: Sequelize.STRING,
  },
  IFSCode: {
    type: Sequelize.STRING,
  },
  Address: {
    type: Sequelize.STRING,
  },
}, { tableName });

module.exports = CustomerBanking;