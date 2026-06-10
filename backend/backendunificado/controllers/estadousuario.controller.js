const {EstadoUsuario} = require("../models");
const logger = require("../middlewares/logger.middleware");


const asyncHandler = require("../utils/asyncHandler");
const { success, notFound, created } = require("../utils/response");
exports.getEstadoUsuarioAll = asyncHandler(async (req, res) => {    const estados = await EstadoUsuario.findAll();
    logger.info("EstadoUsuarios obtenidos correctamente");
    success(res, estados);
});

exports.getEstadoUsuarioById = asyncHandler(async (req, res) => {    const estado = await EstadoUsuario.findByPk(req.params.id);
    if (!estado) {
      return notFound(res, "Estado Usuario no encontrada");
    }
    logger.info("EstadoUsuario obtenido correctamente por su ID");
    success(res, estado);
});

exports.createEstadoUsuario = asyncHandler(async (req, res) => {    const estado = await EstadoUsuario.create(req.body);
    logger.info("EstadoUsuarios creado correctamente");
    created(res, estado);
});

exports.updateEstadoUsuario = asyncHandler(async (req, res) => {    const estado = await EstadoUsuario.findByPk(req.params.id);
    if (!estado) {
      return notFound(res, "Estado Usuario no encontrada");
    }
    await estado.update(req.body);
    logger.info("EstadoUsuarios actualizado correctamente");
    success(res, estado);
});

exports.deleteEstadoUsuario = asyncHandler(async (req, res) => {    const estado = await EstadoUsuario.findByPk(req.params.id);
    if (!estado) {
      return notFound(res, "Estado Usuario no encontrada");
    }
    await estado.destroy();
    logger.info("EstadoUsuarios eliminado correctamente");
    success(res, { message: "Estado Usuario eliminada" });
});
