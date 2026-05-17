const mongoose = require('mongoose');

const transferSchema = new mongoose.Schema({
        userId: {
           type: mongoose.Schema.Types.ObjectId,
           ref: 'User',
           required: true
        },
        fromAccount: {
            type: String,
            required: true
        },
        recipientFullName: {
            type: String,
            required: true
        },
        recipientAccountNumber: {
            type: String,
            required: true
        },
        amount: {
            type: Number,
            required: true
        },

        memo: {
            type: String
        },

    },{timestamps: true})

const transferModel = mongoose.model('Transfer', transferSchema); 


module.exports = transferModel;