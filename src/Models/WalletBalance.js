const mongoose = require('mongoose')

const Schema = new mongoose.Schema({

    serverPayload: {

    },

    userPayload: {
        type: {
            walletID: {
                type: String,
                required: true,
                trim: true,
                minlength: [14, 'Wallet ID cant be fewer than 14 characters'],
                maxlength: [14, 'Wallet ID cant be more than 14 characters'],
                validate: {
                    validator: function (value) {
                        return /^[0-9]+$/.test(value);
                    },
                    message: 'Wallet ID must contain only numeric characters',
                },
            },
            attributes: [
                {
                    tokenSymbol: {
                        type: String,
                        required: true,
                        trim: true,
                    },
                    tokenBalance: {
                        type: Number,
                        required: true,
                        trim: true,
                    },
                    mintID: {
                        type: String,
                        required: false,
                        trim: true,
                    },
                    tag: {
                        type: String,
                        required: false,
                        trim: true,
                    },
                },
            ],
        },
        required: true,
    },

})

module.exports = mongoose.model('walletBalances', Schema)