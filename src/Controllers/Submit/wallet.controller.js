const Wallet = require('../../Models/Wallet')



const createWallet = async (req, res) => {
    try{
        const wallet = await Wallet.create(req.body)
        res.status(201).json({wallet})
    } catch(error){
        res.status(500).json({msg: 'REQUEST_FAILED'})
    }

}
const updateWallet = async (req, res) => {
    try {
        const change = req.body;
        let wallet;

        switch (change.changeID) {
            case 'certificates':
                wallet = await Wallet.findOne({ 'serverPayload.walletID': change.walletID });
                if (!wallet) {
                    return res.status(404).json({ msg: `No wallet with walletID: ${change.walletID}` });
                }
                wallet.serverPayload.certificates = change.certificates;
                wallet = await wallet.save();
                res.json({ wallet });
                break;
            case 'walletType':
                wallet = await Wallet.findOne({ 'serverPayload.walletID': change.walletID });
                if (!wallet) {
                    return res.status(404).json({ msg: `No wallet with walletID: ${change.walletID}` });
                }
                wallet.serverPayload.walletType = change.walletType;
                wallet = await wallet.save();
                res.json({ wallet });
                break;
            case 'changeState':
                wallet = await Wallet.findOne({ 'serverPayload.walletID': change.walletID });
                if (!wallet) {
                    return res.status(404).json({ msg: `No wallet with walletID: ${change.walletID}` });
                }
                wallet.serverPayload.state = change.state;
                wallet = await wallet.save();

                res.status(201).json({wallet})
                break;
            default:
                return res.status(400).json({ msg: 'Invalid changeID' });
        }
    } catch (error) {
        res.status(500).json({ msg: 'REQUEST_FAILED' });
    }
};


module.exports = {
    createWallet,
    updateWallet,
}
