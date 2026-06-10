const logger = require("./logger.middleware");

exports.errorHandler = (err, req, res, next) => {
  logger.error(err.stack || err.message);

  if (err.name === 'SequelizeUniqueConstraintError') {
    const field = err.errors?.[0]?.path || 'campo';
    return res.status(409).json({ error: `El valor para "${field}" ya esta en uso` });
  }

  if (err.name === 'SequelizeValidationError') {
    const messages = err.errors?.map(e => e.message) || [];
    return res.status(400).json({ error: 'Error de validacion', details: messages });
  }

  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({ error: 'Error de referencia: el registro esta relacionado con otros datos' });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'JSON invalido' });
  }

  res.status(err.statusCode || err.status || 500).json({
    error: process.env.NODE_ENV === 'development' ? err.message : 'Error interno del servidor'
  });
};
