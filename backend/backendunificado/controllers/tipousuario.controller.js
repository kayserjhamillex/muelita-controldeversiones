const {TipoUsuario} = require("../models");
const logger = require("../middlewares/logger.middleware");


const asyncHandler = require("../utils/asyncHandler");
const { success, notFound, created } = require("../utils/response");
exports.getTipoUsuarioAll = asyncHandler(async (req, res) => {    const TiposUsuario = await TipoUsuario.findAll();
    logger.info("TipoUsuarios obtenidos correctamente");
    success(res, TiposUsuario);
});

exports.getTipoUsuarioById = asyncHandler(async (req, res) => {    const tipoUsuario = await TipoUsuario.findByPk(req.params.id);
    if (!tipoUsuario) {
      return notFound(res, "Tipo Usuario no encontrada");
    }
    logger.info("Tipo Usuario obtenido correctamente por su ID");
    success(res, tipoUsuario);
});

exports.createTipoUsuario = asyncHandler(async (req, res) => {    const tipoUsuario = await TipoUsuario.create(req.body);
    logger.info("Tipo Usuario creado correctamente");
    created(res, tipoUsuario);
});

exports.updateTipoUsuario = asyncHandler(async (req, res) => {    const tipoUsuario = await TipoUsuario.findByPk(req.params.id);
    if (!tipoUsuario) {
      return notFound(res, "Tipo Usuario no encontrada");
    }
    await tipoUsuario.update(req.body);
    logger.info("Tipo Usuario actualizado correctamente");
    success(res, tipoUsuario);
});

exports.deleteTipoUsuario = asyncHandler(async (req, res) => {    const tipoUsuario = await TipoUsuario.findByPk(req.params.id);
    if (!tipoUsuario) {
      return notFound(res, "Tipo Usuario no encontrada");
    }
    await tipoUsuario.destroy();
    logger.info("Tipo Usuario eliminado correctamente");
    success(res, { message: "Tipo Usuario eliminada" });
});
