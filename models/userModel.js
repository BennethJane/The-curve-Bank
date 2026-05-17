const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    accountNumber: {
        type: String,
        required: true,
        
    },   
    accountType: {
        type: String,
        default: 'savings',
        required: true
    },
     
    otp:{
        type:String
    },

    otpExpiresAt:{
        type:Date,
    },
    
    lockUntil: {
        type: Date
    },

    loginAttempts: {        
    type: Number,
    default: 0

   },

    balance: {
        type: Number,
        default: 12000
    },

 },{   timestamps: true });


const userModel = mongoose.model('User', userSchema);

module.exports = userModel;