const Wallet = require('../../Models/WalletTransfer')
const axios = require('axios');

const checkHasWallet = async (enrollreq) => {
    try {
        const response = await axios.get('http://127.0.0.1:5000/v1/evaluate/wallet/isExist', {
            data: enrollreq // Wrap enrollreq in the "data" field
        });
        if (response.data.walletExist) {
            return true;
        } else {
            return false; // No need to return the entire response data, just return false
        }
    } catch (error) {
        // Handle error if the API call fails
        return false;
    }
};
const transfer = async (req, res) => {
    try{
        const isexist = await checkHasWallet (req.body)
        if(!isexist)
        {

        }
        else
        res.status(201).json({isexist})
    } catch(error){
        res.status(500).json({msg: 'REQUEST_FAILED'})
    }

}

module.exports = {
    transfer,
}
