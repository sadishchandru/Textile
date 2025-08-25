const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'SubClientBankInfo';

const SubClientBankInfo = sequelize.define('SubClientBankInfo', {
  ID:{
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  MainCompany: {
    type: Sequelize.STRING,
  },
  ClientCompany: {
    type: Sequelize.STRING,
  },
  SubClientCompany: {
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

module.exports = SubClientBankInfo;