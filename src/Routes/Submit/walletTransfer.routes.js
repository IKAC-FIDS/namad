const express = require('express')
const router = express.Router();

const {
    transfer,

} = require('../../Controllers/Submit/walletTransfer.controller')


router.route('/').post(transfer)

module.exports = router