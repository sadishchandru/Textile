const DeliveryChellan = require("../DeliveryChellan");
const JobGiving = require("../JobGiving");
const JobReceived = require("../JobReceived");
const OrderMaster = require("../OrderMaster");
const ProductModel = require("../ProductModel");



ProductModel.belongsToMany(OrderMaster, { through: 'ProductModel_OrderMaster' });
OrderMaster.belongsToMany(ProductModel, { through: 'ProductModel_OrderMaster' });

OrderMaster.belongsToMany(DeliveryChellan, { through: 'DeliveryChellan_OrderMaster' });
DeliveryChellan.belongsToMany(OrderMaster, { through: 'DeliveryChellan_OrderMaster' });

ProductModel.belongsToMany(JobGiving, { through: 'ProductModel_JobGiving' });
JobGiving.belongsToMany(ProductModel, { through: 'ProductModel_JobGiving' });

OrderMaster.belongsToMany(JobGiving, { through: 'OrderMaster_JobGiving' });
JobGiving.belongsToMany(OrderMaster, { through: 'OrderMaster_JobGiving' });


ProductModel.belongsToMany(JobReceived, { through: 'ProductModel_JobReceived' });
JobReceived.belongsToMany(ProductModel, { through: 'ProductModel_JobReceived' });

OrderMaster.belongsToMany(JobReceived, { through: 'OrderMaster_JobReceived' });
JobReceived.belongsToMany(OrderMaster, { through: 'OrderMaster_JobReceived' });

// JobGiving.belongsToMany(JobReceived, { through: 'JobGiving_JobReceived' });
// JobReceived.belongsToMany(JobGiving, { through: 'JobGiving_JobReceived' });
