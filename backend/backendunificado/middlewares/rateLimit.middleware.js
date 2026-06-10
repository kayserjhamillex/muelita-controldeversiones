const rateLimit = require("express-rate-limit");

exports.loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  message: "Demasiados intentos de inicio de sesion, intenta de nuevo mas tarde.",
  headers: true,
});
