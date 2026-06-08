const { db, DataTypes } = require("../config/db");

const StatusTypes = db.define(
    "StatusTypes",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,

        },

        s_type: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        }

    },
    {
        tableName: "StatusTypes",
        timestamps: false,
    }
);

module.exports = StatusTypes;