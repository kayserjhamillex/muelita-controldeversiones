module.exports = (models) => {
  const {
    Empresa, Sede, Usuario, Auditoria
  } = models;

  Empresa.hasMany(Sede);
  Sede.belongsTo(Empresa);

  Usuario.hasMany(Auditoria);
  Auditoria.belongsTo(Usuario);
};
