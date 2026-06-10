const express = require("express");
const EstadoUsuarioController = require("../controllers/estadousuario.controller");

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     EstadoUsuario:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: number
 *           description: ID de EstadoUsuario
 *       example:
 *         id: 1
 */
/**
 * @swagger
 * tags:
 *   name: EstadoUsuario
 *   description: API para gestionar EstadoUsuario
 */
/**
 * @swagger
 * /generales/estadousuario:
 *   get:
 *     summary: Obtiene la lista de EstadoUsuario
 *     tags: [EstadoUsuario]
 *     responses:
 *       200:
 *         description: Lista de EstadoUsuario.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/EstadoUsuario'
 */
/**
 * @swagger
 * /generales/estadousuario/{id}:
 *   get:
 *     summary: Obtiene un EstadoUsuario por ID
 *     tags: [EstadoUsuario]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del EstadoUsuario
 *     responses:
 *       200:
 *         description: EstadoUsuario encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EstadoUsuario'
 *       404:
 *         description: EstadoUsuario no encontrado.
 */
/**
 * @swagger
 * /generales/estadousuario/create:
 *   post:
 *     summary: Crea un nuevo EstadoUsuario
 *     tags: [EstadoUsuario]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EstadoUsuario'
 *     responses:
 *       201:
 *         description: EstadoUsuario creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EstadoUsuario'
 */
/**
 * @swagger
 * /generales/estadousuario/update/{id}:
 *   put:
 *     summary: Actualiza un EstadoUsuario existente
 *     tags: [EstadoUsuario]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del EstadoUsuario a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EstadoUsuario'
 *     responses:
 *       200:
 *         description: EstadoUsuario actualizado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EstadoUsuario'
 *       404:
 *         description: EstadoUsuario no encontrado.
 */
/**
 * @swagger
 * /generales/estadousuario/{id}:
 *   delete:
 *     summary: Elimina un EstadoUsuario por ID
 *     tags: [EstadoUsuario]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del EstadoUsuario a eliminar
 *     responses:
 *       200:
 *         description: EstadoUsuario eliminado exitosamente.
 *       404:
 *         description: EstadoUsuario no encontrado.
 */


router.get("/", EstadoUsuarioController.getEstadoUsuarioAll);
router.get("/:id", EstadoUsuarioController.getEstadoUsuarioById);
router.post("/create", EstadoUsuarioController.createEstadoUsuario);
router.put("/update/:id", EstadoUsuarioController.updateEstadoUsuario);
router.delete("/:id", EstadoUsuarioController.deleteEstadoUsuario);

module.exports = router;
