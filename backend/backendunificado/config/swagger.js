const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Gestion de Usuarios - API",
      version: "1.0.0",
      description: "API para gestion de usuarios del sistema Clinica Dental Imagen.",
    },
    servers: [
      { url: "http://localhost:3000", description: "Desarrollo local" },
    ],
  },
  apis: ["./routes/*.js"],
};

let swaggerSpec;
try {
  swaggerSpec = swaggerJsDoc(options);
} catch (err) {
  console.error("Error al generar especificacion Swagger:", err.message);
  swaggerSpec = { openapi: "3.0.0", info: { title: "Error", version: "1.0.0" }, paths: {} };
}

const swaggerDocs = (app) => {
  if (process.env.NODE_ENV !== 'production') {
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
    console.log(`Swagger docs: http://localhost:${process.env.PORT || 3000}/api-docs`);
  }
};

module.exports = swaggerDocs;
