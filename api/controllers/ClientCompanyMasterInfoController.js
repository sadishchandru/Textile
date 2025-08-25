const ClientCompanyMasterInfo = require('../models/ClientCompanyMasterInfo');
const {
  Op
} = require("sequelize");
const datatable = require(`sequelize-datatables`);

const ClientCompanyMasterInfoController = () => {
  const create = async (req, res) => {
    // body is part of a form-data
    const reqbody = req.body;

    try {
      const model = await ClientCompanyMasterInfo.create(reqbody);

      if (!model) {
        return res.status(400).json({
          msg: 'Bad Request: ClientCompanyMasterInfo not found'
        });
      }

      return res.status(200).json({
        model
      });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({
        msg: 'Internal server error'
      });
    }
  };

  const getAll = async (req, res) => {

    const queryParam = req.query;
    Object.keys(queryParam).forEach(function (key) {
      queryParam[key] = {
        [Op.like]: "%" + queryParam[key] + "%"
      };
    });

    try {
      const models = await ClientCompanyMasterInfo.findAll({
        where: req.query
      });

      if (!models) {
        return res.status(400).json({
          msg: 'Bad Request: ClientCompanyMasterInfos not found'
        });
      }

      return res.status(200).json({
        models
      });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({
        msg: 'Internal server error'
      });
    }
  };

  const datatables = async (req, res) => {

    try {
      const model = await datatable(ClientCompanyMasterInfo, req.query);
      model.QueryInterface = 'mssql';

      if (!model) {
        return res.status(400).json({
          msg: 'Bad Request: ClientCompanyMasterInfo not found'
        });
      }

      // result is response for datatables
      return res.status(200).json(model);

    } catch (err) {
      // better save it to log file
      console.error(err);
      return res.status(500).json({
        msg: 'Internal server error'
      });
    }


  };

  const get = async (req, res) => {
    // params is part of an url
    const {
      id
    } = req.params;

    try {
      const model = await ClientCompanyMasterInfo.findOne({
        where: {
          id,
        },
      });

      if (!model) {
        return res.status(400).json({
          msg: 'Bad Request: ClientCompanyMasterInfo not found'
        });
      }

      return res.status(200).json({
        model
      });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({
        msg: 'Internal server error'
      });
    }
  };

  const update = async (req, res) => {
    // params is part of an url
    const {
      id
    } = req.params;

    // body is part of form-data
    const value = req.body;

    try {
      const model = await ClientCompanyMasterInfo.findByPk(id);

      if (!model) {
        return res.status(400).json({
          msg: 'Bad Request: ClientCompanyMasterInfo not found'
        });
      }

      const updatedClientCompanyMasterInfo = await model.update(value);

      return res.status(200).json({
        updatedClientCompanyMasterInfo
      });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({
        msg: 'Internal server error'
      });
    }
  };

  const destroy = async (req, res) => {
    // params is part of an url
    const {
      id
    } = req.params;

    try {
      //   const model =  ClientCompanyMasterInfo.findByPk(id);
      const model = await ClientCompanyMasterInfo.findByPk(id);

      if (!model) {
        return res.status(400).json({
          msg: 'Bad Request: ClientCompanyMasterInfo not found'
        });
      }

      await model.destroy();

      return res.status(200).json({
        msg: 'Successfully destroyed model'
      });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({
        msg: 'Internal server error'
      });
    }
  };

  // IMPORTANT
  // don't forget to return the functions
  return {
    create,
    getAll,
    datatables,
    get,
    update,
    destroy,
  };
};

module.exports = ClientCompanyMasterInfoController;