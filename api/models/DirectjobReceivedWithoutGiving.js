const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'DirectjobReceivedWithoutGiving';

const DirectjobReceivedWithoutGiving = sequelize.define('DirectjobReceivedWithoutGiving', {
    ID: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    DirectJobReceivedWithoutGivingDate: {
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
    ClientCompanyDirectorName: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    SubClientCompanyName: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    SubClientCompanyDirectorName: {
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
    ProductName: {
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

module.exports = DirectjobReceivedWithoutGiving;