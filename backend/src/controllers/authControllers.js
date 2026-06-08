const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../config/.env') });

const Users = require("../models/Users");

const bcrypt = require('bcrypt');

const jwt = require("jsonwebtoken");

const JWT_KEY = process.env.JWT_KEY;

// console.log(JWT_KEY);

async function createUser(req, res) {
    try {
        // console.log(req.body);

        const { fullName, email, password } = req.body;
        console.log(fullName, email, password);

        // // Hash password before saving
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user with hashed password
        const newUser = await Users.create({
            fullName,
            email,
            password: hashedPassword
        });

        // Generate a token - Initial Registration

        const tokenRegister = jwt.sign(
            // payload - data to store
            {
                id: newUser.dataValues.id,
                fullName: newUser.dataValues.fullName
            },
            // Secret Key Value - Read from .env file locally

            JWT_KEY,
            // Options (expiration here)

            { expiresIn: "24h" }
        );

        res.json(
            {
                status: "user created!",

                message: {

                    fullName: newUser.dataValues.fullName,
                    email: newUser.dataValues.email,
                    // Send the token to the client
                    tokenRegister
                }
            });
    } catch (error) {
        res.status(400).json(error);
    }
}

async function loginUser(req, res) {
    try {
        // destructuring email and password from body
        const { email, password } = req.body

        // perform input validation
        if (!email || !password) {
            throw new Error("Please provide email and password")
        }

        // findOne accepts a query object where we match email from db to one email from req
        const foundUser = await Users.findOne({ where: { email } })
        // hint: { where: { email }} is the same as { email: email }

        if (!foundUser) {
            throw new Error("User not found")
        }

        const { dataValues: user } = foundUser
        // an example of providing an alias to a destructured object property
        // const dataValue = foundUser.dataValues

        // Generate a token - Login

        const tokenLogin = jwt.sign(

            // payload - data to store

            {
                id: user.id,
                fullName: user.fullName
            },

            // Secret Key Value - Read from .env file locally

            JWT_KEY,

            // Options (expiration here)

            { expiresIn: "24h" }
        );


        const isMatchPwds = await bcrypt.compare(password, user.password);

        if (!isMatchPwds) {
            throw new Error("Invalid password");
            // return false;
        }


        res.status(200).json({
            message: "Logged in",
            user,
            tokenLogin
        })


    } catch (err) {
        console.log(err)
        res.status(500).json({ message: `${err}` })
    }

}
module.exports = { createUser, loginUser };