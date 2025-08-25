var faker = require('faker');
const ClientBankInfo = require('../../models/ClientBankInfo');
const SubClientBankInfo = require('../../models/SubClientBankInfo');
const CompanyMasterInfo = require('../../models/CompanyMasterInfo');
const EmployeeMaster = require('../../models/EmployeeMaster');
const ClientCompanyMasterInfo = require('../../models/ClientCompanyMasterInfo');
const SubClientCompanyMasterInfo = require('../../models/SubClientCompanyMasterInfo');
const MainBankInfo = require('../../models/MainBankInfo');
const RAWMaterial = require('../../models/RAWMaterial');
const User = require('../../models/User');


const COUNT = 10;

const fixtureError = (err) => {
    console.info('Problem in the fixture', err);
}

exports.insertAdminUser = async () => {

    let adminUsers = [
        {
            email: 'ramesh@gleamingsoftware.com',
            password:  'Gleaming!2#'
        },
        {
            email: 'sadish@gleamingsoftware.com',
            password:  'Gleaming!2#'
        }
    ];

    try {
        // return await User.bulkCreate(adminUsers);
        return await adminUsers.forEach(element => {
            User.create({
                email: element.email,
                password: element.password,
              });
        });
    } catch (error) {
        fixtureError(error);
    }

}

exports.insertCompanyMasterInfo = async () => {

    let fakeCompanyMasterInfo = [];

    for (let index = 1; index <= COUNT; index++) {
        fakeCompanyMasterInfo.push(
            {
                ComCcode: faker.finance.bic(),
                ComName: faker.company.companyName(),
                ComOffAdd: faker.company.companyName(),
                Comstate: faker.address.state(),
                ComStdCode: faker.address.zipCodeByState(),
                ComPhone: faker.phone.phoneNumber(),
                ComDatestart: faker.date.past(),
                ComEmail: faker.internet.email(),
                ComWebsite: faker.internet.url(),
                ComNature: faker.finance.accountName(),
                CAuthorName: faker.name.firstName(),
                CAFathername: faker.name.lastName(),
                CAGender: faker.name.gender(),
                CAAddress: faker.address.streetName() + faker.address.streetAddress() + faker.address.state(),
                CAstate: faker.address.zipCodeByState(),
                CApin: faker.finance.routingNumber(),
                CAEmail: faker.internet.email(),
                CAStdCode: faker.finance.routingNumber(),
                CAPhoneno: faker.phone.phoneNumber(),
                CAMobile: faker.phone.phoneNumber(),
                CAPan: faker.finance.routingNumber(),
                CAPFno: faker.finance.routingNumber(),
                ComPFdate: faker.date.past(),
                ComESIno: faker.finance.routingNumber(),
                ComESIdate: faker.date.past(),
                ComFactoryNo: faker.finance.routingNumber(),
                ComCSTno: faker.finance.routingNumber(),
                ComSSLno: faker.finance.routingNumber(),
                ComPFno: faker.finance.routingNumber(),
                ComPanno: faker.finance.routingNumber(),
                ComTanno: faker.finance.routingNumber(),
                ComTINno: faker.finance.routingNumber(),
                ComLicenseno: faker.finance.routingNumber(),
                CBankname: faker.finance.accountName(),
                CBankAccountName: faker.finance.accountName(),
                cBankAcNo: faker.finance.iban(),
                cBranchCode: faker.finance.bic(),
                cBranchName: faker.company.companyName(),
                cIFSCode: faker.finance.bic(),
                cAddress: faker.address.streetName() + faker.address.streetAddress() + faker.address.state()
            }
        )

    }

    try {
        return await CompanyMasterInfo.bulkCreate(fakeCompanyMasterInfo);
    } catch (error) {
        fixtureError(error);
    }

}
exports.insertClientCompanyMasterInfo = async () => {

    let fakeClientCompanyMasterInfo = [];

    for (let index = 1; index <= COUNT; index++) {
        fakeClientCompanyMasterInfo.push(
            {
                MainCompanyName: faker.finance.bic(),
                MainCompanyDirectorName: faker.company.companyName(),
                ClientCompanyCode: faker.company.companyName(),
                ClientCompanyName: faker.company.companyName(),
                ClientCompanyAddress:faker.address.state(), 
                ClientCompanyTelephone: faker.phone.phoneNumber(),
                ClientCompanyStartingDate: faker.date.past(),
                ClientCompanyEmail: faker.internet.email(),
                ClientCompanyWebsite: faker.internet.url(),
                ClientCompanyBusinessType: faker.finance.accountName(), 
                ClientCompanyContactName: faker.name.firstName(),
                ClientCompanyContactForH: faker.name.firstName(),
                ClientCompanyContactMorF: faker.name.gender(),
                ClientCompanyContactAddress: faker.address.streetName() + faker.address.streetAddress() + faker.address.state(),
                ClientCompanyContacteMail: faker.internet.email(),
                ClientCompanyContactTelephone: faker.phone.phoneNumber(),
                ClientCompanyContactPAN: faker.finance.routingNumber(), 
                ClientCompanyPFNo: faker.finance.routingNumber(),
                ClientCompanyEISCode: faker.finance.routingNumber(),
                ClientCompanyFactoryActNo: faker.finance.routingNumber(),
                ClientCompanyTINNo: faker.finance.routingNumber(),
                ClientCompanyCSTNo: faker.finance.routingNumber(),
                ClientCompanyGSTNo: faker.finance.routingNumber(),
                ClientCompanyPANNo: faker.finance.routingNumber(),
                ClientCompanyTANNo: faker.finance.routingNumber(),
                ClientCompanyLicenesNo: faker.finance.routingNumber(),
            }
        )

    }

    try {
        return await ClientCompanyMasterInfo.bulkCreate(fakeClientCompanyMasterInfo);
    } catch (error) {
        fixtureError(error);
    }

}
exports.insertSubClientCompanyMasterInfo = async () => {

    let fakeSubClientCompanyMasterInfo = [];

    for (let index = 1; index <= COUNT; index++) {
        fakeSubClientCompanyMasterInfo.push(
            {

      MainCompanyName: faker.finance.bic(),
      MainCompanyDirectorName: faker.company.companyName(),
      ClientCompanyName: faker.company.companyName(),
      ClientContractorName: faker.company.companyName(),
      SubClientCompanyCode: faker.address.state(), 
      SubClientCompanyName: faker.company.companyName(),
      SubClientCompanyAddress: faker.address.state(), 
      SubClientCompanyTelephone: faker.phone.phoneNumber(),
      SubClientCompanyStartingDate: faker.date.past(), 
      SubClientCompanyEmail:faker.internet.email(), 
      SubClientCompanyWebsite:faker.internet.url(), 
      SubClientCompanyBusinessType:faker.finance.accountName(),  
      SubClientCompanyContactName:faker.name.firstName(), 
      SubClientCompanyContactForH:faker.name.firstName(), 
      SubClientCompanyContactMorF:faker.name.gender(), 
      SubClientCompanyContactAddress:faker.address.streetName() + faker.address.streetAddress() + faker.address.state(), 
      SubClientCompanyContacteMail: faker.internet.email(),
      SubClientCompanyContactTelephone:faker.phone.phoneNumber(), 
      SubClientCompanyContactPAN: faker.finance.routingNumber(), 
      SubClientCompanyPFNo: faker.finance.routingNumber(),
      SubClientCompanyEISCode: faker.finance.routingNumber(),
      SubClientCompanyFactoryActNo:faker.finance.routingNumber(), 
      SubClientCompanyTINNo: faker.finance.routingNumber(),
      SubClientCompanyCSTNo: faker.finance.routingNumber(),
      SubClientCompanyGSTNo: faker.finance.routingNumber(),
      SubClientCompanyPANNo: faker.finance.routingNumber(),
      SubClientCompanyTANNo: faker.finance.routingNumber(),
      SubClientCompanyLicenesNo:faker.finance.routingNumber(), 
            }
        )

    }

    try {
        return await SubClientCompanyMasterInfo.bulkCreate(fakeSubClientCompanyMasterInfo);
    } catch (error) {
        fixtureError(error);
    }
}
exports.insertMainBankInfo = async () => {

    let fakeMainBankInfo = [];

    for (let index = 1; index <= COUNT; index++) {
        fakeMainBankInfo.push(
            {
                MainCompany: faker.company.companyName(),
                BankName: faker.company.companyName(),
                BankAcNo: faker.finance.routingNumber(),
                BranchCode: faker.finance.routingNumber(),
                BranchName: faker.company.companyName(),
                IFSCode: faker.address.state(),
                Address: faker.address.state(),
            }
        )
    }
    try {
        return await MainBankInfo.bulkCreate(fakeMainBankInfo);
    } catch (error) {
        fixtureError(error);
    }
}
exports.insertClientBankInfo = async () => {

    let fakeClientBankInfo = [];

    for (let index = 1; index <= COUNT; index++) {
        fakeClientBankInfo.push(
            {
                MainCompany: faker.company.companyName(),
                ClientCompany: faker.company.companyName(),
                BankName: faker.company.companyName(),
                BankAcNo: faker.finance.routingNumber(),
                BranchCode: faker.finance.routingNumber(),
                BranchName: faker.company.companyName(),
                IFSCode: faker.address.state(),
                Address: faker.address.state(),
            }
        )
    }

    try {
        return await ClientBankInfo.bulkCreate(fakeClientBankInfo);
    } catch (error) {
        fixtureError(error);
    }
}
exports.insertSubClientBankInfo = async () => {

    let fakeSubClientBankInfo = [];

    for (let index = 1; index <= COUNT; index++) {
        fakeSubClientBankInfo.push(
            {
                MainCompany: faker.company.companyName(),
                ClientCompany: faker.company.companyName(),
                SubClientCompany: faker.company.companyName(),
                BankName: faker.company.companyName(),
                BankAcNo: faker.finance.routingNumber(),
                BranchCode: faker.finance.routingNumber(),
                BranchName: faker.company.companyName(),
                IFSCode: faker.address.state(),
                Address: faker.address.state(),
            }
        )
    }

    try {
        return await SubClientBankInfo.bulkCreate(fakeSubClientBankInfo);
    } catch (error) {
        fixtureError(error);
    }
}

exports.insertEmployeeMaster = async () => {

    let fakeEmployeeMaster = [];

    for (let index = 1; index <= COUNT; index++) {
        fakeEmployeeMaster.push(
            {
                MainCompanyName: faker.company.companyName(),
                MainCompanyDirectorName: faker.company.companyName(),
                ClientCompanyName: faker.company.companyName(),
                ClientContractorName: faker.company.companyName(),
                SubClientCompanyCode: faker.company.companyName(),
                SubClientCompanyName: faker.company.companyName(),
                EmployeeCode: faker.company.companyName(),
                EmployeeName: faker.company.companyName(),
                PermanentAddess: faker.company.companyName(),
                PVillageArea: faker.company.companyName(),
                CorrespondenceAddress: faker.company.companyName(),
                CVillageArea: faker.company.companyName(),
                EmailAddress: faker.company.companyName(),
                EmployeeTelephone: faker.company.companyName(),
                AadharCardNo: faker.company.companyName(),
                VoterId: faker.company.companyName(),
                DrivingLicenseNo: faker.company.companyName(),
                PANNO: faker.company.companyName(),
                PassPortNo: faker.company.companyName(),
                IdentityMarks: faker.company.companyName(),
                DateOfBirth: faker.company.companyName(),
                Gender: faker.company.companyName(),
                BloodGroup: faker.company.companyName(),
                FathersHusbandName: faker.company.companyName(),
                MotherName: faker.company.companyName(),
                MaritalStatus: faker.company.companyName(),
                JoiningDate: faker.company.companyName(),
                ResigningDate: faker.company.companyName(),
                EmployeeBankName: faker.company.companyName(),
                BankAddress: faker.company.companyName(),
                SalaryACNO: faker.company.companyName(),
                PaymentMode: faker.company.companyName(),
                AccountType: faker.company.companyName(),
                BankReFNo: faker.company.companyName(),
                WardCircleRange: faker.company.companyName(),
                PolicyNo: faker.company.companyName(),
                PolicyTerm: faker.company.companyName(),
                LICID: faker.company.companyName(),
                AnnualRenewableDate: faker.company.companyName(),
                PFApplicable: faker.company.companyName(),
                PFApplicable: faker.company.companyName(),
                FPFNo: faker.company.companyName(),
                FPFJoiningDate: faker.company.companyName(),
                FPFLastDate: faker.company.companyName(),
                Pension: faker.company.companyName(),
                FPensionJoiningDate: faker.company.companyName(),
                ESIApplicable: faker.company.companyName(),
                ESINo: faker.company.companyName(),
                ESIJoiningDate: faker.company.companyName(),
                ESILastDate: faker.company.companyName(),
                LocalOffice: faker.company.companyName(),
                ESIDispensary: faker.company.companyName()
            }
        )

    }

    try {
        return await EmployeeMaster.bulkCreate(fakeEmployeeMaster);
    } catch (error) {
        fixtureError(error);
    }

}

exports.insertClientBankInfo = async () => {

    let fakeClientBankInfo = [];

    for (let index = 1; index <= COUNT; index++) {
        fakeClientBankInfo.push(
            {
                MainCompany: faker.company.companyName(),
                ClientCompany: faker.company.companyName(),
                BankName: faker.finance.accountName(),
                BankAcNo: faker.finance.iban(),
                BranchCode: faker.finance.bic(),
                BranchName: faker.company.companyName(),
                IFSCode: faker.finance.bic(),
                Address: faker.address.streetName() + faker.address.streetAddress() + faker.address.state()
            }
        )

    }

    try {
        return await ClientBankInfo.bulkCreate(fakeClientBankInfo);
    } catch (error) {
        fixtureError(error);
    }

}
exports.insertRAWMaterial = async () => {

    let fakeRAWMaterial = [];

    for (let index = 1; index <= COUNT; index++) {
        fakeRAWMaterial.push(
            {
                
                RAWMaterialType: faker.company.companyName(),
                RAWMaterial: faker.company.companyName(),
                StocktQty: faker.finance.routingNumber(),
            }
        )

    }

    try {
        return await RAWMaterial.bulkCreate(fakeRAWMaterial);
    } catch (error) {
        fixtureError(error);
    }

}

