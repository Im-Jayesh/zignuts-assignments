const sequelize = require("../config/database");

const db = {};
db.Sequelize = require("sequelize");
db.sequelize = sequelize;

db.Courses = require("./Courses")(sequelize, db.Sequelize);
db.User = require("./User")(sequelize, db.Sequelize);

module.exports = db;
