const JobGiving = require('../models/JobGiving');
const ProductModel = require('../models/ProductModel');
const OrderMaster = require('../models/OrderMaster');
const { Op } = require("sequelize");
const datatable = require(`sequelize-datatables`);

const EmployeeMasterController = () => {
  const create = async (req, res) => {
    // body is part of a form-data
    const reqbody = req.body;

    try {
      const model = await JobGiving.create(reqbody);

      const product = await ProductModel.findByPk(reqbody.ProductModelID);
      model.addProductModel(product);

      const ordermaster = await OrderMaster.findByPk(reqbody.OrderMasterID);
      model.addOrderMaster(ordermaster);

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: JobGiving not found' });
      }

      const productmodelmodel_dec = await ProductModel.decrement(
        ["RequiredRawMaterialWeightorItem"],
        { by: parseInt(reqbody.Weight), where: { ProductName: reqbody.ProductName} }
      );

      const ordermaster_dec = await OrderMaster.decrement(
        ["Quantity"],
        { by: parseInt(reqbody.Quantity), where: { ProductName: reqbody.ProductName} }
      );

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
      const models = await JobGiving.findAll({where:queryParam, include: [ProductModel, OrderMaster]});

      if(!models){
        return res.status(400).json({ msg: 'Bad Request: EmployeeMasters not found' });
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
      const model = await datatable(JobGiving, req.query);
      model.QueryInterface = 'mssql';

      if (!model) {
        return res.status(400).json({
          msg: 'Bad Request: JobGiving not found'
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
      const model = await JobGiving.findOne({
        where: {
          id,
        },
      });

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: JobGiving not found' });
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
      const model = await JobGiving.findByPk(id);

      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: JobGiving not found' });
      }

      const updatedEmployeeMaster = await model.update(value);

      return res.status(200).json({ updatedEmployeeMaster });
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
    //   const model =  JobGiving.findByPk(id);
      const model =  await JobGiving.findByPk(id, {
      include: {
        model: OrderMaster, 
        include: {
          model: ProductModel
        }
      },
    });

    if (model.OrderMasters && model.OrderMasters.length && model.OrderMasters[0].ProductModels && model.OrderMasters[0].ProductModels.length) {
      // console.log(model.OrderMasters[0].ID);
      // console.log(model.OrderMasters[0].ProductModels[0].ID);

      let currentWeight = model.Weight;
      let currentQuantity = model.Quantity;

      let ordermasterId = model.OrderMasters[0].ID;
      let productmodelID = model.OrderMasters[0].ProductModels[0].ID;

    const productmodelmodel = await ProductModel.increment(
      ["RequiredRawMaterialWeightorItem"],
      { by: currentWeight, where: { ID: productmodelID } }
    );

    const ordermastermodel = await OrderMaster.increment(
      ["Quantity"],
      { by: currentQuantity, where: { ID: ordermasterId } }
    );

    }
    
      if(!model) {
        return res.status(400).json({ msg: 'Bad Request: JobGiving not found' });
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

module.exports = EmployeeMasterController;