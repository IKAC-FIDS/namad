const mongoose = require('mongoose')

const Schema = new mongoose.Schema({

    serverPayload: {
    },

    userPayload: {
        tokenSymbol: { // نماد توکن
            type: String,
            required: true,
            trim: true,
        },
        mintID: { // شناسه سری انتشار
            type: String,
            required: false,
            trim: true,
        },
        SenderID:{ //شناسه کیف رمز پول ارسال کننده
            type: String,
            required: [true, 'must provide Sender ID'],
            trim: true,
            minlength: [14, 'Sender ID cant be fewer than 14 characters'],
            maxlength: [14, 'Sender ID cant be more than 14 characters'],
            validate: {
                validator: function (value) {
                    return /^[0-9]+$/.test(value);
                },
                message: 'Sender ID must contain only numeric characters',
            }
        },
        receiverID:{ // شناسه کیف رمز پول دریافت کننده
            type: String,
            required: [true, 'must provide receiver ID'],
            trim: true,
            minlength: [14, 'receiver ID cant be fewer than 14 characters'],
            maxlength: [14, 'receiver ID cant be more than 14 characters'],
            validate: {
                validator: function (value) {
                    return /^[0-9]+$/.test(value);
                },
                message: 'receiver ID must contain only numeric characters',
            }
        },
        amount: { // مبلغ تراکنش
            type: Number,
            required: true,
            trim: true,
        },
        tag: { // برچسب
            type: String,
            required: false,
            trim: true,
        },
        trxRef: { // شناسه مرجع تراکنش
            type: String,
            required: true,
            trim: true,
        },
        trxType: { // نوع تراکنش
            type: String,
            required: false,
            trim: true,
        },
        bornaTrxID:{ // شناسه تراکنش در دفتر کل برنا
            type: String,
            required: false,
            trim: true
        }
    }

})

module.exports = mongoose.model('walletsTransfer', Schema)