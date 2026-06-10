const estadousuarioRoutes = require("./estadousuario.routes");
const generoRoutes = require("./genero.routes");
const vinculacionRoutes = require("./vinculacion.routes");
const tipodocumentoRoutes = require("./tipodocumento.routes");
const tipousuarioRoutes = require("./tipousuario.routes");
const cargousuarioRoutes = require("./cargousuario.routes");
const sedeRoutes = require("./sede.routes");
const usuarioRoutes = require("./usuario.routes");
const autenticacionRoutes = require("./autenticacion.routes");

const mountRoutes = (app) => {
  app.use("/generales/estadousuario", estadousuarioRoutes);
  app.use("/generales/genero", generoRoutes);
  app.use("/generales/vinculacion", vinculacionRoutes);
  app.use("/generales/tipodocumento", tipodocumentoRoutes);
  app.use("/generales/tipousuario", tipousuarioRoutes);
  app.use("/pilares/cargousuario", cargousuarioRoutes);
  app.use("/pilares/sede", sedeRoutes);
  app.use("/pilar/usuario", usuarioRoutes);
  app.use("/pilar/auth", autenticacionRoutes);
};

module.exports = mountRoutes;
