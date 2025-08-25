const Sequelize = require('sequelize');

const sequelize = require('../config/database');

const tableName = 'EmployeeMaster';

const EmployeeMaster = sequelize.define('EmployeeMaster', {
  ID: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  MainCompanyName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  MainCompanyDirectorName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  ClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  ClientContractorName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  SubClientCompanyCode: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  SubClientCompanyName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  EmployeeCode: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  EmployeeName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  PermanentAddess: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  PVillageArea: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  CorrespondenceAddress: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  CVillageArea: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  EmailAddress: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  EmployeeTelephone: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  AadharCardNo: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  VoterId: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  DrivingLicenseNo: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  PANNO: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  PassPortNo: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  IdentityMarks: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  DateOfBirth: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  Gender: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  BloodGroup: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  FathersHusbandName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  MotherName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  MaritalStatus: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  JoiningDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  ResigningDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  ResigningReason: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  EmployeeBankName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  BankAddress: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  SalaryACNO: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  PaymentMode: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  AccountType: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  BankReFNo: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  WardCircleRange: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  PolicyNo: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  PolicyTerm: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  LICID: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  AnnualRenewableDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  PFApplicable: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  FPFNo: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  FPFJoiningDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  FPFLastDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  PensionApplicable: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  FPensionJoiningDate: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  ESIApplicable: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  ESINo: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  ESIJoiningDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  ESILastDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  LocalOffice: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  ESIDispensary: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  FamilyMembersName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  RelationWith: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  FamilyMembersDOB: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  Residing: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  FamilyMembersRemarks: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  NomineesName: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  NomineesRelationWith: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  NomineesFamilyMembersDOB: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  NomineesResiding: {
    type: Sequelize.STRING,
    allowNull: true,
  },
  NomineesRemarks: {
    type: Sequelize.STRING,
    allowNull: true,
  },

}, { tableName });

module.exports = EmployeeMaster;



