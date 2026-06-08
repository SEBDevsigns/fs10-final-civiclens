
// import db for connection
const { db, DataTypes } = require("../config/db");

// import Data Types to define type of data we want in our table


/* 
    ? Schematic (Schema)
    * a well defined structure of our data
    * it allows us to outline:
        * columns
        * constraints
        * requirements
        * additional built-in functionality
*/

const Users = db.define(
    "Users",
    {

        fullName: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
    },
    {
        tableName: "Users",
        timestamps: true,
    }
);

module.exports = Users;
