const {CargoUsuario} = require("../models");
const logger = require("../middlewares/logger.middleware");


const asyncHandler = require("../utils/asyncHandler");
const { success, notFound, created } = require("../utils/response");
exports.getCargoUsuarioAll = asyncHandler(async (req, res) => {    const cargosusuario = await CargoUsuario.findAll();
    logger.info("Cargos Usuario obtenidos correctamente");
    success(res, cargosusuario);
});

exports.getCargoUsuarioById = asyncHandler(async (req, res) => {    const cargousuario = await CargoUsuario.findByPk(req.params.id);
    if (!cargousuario) {
      return notFound(res, "Cargo Usuario no encontrada");
    }
    logger.info("Cargo Usuario obtenido correctamente por su ID");
    success(res, cargousuario);
});

exports.createCargoUsuario = asyncHandler(async (req, res) => {    const cargousuario = await CargoUsuario.create(req.body);
    logger.info("Cargo Usuario creado correctamente");
    created(res, cargousuario);
});

exports.updateCargoUsuario = asyncHandler(async (req, res) => {    const cargousuario = await CargoUsuario.findByPk(req.params.id);
    if (!cargousuario) {
      return notFound(res, "Cargo Usuario no encontrada");
    }
    await cargousuario.update(req.body);
    logger.info("Cargo Usuario actualizado correctamente");
    success(res, cargousuario);
});

exports.deleteCargoUsuario = asyncHandler(async (req, res) => {    const cargousuario = await CargoUsuario.findByPk(req.params.id);
    if (!cargousuario) {
      return notFound(res, "Cargo Usuario no encontrada");
    }
    await cargousuario.destroy();
    logger.info("Cargo Usuario eliminado correctamente");
    success(res, { message: "Cargo Usuario eliminada" });
});
