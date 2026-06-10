const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

exports.verifyToken = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader) {
    return res.status(401).json({
      error: "Acceso denegado. Token requerido."
    });
  }
  const token = authHeader.replace("Bearer ", "").trim();
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      error: "Token invalido o expirado."
    });
  }
};

exports.generateToken = (user) => {
  return jwt.sign(
    { id: user.id, correo: user.Correo, tipoUsuarioId: user.TipoUsuarioId },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
};
