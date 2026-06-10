const {Usuario} = require("../models");
const bcrypt = require("bcryptjs");
const logger = require("../middlewares/logger.middleware");
const { generateToken } = require("../middlewares/auth.middleware");
const { SALT_ROUNDS } = require("../utils/constants");
const asyncHandler = require("../utils/asyncHandler");
const { success, notFound, badRequest, unauthorized } = require("../utils/response");

exports.loginNroDocumento = asyncHandler(async (req, res) => {
  const { nrodocumento, contrasenia } = req.body;
  const usuario = await Usuario.findOne({ where: { Documento: nrodocumento } });
  if (!usuario) return notFound(res, "Usuario no encontrado con el Nro Documento");
  const esCorrecta = await bcrypt.compare(contrasenia, usuario.Contrasenia);
  if (!esCorrecta) return unauthorized(res, "Contrasena incorrecta");
  const token = generateToken(usuario);
  logger.info("Login realizado correctamente");
  success(res, { mensaje: "Login realizado correctamente", data: usuario, token });
});

exports.logincorreo = asyncHandler(async (req, res) => {
  const { correo, contrasenia } = req.body;
  const usuario = await Usuario.findOne({ where: { Correo: correo } });
  if (!usuario) return notFound(res, "Usuario no encontrado con el Correo");
  const esCorrecta = await bcrypt.compare(contrasenia, usuario.Contrasenia);
  if (!esCorrecta) return unauthorized(res, "Contrasena incorrecta");
  const token = generateToken(usuario);
  logger.info("Login realizado correctamente");
  success(res, { mensaje: "Login realizado correctamente", data: usuario, token });
});

exports.logincelular = asyncHandler(async (req, res) => {
  const { celular, contrasenia } = req.body;
  const usuario = await Usuario.findOne({ where: { Celular: celular } });
  if (!usuario) return notFound(res, "Usuario no encontrado con el Celular");
  const esCorrecta = await bcrypt.compare(contrasenia, usuario.Contrasenia);
  if (!esCorrecta) return unauthorized(res, "Contrasena incorrecta");
  const token = generateToken(usuario);
  logger.info("Login realizado correctamente");
  success(res, { mensaje: "Login realizado correctamente", data: usuario, token });
});

exports.verificarCodigo = asyncHandler(async (req, res) => {
  const { correo, codigoVerificacion } = req.body;
  const usuario = await Usuario.findOne({ where: { Correo: correo, EstadoId: 2 } });
  if (!usuario) return notFound(res, "Usuario no encontrado");
  if (usuario.Codigo !== codigoVerificacion) return badRequest(res, "Codigo de verificacion incorrecto");
  success(res, { mensaje: "Codigo verificado exitosamente", data: usuario });
});

exports.updatePassword = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { contraseniaActual, nuevaContrasenia } = req.body;
  const usuario = await Usuario.findByPk(id);
  if (!usuario) return notFound(res, "Usuario no encontrado");
  const esCorrecta = await bcrypt.compare(contraseniaActual, usuario.Contrasenia);
  if (!esCorrecta) return unauthorized(res, "Contrasena actual incorrecta");
  const hashedPassword = await bcrypt.hash(nuevaContrasenia, SALT_ROUNDS);
  await usuario.update({ Contrasenia: hashedPassword });
  logger.info("Contrasena actualizada correctamente con verificacion");
  success(res, { mensaje: "Contrasena actualizada correctamente con verificacion", data: usuario });
});

exports.resetPassword = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { nuevaContrasenia } = req.body;
  const usuario = await Usuario.findByPk(id);
  if (!usuario) return notFound(res, "Usuario no encontrado");
  const hashedPassword = await bcrypt.hash(nuevaContrasenia, SALT_ROUNDS);
  await usuario.update({ Contrasenia: hashedPassword, EstadoId: 1 });
  logger.info("Contrasena actualizada correctamente");
  success(res, { mensaje: "Contrasena actualizada correctamente", data: usuario });
});
