const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'CompanyMasterInfo';

const CompanyMasterInfo = sequelize.define('CompanyMasterInfo', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  ComCcode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  // ComType: {
  //   type: Sequelize.STRING,
  //   allowNull: false,
  // },
  ComOffAdd: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  Comstate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComStdCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComPhone: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComDatestart: {
    type: Sequelize.DATE,
    allowNull: false,
  },
  // ComPin: {
  //   type: Sequelize.STRING,
  //   allowNull: false,
  // },
  ComEmail: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComWebsite: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComNature: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  CAuthorName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CAFathername: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CAGender: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CAAddress: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CAstate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CApin: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CAEmail: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CAStdCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CAPhoneno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CAMobile: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CAPan: {
    type: Sequelize.STRING,
    allowNull: false,
  },

  CAPFno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  
  ComPFdate: {
    type: Sequelize.DATE,
    allowNull: false,
  },
  ComESIno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComESIdate: {
    type: Sequelize.DATE,
    allowNull: false,
  },
  ComFactoryNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComCSTno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComSSLno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComPFno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComPanno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComTanno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComTINno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  ComLicenseno: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CBankname: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CBankAccountName: {
    type: Sequelize.STRING,
  },
  cBankAcNo: {
    type: Sequelize.STRING,
  },
  cBranchCode: {
    type: Sequelize.STRING,
  },
  cBranchName: {
    type: Sequelize.STRING,
  },
  cIFSCode: {
    type: Sequelize.STRING,
  },
  cAddress: {
    type: Sequelize.STRING,
  },

}, { tableName });

module.exports = CompanyMasterInfo;