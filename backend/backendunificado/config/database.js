const { Sequelize } = require("sequelize");
const sequelizeInstance = new Sequelize(process.env.DB_URL, {
  dialect: "postgres",
  logging: false,
});

module.exports = { 
  sequelize: sequelizeInstance,
 };
