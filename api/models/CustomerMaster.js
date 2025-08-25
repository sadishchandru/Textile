const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'CustomerMaster';

const CustomerMaster = sequelize.define('CustomerMaster', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  CustomerCompanyCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyAddress: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyTelephone: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyStartingDate: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyEmail: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyWebsite: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyBusinessType: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyContactName: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyContactForH: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyContactMorF: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyContactAddress: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyContacteMail: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyContactTelephone: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyContactPAN: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyPFNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyEISCode: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyFactoryActNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyTINNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyCSTNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyGSTNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyPANNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyTANNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },
  CustomerCompanyLicenesNo: {
    type: Sequelize.STRING,
    allowNull: false,
  },

}, { tableName });

module.exports = CustomerMaster;