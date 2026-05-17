const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true

    },

    accountType: {
        type: String,
        enum: ['savings', 'current', 'Owealth'],
    },
    balance: {
        type: Number,
        default: 12000
    },

 }, { timestamps: true });

 const accountModel = mongoose.model('Account', accountSchema);

module.exports = accountModel;