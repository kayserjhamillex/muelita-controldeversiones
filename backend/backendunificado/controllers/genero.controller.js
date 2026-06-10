const {Genero} = require("../models");
const logger = require("../middlewares/logger.middleware");


const asyncHandler = require("../utils/asyncHandler");
const { success, notFound, created } = require("../utils/response");
exports.getGeneroAll = asyncHandler(async (req, res) => {    const generos = await Genero.findAll();
    logger.info("Generos obtenidos correctamente");
    success(res, generos);
});

exports.getGeneroById = asyncHandler(async (req, res) => {    const genero = await Genero.findByPk(req.params.id);
    if (!genero) {
      return notFound(res, "Genero no encontrada");
    }
    logger.info("Genero obtenido correctamente por su ID");
    success(res, genero);
});

exports.createGenero = asyncHandler(async (req, res) => {    const genero = await Genero.create(req.body);
    logger.info("Generos creado correctamente");
    created(res, genero);
});

exports.updateGenero = asyncHandler(async (req, res) => {    const genero = await Genero.findByPk(req.params.id);
    if (!genero) {
      return notFound(res, "Genero no encontrada");
    }
    await genero.update(req.body);
    logger.info("Generos actualizado correctamente");
    success(res, genero);
});

exports.deleteGenero = asyncHandler(async (req, res) => {    const genero = await Genero.findByPk(req.params.id);
    if (!genero) {
      return notFound(res, "Genero no encontrada");
    }
    await genero.destroy();
    logger.info("Generos eliminado correctamente");
    success(res, { message: "Genero eliminada" });
});
