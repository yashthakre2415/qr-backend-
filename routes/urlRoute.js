
const express = require('express');
const {
    shortenUrl,
    redirectUrl,
    generateQR
} = require('../controller/urlController');

const Routes = express.Router();

Routes.post('/url', shortenUrl);
Routes.get('/:shortCode', redirectUrl);
Routes.get('/qr/:shortCode', generateQR);
module.exports = Routes;
