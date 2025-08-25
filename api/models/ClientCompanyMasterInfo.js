const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'ClientCompanyMasterInfo';

const ClientCompanyMasterInfo = sequelize.define('ClientCompanyMasterInfo', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  MainCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  MainCompanyDirectorName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyAddress: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyTelephone: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyStartingDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyEmail: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyWebsite: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyBusinessType: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyContactName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyContactForH: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyContactMorF: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyContactAddress: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyContacteMail: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyContactTelephone: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyContactPAN: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyPFNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyEISCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyFactoryActNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyTINNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyCSTNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyGSTNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyPANNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyTANNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientCompanyLicenesNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },

}, { tableName });

module.exports = ClientCompanyMasterInfo;