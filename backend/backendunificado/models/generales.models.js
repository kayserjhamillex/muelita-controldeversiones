module.exports = (sequelize) => {
  const EstadoUsuario = require('./estadousuario.model')(sequelize);
  const Genero = require('./genero.model')(sequelize);
  const Vinculacion = require('./vinculacion.model')(sequelize);
  const TipoDocumento = require('./tipodocumento.model')(sequelize);
  const TipoUsuario = require('./tipousuario.model')(sequelize);
  const CargoUsuario = require('./cargousuario.model')(sequelize);

  return {
    EstadoUsuario, Genero, Vinculacion, TipoDocumento,
    TipoUsuario, CargoUsuario
  };
};
