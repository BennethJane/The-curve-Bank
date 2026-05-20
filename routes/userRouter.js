const { register, login,createAccount, transfer } = require('../controller/user');
const { authenticate } = require('../middleware/auth');

const router = require('express').Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and authentication
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: The User Name
 *           example: jane benneth
 *         email:
 *           type: string
 *           description: the user email
 *           example: off@examaple.com
 *         phoneNumber:
 *           type: string
 *           description: the user phone number
 *           example: 12345678910
 *         password:
 *           type: string
 *           description: the user password
 *           example: password123
 */



/**
 * @swagger
 * /api/v1/user/register:
 *   post:
 *     tags:
 *       - Users
 *     summary: User registration
 *     description: Register a new user with email, password and other details
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: The user's name
 *                 example: john doe
 *               email:
 *                 type: string
 *                 description: The User's email
 *                 example: example@example.com
 *               phoneNumber:
 *                 type: string
 *                 description: The User phone number
 *                 example: +2348029837465
 *               password:
 *                 type: string
 *                 description: The User's password
 *                 example: password123
 *               confirmPassword:
 *                 type: string
 *                 description: The User's password
 *                 example: password123
 *     responses:
 *       201:
 *         description: user registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: a success message
 *                   example: user reg successfully
 */

router.post('/register', register);

/**
 * @swagger
 * /api/v1/user/login:
 *   post:
 *     tags:
 *       - Users
 *     summary: login
 *     description: Register a new user with email, password and other details
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 description: The User's email
 *                 example: example@example.com
 *               password:
 *                 type: string
 *                 description: The User's password
 *                 example: password123
 *     responses:
 *       201:
 *         description: user has successfully login
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: a success message
 *                   example: user login successfully
 */
router.post('/login', login);

/**
 * @swagger
 * /api/v1/user/accounts:
 *   post:
 *     tags:
 *       - Users
 *     summary: createAccount
 *     description: Create a new user account for the authenticated user
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *                 description: The ID of the user creating the account
 *                 example: 645ddf4c2f1b6a7e9c3d4e5f
 *               accountType:
 *                 type: string
 *                 description: The type of account to create (savings, current, owealth)
 *                 example: savings
 *     responses:
 *       201:
 *         description: account created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: a success message
 *                   example: account created successfully
 */
router.post('/accounts', authenticate, createAccount);

/**
 * @swagger
 * /api/v1/user/transfer:
 *   post:
 *     tags:
 *       - Users
 *     summary: transfer
 *     description: Transfer funds between user accounts
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fromAccount:
 *                 type: string
 *                 description: The account number to transfer from
 *                 example: 1234567890
 *               toAccount:
 *                 type: string
 *                 description: The account number to transfer to
 *                 example: 0987654321
 *               amount:
 *                 type: number
 *                 description: The amount to transfer
 *                 example: 5000
 *     responses:
 *       200:
 *         description: transfer completed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: success message
 *                   example: transfer completed successfully
 */
router.post('/transfer', authenticate, transfer);

module.exports = router;