const mongoose = require('mongoose')

const Schema = new mongoose.Schema({

    serverPayload: {
        type: {
            privateWallet:{
                type: Boolean,
                default: false
            },
            walletID:{ //شناسه کیف رمز پول
                // Type (1 character) + BankID (2 character) + Index (2 character) + CustomerID (8 character) + checkSum (1 character)
                // Type enum:[1,2,3,4] 1= haghighi  2= tejari  3= bank  4= gharardad hooshmand
                // checkSum : luhn algorithm
                type: String,
                required: [true, 'must provide Wallet ID'],
                trim: true,
                minlength: [14, 'Wallet ID cant be fewer than 14 characters'],
                maxlength: [14, 'Wallet ID cant be more than 14 characters'],
                validate: {
                    validator: function (value) {
                        return /^[0-9]+$/.test(value);
                    },
                    message: 'Wallet ID must contain only numeric characters',
                }
            },
            walletType:{// نوع کیف رمز پول
                type: String,
                enum: ['CUSTOMER', 'CUSTOMER_ELEVATED', 'BUSINESS','BANK'],
                required: true,
                trim: true
            },
            enrollmentID:{//کد ملی
                type: String,
                required: [function () {
                    return this.privateWallet === false; // Make enrollmentID required only for 'CUSTOMER' walletType
                }, 'must provide enrollment ID'],
                trim: true,
                maxlength: [10, 'enrollment ID cant be more than 10 characters'],
                validate: {
                    validator: function (value) {
                        return /^[0-9]+$/.test(value);
                    },
                    message: 'enrollment ID must contain only numeric characters',
                }
            },
            state:{// وضعیت کیف رمز پول
                type: String,
                enum: ['NORMAL', 'BAN', 'INACTIVE'],
                required: true,
                trim: true
            },
            attributes:{ // لیست ویژگی های کیف رمز پول
                type: String,
                required: false,
                trim: true
            },
            bankID:{ //شناسه بانک سازنده
                type: String,
                required: [true, 'must provide Bank ID'],
                trim: true,
                minlength: [2, 'Bank ID cant be fewer than 2 characters'],
                maxlength: [2, 'Bank ID cant be more than 2 characters'],
                validate: {
                    validator: function (value) {
                        return /^[0-9]+$/.test(value);
                    },
                    message: 'bank ID must contain only numeric characters',
                }
            },
            certificates:{ // لیست گواهی های دیجیتال کاربر
                type: String,
                required: true,
                trim: true
            },
            description:{ // توضیحات
                type: String,
                required: false,
                trim: true
            },
            bornaTrxID:{ // شناسه تراکنش در دفتر کل برنا
                type: String,
                required: false,
                trim: true
            }
        }
    },

    userPayload: {
        type: {
            mobileNo:{//شماره موبایل
                type: String,
                required: [true, 'must provide mobile No'],
                trim: true,
                minlength: [11, 'mobile No cant be more than 11 characters'],
                maxlength: [11, 'mobile No cant be more than 11 characters'],
                validate: {
                    validator: function (value) {
                        return /^[0-9]+$/.test(value);
                    },
                    message: 'enrollment ID must contain only numeric characters',
                }
            },
            identificationNumber:{//شناسه هویتی
                type: String,
                required: [true, 'must provide identification Number'],
                trim: true,
                validate: {
                    validator: function (value) {
                        return /^[0-9]+$/.test(value);
                    },
                    message: 'enrollment ID must contain only numeric characters',
                }
            },
            identificationType:{// نوع شناسه هویتی
                type: String,
                enum: ['nationalCode', 'passportNumber'],
                required: true,
                trim: true
            }
        }
    }

})

module.exports = mongoose.model('wallets', Schema)