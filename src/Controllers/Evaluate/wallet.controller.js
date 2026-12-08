const WalletBalance = require('../../Models/WalletBalance');
const Wallet = require('../../Models/Wallet');
const {status} = require("express/lib/response");

// createBalance
const createBalance = async (req, res) => {
    try {
        const balance_info = req.body;
        const req_walletID = balance_info.userPayload.walletID;
        const walletExist = await Wallet.findOne({ 'serverPayload.walletID': req_walletID });
        if (walletExist) {
            const walletBalance = await WalletBalance.create(balance_info);
            res.status(201).json({ walletBalance });
        } else {
            res.status(404).json({ msg: `Wallet with ID ${req_walletID} not found` });
        }
    } catch (error) {
        res.status(500).json({ msg: 'REQUEST_FAILED' });
    }
};

// getBalance
const getWalletBalance = async (walletID, tokenSymbol) => {
    if (tokenSymbol !== "") {
        return WalletBalance.find({
            "userPayload.attributes.tokenSymbol": tokenSymbol,
            "userPayload.walletID": walletID,
        });
    } else {
        return []
    }
};
const getBalance = async (req, res) => {
    try {
        const req_info = req.body;

        const walletBalances = await getWalletBalance(req_info.userPayload.walletID, req_info.userPayload.tokenSymbol, {});

        if (walletBalances && walletBalances.length > 0) {
            const tokenBalance = walletBalances[0].userPayload.attributes.find(item => item.tokenSymbol === req_info.userPayload.tokenSymbol)?.tokenBalance;
            res.status(200).json({ tokenBalance });
        } else {
            res.status(404).json({ msg: 'No wallet balance found' });
        }
    } catch (error) {
        res.status(500).json({ msg: 'REQUEST_FAILED' });
    }
};
// getInfo
const getInfo = async (req, res) => {
    let wallet;
    try {
        const wallet_info = req.body;
        wallet = await Wallet.findOne({'serverPayload.walletID': wallet_info.serverPayload.walletID});
        // res.json({wallet});

        if (wallet) {
            const response = {
                walletID: wallet.serverPayload.walletID,
                walletType: wallet.serverPayload.walletType,
                enrollmentID: wallet.serverPayload.enrollmentID,
                state: wallet.serverPayload.state,
                attributes: wallet.serverPayload.attributes,
                bankID: wallet.serverPayload.bankID,
                certificates: wallet.serverPayload.certificates,
                description: wallet.serverPayload.description,
                bornaTrxID: wallet.serverPayload.bornaTrxID
            };
            res.status(201).json(response);
        }else {
            const response = {}
            res.status(404).json(response);

    }} catch (error) {
        res.status(500).json({msg: 'REQUEST_FAILED'});
    }
};
// isExist
const isExist = async (req, res) => {
    let wallet;

    try {
        const wallet_info = req.body;

        wallet = await Wallet.findOne({'serverPayload.enrollmentID': wallet_info.serverPayload.enrollmentID});

        if (wallet) {
            const response = {
                enrollmentID: wallet_info.serverPayload.enrollmentID,
                walletExist: true,
                walletType: wallet.serverPayload.walletType
            };
            res.status(201).json(response);
        }else {
            const response = {
                enrollmentID: wallet_info.serverPayload.enrollmentID,
                walletExist: false,
                walletType: ""
            };
            res.status(201).json(response);
        }

    } catch (error) {
        res.status(500).json({msg: 'REQUEST_FAILED'});
    }
};
// updateBalance
const updateBalance = async (req, res) => {
    try {
        const balance_info = req.body;
        const req_walletID = balance_info.userPayload.walletID;
        // Check if the walletID exists in the Wallet collection
        const walletExist = await Wallet.findOne({ 'serverPayload.walletID': req_walletID });

        if (walletExist) {
            // Update the balance using findOneAndUpdate
            await WalletBalance.findOneAndUpdate(
                { 'userPayload.walletID': req_walletID, 'userPayload.attributes.tokenSymbol': balance_info.tokenSymbol },
                {
                    $set: {
                        'userPayload.attributes.$.tokenBalance': balance_info.tokenBalance,
                        'userPayload.attributes.$.mintID': balance_info.mintID,
                        'userPayload.attributes.$.tag': balance_info.tag
                    }
                },
                { new: true }
            );

            res.status(200).json({ msg: 'Balance updated successfully' });
        } else {
            res.status(404).json({ msg: `Wallet with ID ${req_walletID} not found` });
        }
    } catch (error) {
        res.status(500).json({ msg: 'REQUEST_FAILED' });
    }
};


module.exports = {
    createBalance,
    getBalance,
    updateBalance,
    getInfo,
    isExist
};
