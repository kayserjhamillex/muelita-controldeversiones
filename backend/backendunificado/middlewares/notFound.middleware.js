exports.notFoundHandler = (req, res) => {
  res.status(404).json({ error: 'Endpoint no encontrado', path: req.originalUrl });
};
