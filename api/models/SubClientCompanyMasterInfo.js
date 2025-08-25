const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'SubClientCompanyMasterInfo';

const SubClientCompanyMasterInfo = sequelize.define('SubClientCompanyMasterInfo', {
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
  ClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ClientContractorName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyAddress: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyTelephone: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyStartingDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyEmail: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyWebsite: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyBusinessType: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyContactName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyContactForH: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyContactMorF: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyContactAddress: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyContacteMail: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyContactTelephone: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyContactPAN: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyPFNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyEISCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyFactoryActNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyTINNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyCSTNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyGSTNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyPANNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyTANNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  SubClientCompanyLicenesNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },

}, { tableName });

module.exports = SubClientCompanyMasterInfo;