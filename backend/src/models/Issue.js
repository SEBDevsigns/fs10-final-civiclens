const { db, DataTypes } = require("../config/db");

const Issue = db.define(
    "Issue",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        title: {
            type: DataTypes.STRING(250),
            allowNull: false,
            validate: { notEmpty: true },
            unique: true
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false,
            validate: { notEmpty: true }
        },
        fk_categoryId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "CategoryTypes",
                key: "id",
            },
        },
        fk_statusId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "StatusTypes",
                key: "id",
            },

        },
        fk_userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "Users",
                key: "id",
            },

        },
        votes: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
            validate: {
                min: 0,
                isInt: true,
            }
        }

    },
    {
        tableName: "Issue",
        timestamps: true
    }
)

module.exports = Issue;

// type: DataTypes.ENUM("potholes", "broken streetlights", "graffiti", "unsafe intersections", "abandoned property", "general annoucement"),
//             defaultValue: 'general annoucement',
//             allowNull: false

//             type: DataTypes.ENUM("closed", "open"),
//             defaultValue: 'open',
//             allowNull: false