const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, './.env') });

console.log(process.env.DB_REAL_CONN);

// console.log(`db.js is parsed NOW...`);
// console.log(process.env.HOST);

// import and destructure Sequelize class from the import
const { Sequelize, DataTypes } = require("sequelize");

// // // instantiate sequelize and provide it with location and credentials
const db = new Sequelize(process.env.DB_REAL_CONN, {
    logging: true
});

// // // export for use in other areas of the project
module.exports = { db, Sequelize, DataTypes };