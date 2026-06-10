const {Vinculacion} = require("../models");
const logger = require("../middlewares/logger.middleware");


const asyncHandler = require("../utils/asyncHandler");
const { success, notFound, created } = require("../utils/response");
exports.getVinculacionAll = asyncHandler(async (req, res) => {    const Vinculaciones = await Vinculacion.findAll();
    logger.info("Vinculacions obtenidos correctamente");
    success(res, Vinculaciones);
});

exports.getVinculacionById = asyncHandler(async (req, res) => {    const vinculacion = await Vinculacion.findByPk(req.params.id);
    if (!vinculacion) {
      return notFound(res, "Vinculacion no encontrada");
    }
    logger.info("Vinculacion obtenido correctamente por su ID");
    success(res, vinculacion);
});

exports.createVinculacion = asyncHandler(async (req, res) => {    const vinculacion = await Vinculacion.create(req.body);
    logger.info("Vinculacions creado correctamente");
    created(res, vinculacion);
});

exports.updateVinculacion = asyncHandler(async (req, res) => {    const vinculacion = await Vinculacion.findByPk(req.params.id);
    if (!vinculacion) {
      return notFound(res, "Vinculacion no encontrada");
    }
    await vinculacion.update(req.body);
    logger.info("Vinculacions actualizado correctamente");
    success(res, vinculacion);
});

exports.deleteVinculacion = asyncHandler(async (req, res) => {    const vinculacion = await Vinculacion.findByPk(req.params.id);
    if (!vinculacion) {
      return notFound(res, "Vinculacion no encontrada");
    }
    await vinculacion.destroy();
    logger.info("Vinculacions eliminado correctamente");
    success(res, { message: "Vinculacion eliminada" });
});
