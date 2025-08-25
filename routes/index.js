'use strict';
var cookieParser = require('cookie-parser');
const axios = require('axios');

const authenticate = function (req, res, next) {
        axios({
            method: 'POST',
            url:  req.protocol + '://' + req.get('host') +'/api/public/validate',
            headers: { 
               'Content-Type': 'application/json',
            },
            data: {token:req.cookies['AUTH.ACCESS_TOKEN']}
         })
         .then(function (response) {
            next();
         })
         .catch(function (error) {
            res.redirect("/login");
         });
}

module.exports = function(app) {

    app.use(cookieParser());

    app.get('/login', function(req, res) {
        res.render('pages/auth/login', {
            // menu_category: 'main',
            page_name: 'auth-login',
        });
    });

    app.get('/', authenticate, function(req, res) {
        res.render('pages/index', {
            menu_category: 'main',
            page_name: 'home-dashboard',
        });
    });

    // Company
    app.get('/company/profile', authenticate, function(req, res) {
        res.render('pages/company/main-profile', {
            menu_category: 'company',
            page_name: 'company-main-profile',
        });
    });
    app.get('/company/client-profile', authenticate, function(req, res) {
        res.render('pages/company/client-profile',{
            menu_category: 'company',
            page_name: 'company-client-profile',
        });
    });
    app.get('/company/sub-client-profile', authenticate, function(req, res) {
        res.render('pages/company/sub-client-profile',{
            menu_category: 'company',
            page_name: 'company-sub-client-profile',
        });
    });

    // Banking
    app.get('/banking/main-company', authenticate, function(req, res) {
        res.render('pages/banking/main-company',{
            menu_category: 'banking',
            page_name: 'banking-main-company',
        });
    });
    app.get('/banking/client-company', authenticate, function(req, res) {
        res.render('pages/banking/client-company',{
            menu_category: 'banking',
            page_name: 'banking-client-company',
        });
    });
    app.get('/banking/sub-client-company', authenticate, function(req, res) {
        res.render('pages/banking/sub-client-company',{
            menu_category: 'banking',
            page_name: 'banking-sub-client-company',
        });
    });
    app.get('/banking/customer-banking', authenticate, function(req, res) {
        res.render('pages/banking/customer-banking',{
            menu_category: 'banking',
            page_name: 'banking-customer-banking',
        });
    });

// Masters
    app.get('/master/customer-details', authenticate, function(req, res) {
        res.render('pages/master/customer-details',{
            menu_category: 'master',
            page_name: 'master-customer-details',
        });
    });
    app.get('/master/employee-details', authenticate, function(req, res) {
        res.render('pages/master/employee-details',{
            menu_category: 'master',
            page_name: 'master-employee-details',
        });
    });
    app.get('/master/employee-details-new', authenticate, function(req, res) {
        res.render('pages/master/employee-details-new',{
            menu_category: 'master',
            page_name: 'master-employee-details-new',
        });
    });
    // app.get('/master/material-details', function(req, res) {
    //     res.render('pages/master/material-details',{
    //         menu_category: 'master',
    //         page_name: 'master-material-details',
    //     });
    // });
    app.get('/master/order-master', authenticate, function(req, res) {
        res.render('pages/master/order-master',{
            menu_category: 'master',
            page_name: 'master-order-master',
        });
    });
    app.get('/products/raw-material', authenticate, function(req, res) {
        res.render('pages/products/raw-material',{
            menu_category: 'products',
            page_name: 'products-raw-material',
        });
    });
    app.get('/products/product-master', authenticate, function(req, res) {
        res.render('pages/products/product-master',{
            menu_category: 'products',
            page_name: 'products-product-master',
        });
    });
    app.get('/products/product-model', authenticate, function(req, res) {
        res.render('pages/products/product-model',{
            menu_category: 'products',
            page_name: 'products-product-model',
        });
    });
    app.get('/products/item-master', function(req, res) {
        res.render('pages/products/item-master',{
            menu_category: 'products',
            page_name: 'products-item-master',
        });
    });
    app.get('/products/finished-products', authenticate, function(req, res) {
        res.render('pages/products/finished-products',{
            menu_category: 'products',
            page_name: 'products-finished-products',
        });
    });
    app.get('/products/incentive-products', authenticate, function(req, res) {
        res.render('pages/products/incentive-products',{
            menu_category: 'products',
            page_name: 'products-incentive-products',
        });
    });



    // Job allocation
    app.get('/allocation/delivery-chellan', authenticate, function(req, res) {
        res.render('pages/allocation/delivery-chellan',{
            menu_category: 'joballocation',
            page_name: 'joballocation-delivery-chellans',
        });
    }); 
    app.get('/allocation/delivery-chellan-list', authenticate, function(req, res) {
        res.render('pages/allocation/delivery-chellan-list',{
            menu_category: 'joballocation',
            page_name: 'joballocation-delivery-chellan-list',
        });
    });
    app.get('/allocation/job-giving', authenticate, function(req, res) {
        res.render('pages/allocation/job-giving',{
            menu_category: 'joballocation',
            page_name: 'joballocation-job-giving',
        });
    });
    app.get('/allocation/job-received', authenticate, function(req, res) {
        res.render('pages/allocation/job-received',{
            menu_category: 'joballocation',
            page_name: 'joballocation-job-received',
        });
    });
    app.get('/allocation/job-reallocation', authenticate, function(req, res) {
        res.render('pages/allocation/job-reallocation',{
            menu_category: 'joballocation',
            page_name: 'joballocation-job-reallocation',
        });
    });
    app.get('/allocation/direct-job-giving', authenticate, function(req, res) {
        res.render('pages/allocation/direct-job-giving',{
            menu_category: 'joballocation',
            page_name: 'joballocation-direct-job-giving',
        });
    });
    app.get('/allocation/direct-job-received', authenticate, function(req, res) {
        res.render('pages/allocation/direct-job-received',{
            menu_category: 'joballocation',
            page_name: 'joballocation-direct-job-received',
        });
    });
    app.get('/allocation/direct-job-received-without-giving', authenticate, function(req, res) {
        res.render('pages/allocation/direct-job-received-without-giving',{
            menu_category: 'joballocation',
            page_name: 'joballocation-direct-job-received-without-giving',
        });
    });
    app.get('/report/daily-given-report', authenticate, function(req, res) {
        res.render('pages/report/daily-given-report',{
            menu_category: 'reports',
            page_name: 'reports-daily-given-report',
        });
    });
    app.get('/report/product-model-report', authenticate, function(req, res) {
        res.render('pages/report/product-model-report',{
            menu_category: 'reports',
            page_name: 'reports-product-model-report',
        });
    });
    app.get('/report/daily-received-report', authenticate, function(req, res) {
        res.render('pages/report/daily-received-report',{
            menu_category: 'reports',
            page_name: 'reports-daily-received-report',
        });
    });
    app.get('/report/order-report', authenticate, function(req, res) {
        res.render('pages/report/order-report',{
            menu_category: 'reports',
            page_name: 'reports-order-report',
        });
    });
    app.get('/report/rate-master', authenticate, function(req, res) {
        res.render('pages/report/rate-master',{
            menu_category: 'reports',
            page_name: 'reports-rate-master',
        });
    });
    // app.get('/generic', function(req, res) {
    //     res.render('pages/generic');
    // });

    // app.get('/element', function(req, res) {
    //     res.render('pages/element');
    // });

};