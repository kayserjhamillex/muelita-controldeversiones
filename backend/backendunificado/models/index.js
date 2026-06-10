const { sequelize } = require("../config/database");

const generales = require('./generales.models')(sequelize);
const domain = require('./domain.models')(sequelize);

const models = {
  ...generales,
  ...domain
};

require('./associations')(models);

module.exports = { sequelize, ...models };
