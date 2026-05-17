const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel')

exports.authenticate = async (req, res, next) => {
    try {
        const auth = req.headers.authorization
        if (!auth) {
            return res.status(400).json({
                message: "Auth required"
            })
        }
        const token = auth.split(' ')[1]
        // console.log(token)
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decodedToken.id)
        if (!user) {
            return res.status(404).json({
                message: "Authentication failed: User not found"
            })
        }

        req.user = decodedToken

        next()


    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                message: 'Session expired, Login to continue'
            })
        }
        res.status(500).json({
            message: error.message
        })
    }

};
