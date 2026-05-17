const { register, login,createAccount, transfer } = require('../controller/user');
const { authenticate } = require('../middleware/auth');

const router = require('express').Router();

router.post('/register', register);
router.post('/login', login);
router.post('/accounts', authenticate, createAccount);
router.post('/transfer', authenticate, transfer);

module.exports = router;