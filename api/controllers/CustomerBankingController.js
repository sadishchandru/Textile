const CustomerBanking = require('../models/CustomerBanking');
const { Op } = require("sequelize");

const CustomerBankingController = () => {
  const create = async (req, res) => {
    // body is part of a form-data
    const reqbody = req.body;

    try {
      const model = await CustomerBanking.create(reqbody);

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: CustomerBanking not found' });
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
      const models = await CustomerBanking.findAll({where:req.query});

      if(!models){
        return res.status(400).json({ msg: 'Bad Request: CustomerBanking not found' });
      }

      return res.status(200).json({ models });
    } catch (err) {
      // better save it to log file
      console.error(err);

      return res.status(500).json({ msg: 'Internal server error' });
    }
  };

  const get = async (req, res) => {
    // params is part of an url
    const { id } = req.params;

    try {
      const model = await CustomerBanking.findOne({
        where: {
          id,
        },
      });

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: CustomerBanking not found' });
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
      const model = await CustomerBanking.findByPk(id);

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: CustomerBanking not found' });
      }

      const updatedCustomerBanking = await model.update(value);

      return res.status(200).json({ updatedCustomerBanking });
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
    //   const model =  CustomerBanking.findByPk(id);
      const model =  await CustomerBanking.findByPk(id);

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: CustomerBanking not found' });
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
    get,
    update,
    destroy,
  };
};

module.exports = CustomerBankingController;