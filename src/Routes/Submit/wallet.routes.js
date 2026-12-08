const express = require('express')
const router = express.Router();

const {
    createWallet,
    updateWallet,

} = require('../../Controllers/Submit/wallet.controller')


router.route('/').post(createWallet).put(updateWallet)

module.exports = router