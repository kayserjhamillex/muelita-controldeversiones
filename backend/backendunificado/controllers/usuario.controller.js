const {Usuario} = require("../models");
const bcrypt = require("bcryptjs");
const logger = require("../middlewares/logger.middleware");
const { Op } = require('sequelize');
const { SALT_ROUNDS } = require("../utils/constants");
const asyncHandler = require("../utils/asyncHandler");
const { success, notFound, badRequest } = require("../utils/response");

exports.getUsuarioAll = asyncHandler(async (req, res) => {
  const usuarios = await Usuario.findAll();
  logger.info("Usuarios obtenidos correctamente");
  success(res, usuarios);
});

exports.getUsuarioById = asyncHandler(async (req, res) => {
  const usuario = await Usuario.findByPk(req.params.id);
  if (!usuario) return notFound(res, "Usuario no encontrado");
  logger.info("Usuario obtenido correctamente por su ID");
  success(res, usuario);
});

exports.createUsuario = asyncHandler(async (req, res) => {
  const { Nombre, Apellido, Correo, Celular, TipoDocumentoId, Documento, Colegiatura, CodigoEspecialista, FechaNacimiento, GeneroId, Contrasenia, TipoUsuarioId, EstadoId, VinculacionId, SedeId, Foto, Codigo } = req.body;
  const hashedPassword = await bcrypt.hash(Contrasenia, SALT_ROUNDS);
  const usuario = await Usuario.create({ Nombre, Apellido, Correo, Celular, TipoDocumentoId, Documento, Colegiatura, CodigoEspecialista, FechaNacimiento, GeneroId, Contrasenia: hashedPassword, TipoUsuarioId, EstadoId, VinculacionId, SedeId, Foto, Codigo });
  logger.info("Usuario creado correctamente");
  res.status(201).json(usuario);
});

exports.updateUsuario = asyncHandler(async (req, res) => {
  const usuario = await Usuario.findByPk(req.params.id);
  if (!usuario) return notFound(res, "Usuario no encontrado");
  await usuario.update(req.body);
  logger.info("Usuario actualizado correctamente");
  success(res, usuario);
});

exports.updatePassword = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { contraseniaActual, nuevaContrasenia } = req.body;
  const usuario = await Usuario.findByPk(id);
  if (!usuario) return notFound(res, "Usuario no encontrado");
  const esCorrecta = await bcrypt.compare(contraseniaActual, usuario.contrasenia);
  if (!esCorrecta) return badRequest(res, "Contrasenia actual incorrecta");
  const hashedPassword = await bcrypt.hash(nuevaContrasenia, SALT_ROUNDS);
  await usuario.update({ contrasenia: hashedPassword });
  logger.info("Contrasenia del Usuario actualizada correctamente");
  success(res, { mensaje: "Contrasenia actualizada correctamente" });
});

exports.deleteUsuario = asyncHandler(async (req, res) => {
  const usuario = await Usuario.findByPk(req.params.id);
  if (!usuario) return notFound(res, "Usuario no encontrado");
  await usuario.destroy();
  logger.info("Usuario eliminado correctamente");
  success(res, { message: "Usuario eliminado" });
});

exports.buscarPorCorreo = asyncHandler(async (req, res) => {
  const { correo } = req.params;
  if (!correo) return badRequest(res, "Debe proporcionar un correo");
  const usuario = await Usuario.findOne({ where: { Correo: correo } });
  if (!usuario) return notFound(res, "Usuario no encontrado");
  logger.info("Usuario encontrado por su correo");
  res.json(usuario);
});

exports.buscarPorCelular = asyncHandler(async (req, res) => {
  const { celular } = req.params;
  if (!celular) return badRequest(res, "Debe proporcionar un numero de celular");
  const usuario = await Usuario.findOne({ where: { Celular: celular } });
  if (!usuario) return notFound(res, "Usuario no encontrado");
  logger.info("Usuario encontrado por su celular");
  res.json(usuario);
});

exports.buscarPorDocumento = asyncHandler(async (req, res) => {
  const { documento } = req.params;
  if (!documento) return badRequest(res, "Debe proporcionar un documento");
  const usuario = await Usuario.findOne({ where: { Documento: documento } });
  if (!usuario) return notFound(res, "Usuario no encontrado");
  logger.info("Usuario encontrado por su documento");
  res.json(usuario);
});

exports.filtrarPorTipoDocumento = asyncHandler(async (req, res) => {
  const { tipodocumento } = req.params;
  if (!tipodocumento) return badRequest(res, "Debe proporcionar un tipo de documento");
  const usuarios = await Usuario.findAll({ where: { TipoDocumentoId: tipodocumento } });
  logger.info("Usuarios filtrados por tipo de documento correctamente");
  success(res, usuarios);
});

exports.filtrarPorGenero = asyncHandler(async (req, res) => {
  const { genero } = req.params;
  if (!genero) return badRequest(res, "Debe proporcionar un genero");
  const usuarios = await Usuario.findAll({ where: { GeneroId: genero } });
  logger.info("Usuarios filtrados por genero correctamente");
  success(res, usuarios);
});

exports.filtrarPorTipoUsuario = asyncHandler(async (req, res) => {
  const { tipoUsuario } = req.params;
  if (!tipoUsuario) return badRequest(res, "Debe proporcionar un tipo de usuario");
  const usuarios = await Usuario.findAll({ where: { TipoUsuarioId: tipoUsuario } });
  logger.info("Usuarios filtrados por tipo de usuario correctamente");
  success(res, usuarios);
});

exports.filtrarPorEstado = asyncHandler(async (req, res) => {
  const { estado } = req.params;
  if (!estado) return badRequest(res, "Debe proporcionar un estado");
  const usuarios = await Usuario.findAll({ where: { EstadoId: estado } });
  logger.info("Usuarios filtrados por estado correctamente");
  success(res, usuarios);
});

exports.filtrarPorVinculacion = asyncHandler(async (req, res) => {
  const { vinculacion } = req.params;
  if (!vinculacion) return badRequest(res, "Debe proporcionar una vinculacion");
  const usuarios = await Usuario.findAll({ where: { vinculacionId: vinculacion } });
  logger.info("Usuarios filtrados por vinculacion correctamente");
  success(res, usuarios);
});

exports.filtrarPorSede = asyncHandler(async (req, res) => {
  const { sede } = req.params;
  if (!sede) return badRequest(res, "Debe proporcionar una sede");
  const usuarios = await Usuario.findAll({ where: { SedeId: sede } });
  logger.info("Usuarios filtrados por sede correctamente");
  success(res, usuarios);
});

exports.filtrarOdontologosPorSede = asyncHandler(async (req, res) => {
  const { sede } = req.params;
  if (!sede) return badRequest(res, "Debe proporcionar una sede");
  const usuarios = await Usuario.findAll({ where: { SedeId: sede, VinculacionId: { [Op.ne]: 4 }, TipoUsuarioId: 6 } });
  logger.info("Odontologos filtrados por sede correctamente");
  success(res, usuarios);
});
