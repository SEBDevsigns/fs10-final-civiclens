const sequelize = require("../config/db");

const Issue = require("./Issue");

const CategoryTypes = require("./categoryTypes");

const StatusTypes = require("./statusTypes");

const Users = require("./Users");

// console.log(typeof Users);

Issue.belongsTo(CategoryTypes, {
    foreignKey: "fk_categoryId",
    targetKey: 'id',
    as: 'category',
});

CategoryTypes.hasMany(Issue, {
    foreignKey: "fk_categoryId",
    sourceKey: 'id',
    as: 'issue'
});

Issue.belongsTo(StatusTypes, {
    foreignKey: "fk_statusId",
    targetKey: 'id',
    as: 'status'
});

StatusTypes.hasMany(Issue, {
    foreignKey: "fk_statusId",
    sourceKey: 'id',
    as: 'issues'

})

Users.hasMany(Issue, {
    foreignKey: "fk_userId",
    sourceKey: 'id',
    as: 'issues'
});

Issue.belongsTo(Users, {
    foreignKey: "fk_userId",
    sourceKey: 'id',
    as: 'user'
});



module.exports = { sequelize, Issue, Users, CategoryTypes, StatusTypes };
