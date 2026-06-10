const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require('compression');
const rateLimit = require("express-rate-limit");

dotenv.config();

const { sequelize } = require("./models");
const swaggerDocs = require("./config/swagger");
const mountRoutes = require("./routes/index");
const { notFoundHandler } = require("./middlewares/notFound.middleware");
const { errorHandler } = require("./middlewares/error.middleware");
const logger = require("./middlewares/logger.middleware");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(compression());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { error: 'Demasiadas solicitudes, intente mas tarde' }
});
app.use(limiter);

const corsOptions = {
  origin: process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(",")
    : [
        "http://localhost:4200",
        "https://localhost:4201",
        "http://localhost:4202",
        "http://localhost:3201",
        "http://localhost:3202"
      ],
  methods: "GET,POST,PUT,DELETE,OPTIONS,PATCH",
  allowedHeaders: "Content-Type,Authorization,Cache-Control,Pragma,Expires",
};
app.use(cors(corsOptions));

app.use(express.json());

app.use(morgan(":method :url :status :res[content-length] - :response-time ms", {
  stream: { write: (message) => logger.info(message.trim()) }
}));

swaggerDocs(app);

mountRoutes(app);

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'Backend Gestion de Usuarios',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

if (require.main === module) {
  sequelize.sync()
    .then(() => console.log("Base de datos sincronizada sin perder datos"))
    .catch((err) => console.error("Error al sincronizar la BD:", err))
    .finally(() => {
      const server = app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
        console.log(`Ver en http://localhost:${PORT}`);
      });

      const shutdown = (signal) => {
        console.log(`${signal} recibida - cerrando servidor...`);
        server.close(() => {
          sequelize.close().then(() => {
            console.log('Servidor cerrado');
            process.exit(0);
          });
        });
        setTimeout(() => { console.error('Shutdown forzado por timeout'); process.exit(1); }, 10000);
      };
      process.on('SIGTERM', () => shutdown('SIGTERM'));
      process.on('SIGINT', () => shutdown('SIGINT'));
    });
}

module.exports = app;
