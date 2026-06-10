module.exports = (sequelize) => {
  const Empresa = require('./empresa.model')(sequelize);
  const Sede = require('./sede.model')(sequelize);
  const Usuario = require('./usuario.model')(sequelize);
  const Auditoria = require('./auditoria.model')(sequelize);

  return {
    Empresa, Sede, Usuario, Auditoria
  };
};
