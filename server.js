'use strict';

require('dotenv').config();

// ================================================================
// get all the tools we need
// ================================================================
var express = require('express');
var routes = require('./routes/index.js');
var port = process.env.PORT || 5000;



/**
 * API third party libraries
 */
const bodyParser = require('body-parser');
// const express = require('express');
const helmet = require('helmet');
const http = require('http');
const mapRoutes = require('express-routes-mapper');
// var cookieParser = require('cookie-parser');
const cors = require('cors');

/**
 * API server configuration
 */
const config = require('./api/config/');
require('./api/models/relationships/index');
const dbService = require('./api/services/db.service');
const auth = require('./api/policies/auth.policy');

// API environment: development, staging, testing, production
const environment = process.env.NODE_ENV;


var app = express();

// ================================================================
// setup our express application
// ================================================================
app.use('/public', express.static(process.cwd() + '/public'));
app.set('view engine', 'ejs');


// ================================================================
// setup routes
// ================================================================
routes(app);
// app.use(cookieParser());
/**
 * API express application
 */
const mappedOpenRoutes = mapRoutes(config.publicRoutes, 'api/controllers/');
const mappedAuthRoutes = mapRoutes(config.privateRoutes, 'api/controllers/');
const DB = dbService(environment, config).start();

// TODO: Check if you need cors
// allow cross origin requests
// configure to only allow requests from certain origins
app.use(cors());
// parsing the request bodys
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
// secure your private routes with jwt authentication middleware
app.all('/api/private/*', (req, res, next) => auth(req, res, next));
// fill routes for express application
app.use('/api/public', mappedOpenRoutes);
app.use('/api/private', mappedAuthRoutes);

  
// ================================================================
// start our server
// ================================================================
app.listen(port, function() {
    console.log('Server listening on port ' + port + '...');
});