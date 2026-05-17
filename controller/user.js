const userModel = require('../models/userModel');
const bcrypt = require('bcrypt');
const otpGenerator = require('otp-generator')
const jwt = require('jsonwebtoken');
const accountModel = require('../models/account');
const transferModel = require('../models/transfer');



exports.register = async(req, res, next) => {
    try {
        const {fullName, email, password, confirmPassword} = req.body;

        const emailExists = await userModel.findOne({ email: email.toLowerCase()})
        if (emailExists) {
            return next({
                message: `User with email: ${email} already exists`,
                statusCode:400
            })
        }

        if (password !== confirmPassword) {
            return next({
                message: 'Passwords do not match.',
                statusCode:400
            })
    }

        const OTP = otpGenerator.generate(4, { upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false });
        const account = otpGenerator.generate(10, { upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false });

        console.log(account)
        const expiresAt = new Date(Date.now() + 10 * 60000);

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

       
        const user = await userModel.create({
            fullName,
            email,
            otp: OTP,
            password: hashedPassword,
            accountNumber: account,
            otpExpiresAt: expiresAt
        });

        
        
        const data = {
            fullName: user.fullName,
            email: user.email,
            accountNumber: user.accountNumber,
            accountType:user.accountType
        }

        res.status(201).json({
            message: 'User created successfully',
            data
        })
    
    } catch (error) {
       next({
            message: error.message,
            statusCode:500
        }) 
    }
};


exports.login = async (req, res, next) => {
    try {
        const { emailAddress, password} = req.body;

        const user = await userModel.findOne({emailAddress : emailAddress.toLowerCase()});
        if(!user) {
            return next({
                message: `User with email ${emailAddress} does not exist`,
                statusCode: 404
            })
        }
        if (user.lockUntil && user.lockUntil > Date.now()) {
            return next({
                message: `Account locked until ${user.lockUntil}`,
                statusCode: 403
            })
        }

        const passwordMatch = await bcrypt.compare(password, user.password);
        if(!passwordMatch) {
            user.loginAttempts += 1;
            if (user.loginAttempts >= 5) {
                user.lockUntil = new Date(Date.now() + 30 * 60 * 1000);
                user.loginAttempts = 0;
            }
            await user.save();
            return next({
                message: `Invalid Credentials`,
                statusCode: 400
            })
        }

        const token = await jwt.sign({ id: user._id, email: user.emailAddress}, process.env.JWT_SECRET, { expiresIn: '7 days'});

        res.status(200).json({
            message: 'Login successful',
            token
        })
    } catch (error) {
         next({
                message: error.message,
                statusCode: 500
            })
    }
};




exports.createAccount = async (req, res, next) => {
    try {
        const { id } = req.user;
        const { accountType } = req.body;
    
        const account = await accountModel.create({
            userId: id,
            accountType
        });

        res.status(201).json({
            message: 'Account created successfully',
            data: account

        })

     }catch (error) {
        next({
            message: error.message,
            statusCode:500
        })
    }
}


exports.transfer = async (req, res,next)=>{
    try {
        
        const {id} = req.user;
        const {recipientFullName, recipientAccountNumber, amount, memo} = req.body;
        const receiver = await userModel.findOne({accountNumber:recipientAccountNumber});
        if (!receiver) {
            return next({
                message: 'Receiver not found',
                statusCode:404
            })
        }

        const sender = await userModel.findById(id);

        if (!sender) {
            return next({
                message: 'Sender not found',
                statusCode:404
            })
        }
        
        if (sender.balance < amount) {
            return next({
                message: 'Insufficient balance',
                statusCode:400
            })
        }
        const transfer = await transferModel.create({
            userId: sender._id,
            fromAccount:receiver.accountType,
            recipientFullName:receiver.fullName,
            recipientAccountNumber,
            amount,
            memo,
        })

        // Update sender and receiver balances
            sender.balance -= amount;
            receiver.balance += amount;

            await sender.save();
            await receiver.save();


        res.status(200).json({
            message: 'Transfer successful',
            data: transfer
        })

    } catch (error) {
        next({
            message: error.message,
            statusCode:500
        })
    }
}