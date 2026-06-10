const {TipoDocumento} = require("../models");
const logger = require("../middlewares/logger.middleware");


const asyncHandler = require("../utils/asyncHandler");
const { success, notFound, created } = require("../utils/response");
exports.getTipoDocumentoAll = asyncHandler(async (req, res) => {    const tiposdocumento = await TipoDocumento.findAll();
    logger.info("Tipos Documentos obtenidos correctamente");
    success(res, tiposdocumento);
});

exports.getTipoDocumentoById = asyncHandler(async (req, res) => {    const tipodocumento = await TipoDocumento.findByPk(req.params.id);
    if (!tipodocumento) {
      return notFound(res, "Tipo Documento no encontrada");
    }
    logger.info("Tipo Documento obtenido correctamente por su ID");
    success(res, tipodocumento);
});

exports.createTipoDocumento = asyncHandler(async (req, res) => {    const tipodocumento = await TipoDocumento.create(req.body);
    logger.info("Tipo Documento creado correctamente");
    created(res, tipodocumento);
});

exports.updateTipoDocumento = asyncHandler(async (req, res) => {    const tipodocumento = await TipoDocumento.findByPk(req.params.id);
    if (!tipodocumento) {
      return notFound(res, "Tipo Documento no encontrada");
    }
    await tipodocumento.update(req.body);
    logger.info("Tipo Documento actualizado correctamente");
    success(res, tipodocumento);
});

exports.deleteTipoDocumento = asyncHandler(async (req, res) => {    const tipodocumento = await TipoDocumento.findByPk(req.params.id);
    if (!tipodocumento) {
      return notFound(res, "Tipo Documento no encontrada");
    }
    await tipodocumento.destroy();
    logger.info("Tipo Documento eliminado correctamente");
    success(res, { message: "Tipo Documento eliminada" });
});
