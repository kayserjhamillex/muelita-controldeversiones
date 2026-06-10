exports.success = (res, data, statusCode = 200) => {
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return res.status(statusCode).json({ status: 'success', ...data });
  }
  return res.status(statusCode).json(data);
};

exports.created = (res, data) => {
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return res.status(201).json({ status: 'success', ...data });
  }
  return res.status(201).json(data);
};

exports.error = (res, message, statusCode = 500) => {
  return res.status(statusCode).json({ status: 'error', error: message });
};

exports.notFound = (res, message = 'Recurso no encontrado') => {
  return res.status(404).json({ status: 'error', error: message });
};

exports.badRequest = (res, message) => {
  return res.status(400).json({ status: 'error', error: message });
};

exports.unauthorized = (res, message = 'No autorizado') => {
  return res.status(401).json({ status: 'error', error: message });
};

exports.conflict = (res, message) => {
  return res.status(409).json({ status: 'error', error: message });
};
