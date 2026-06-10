const {Sede} = require("../models");
const logger = require("../middlewares/logger.middleware");


const asyncHandler = require("../utils/asyncHandler");
const { success, notFound, created } = require("../utils/response");
exports.getSedeAll = asyncHandler(async (req, res) => {    const sedes = await Sede.findAll();
    logger.info("Sedes obtenidos correctamente");
    success(res, sedes);
});
exports.getSedeByEmpresa = asyncHandler(async (req, res) => {    const { empresa } = req.params;
    const sedes = await Sede.findAll(
      {
        where: {
          EmpresaId: empresa
        }
      }
    );
    if (!sedes) {
      return notFound(res, "Sedes no encontrada");
    }
    logger.info("Sedes obtenidas correctamente por su asociacion con la Empresa");
    success(res, sedes);
});

exports.getSedeById = asyncHandler(async (req, res) => {    const sede = await Sede.findByPk(req.params.id);
    if (!sede) {
      return notFound(res, "Sede no encontrada");
    }
    logger.info("Sede obtenido correctamente por su ID");
    success(res, sede);
});

exports.createSede = asyncHandler(async (req, res) => {    const sede = await Sede.create(req.body);
    logger.info("Sedes creado correctamente");
    created(res, sede);
});

exports.updateSede = asyncHandler(async (req, res) => {    const sede = await Sede.findByPk(req.params.id);
    if (!sede) {
      return notFound(res, "Sede no encontrada");
    }
    await sede.update(req.body);
    logger.info("Sedes actualizado correctamente");
    success(res, sede);
});

exports.deleteSede = asyncHandler(async (req, res) => {    const sede = await Sede.findByPk(req.params.id);
    if (!sede) {
      return notFound(res, "Sede no encontrada");
    }
    await sede.destroy();
    logger.info("Sedes eliminado correctamente");
    success(res, { message: "Sede eliminada" });
});
