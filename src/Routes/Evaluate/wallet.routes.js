const express = require('express')
const router = express.Router();

const {
    createBalance,
    getBalance,
    updateBalance,
    getInfo,
    isExist

} = require('../../Controllers/Evaluate/wallet.controller')


router.route('/balance').post(createBalance).get(getBalance).put(updateBalance)
router.route('/').get(getInfo)
router.route('/isExist').get(isExist)

module.exports = router