const { db, DataTypes } = require("../config/db");

const CategoryTypes = db.define(
    "CategoryTypes",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },

        c_type: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        }

    },
    {
        tableName: "CategoryTypes",
        timestamps: false,
    }
);

module.exports = CategoryTypes;