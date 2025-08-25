const SubClientBankInfo = require('../models/SubClientBankInfo');
const { Op } = require("sequelize");
const datatable = require(`sequelize-datatables`);


const SubClientBankInfoController = () => {
  const create = async (req, res) => {
    // body is part of a form-data
    const reqbody = req.body;

    try {
      const model = await SubClientBankInfo.create(reqbody);

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: SubClientBankInfo not found' });
      }

      return res.status(200).json({ model });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({ msg: 'Internal server error' });
    }
  };

  const getAll = async (req, res) => {

    const queryParam = req.query;
    Object.keys(queryParam).forEach(function(key) {
      queryParam[key] = {[Op.like]: "%"+queryParam[key]+"%"};
    });

    try {
      const models = await SubClientBankInfo.findAll({where:queryParam});

      if(!models){
        return res.status(400).json({ msg: 'Bad Request: SubClientBankInfo not found' });
      }

      return res.status(200).json({ models });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({ msg: 'Internal server error' });
    }
  };

  const datatables = async (req, res) => {

    try {
      const model = await datatable(SubClientBankInfo, req.query);
      model.QueryInterface = 'mssql';

      if (!model) {
        return res.status(400).json({
          msg: 'Bad Request: SubClientBankInfo not found'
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
    const { id } = req.params;

    try {
      const model = await SubClientBankInfo.findOne({
        where: {
          id,
        },
      });

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: SubClientBankInfo not found' });
      }

      return res.status(200).json({ model });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({ msg: 'Internal server error' });
    }
  };

  const update = async (req, res) => {
    // params is part of an url
    const { id } = req.params;

    // body is part of form-data
    const value = req.body;

    try {
      const model = await SubClientBankInfo.findByPk(id);

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: SubClientBankInfo not found' });
      }

      const updatedSubClientBankInfo = await model.update(value);

      return res.status(200).json({ updatedSubClientBankInfo });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({ msg: 'Internal server error' });
    }
  };

  const destroy = async (req, res) => {
    // params is part of an url
    const { id } = req.params;

    try {
    //   const model =  SubClientBankInfo.findByPk(id);
      const model =  await SubClientBankInfo.findByPk(id);

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: SubClientBankInfo not found' });
      }

      await model.destroy();

      return res.status(200).json({ msg: 'Successfully destroyed model' });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({ msg: 'Internal server error' });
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

module.exports = SubClientBankInfoController;