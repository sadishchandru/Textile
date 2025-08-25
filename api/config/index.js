const privateRoutes = require('./routes/privateRoutes');
const publicRoutes = require('./routes/publicRoutes');

const config = {
  migrate: true, // if this is false, both sync and fixture wont work
  sync: true, // To alter table without lossing data. If migration is false this field is invalid
  fixture: false, // To add fake data. If migration is false this field is invalid
  privateRoutes,
  publicRoutes,
  port: process.env.PORT || '2017',
};

module.exports = config;
