const express = require("express");
const TipoDocumentoController = require("../controllers/tipodocumento.controller");

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     TipoDocumento:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: number
 *           description: ID de TipoDocumento
 *       example:
 *         id: 1
 */
/**
 * @swagger
 * tags:
 *   name: TipoDocumento
 *   description: API para gestionar TipoDocumento
 */
/**
 * @swagger
 * /generales/tipodocumento:
 *   get:
 *     summary: Obtiene la lista de TipoDocumento
 *     tags: [TipoDocumento]
 *     responses:
 *       200:
 *         description: Lista de TipoDocumento.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TipoDocumento'
 */
/**
 * @swagger
 * /generales/tipodocumento/{id}:
 *   get:
 *     summary: Obtiene un TipoDocumento por ID
 *     tags: [TipoDocumento]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del TipoDocumento
 *     responses:
 *       200:
 *         description: TipoDocumento encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TipoDocumento'
 *       404:
 *         description: TipoDocumento no encontrado.
 */
/**
 * @swagger
 * /generales/tipodocumento/create:
 *   post:
 *     summary: Crea un nuevo TipoDocumento
 *     tags: [TipoDocumento]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TipoDocumento'
 *     responses:
 *       201:
 *         description: TipoDocumento creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TipoDocumento'
 */
/**
 * @swagger
 * /generales/tipodocumento/update/{id}:
 *   put:
 *     summary: Actualiza un TipoDocumento existente
 *     tags: [TipoDocumento]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del TipoDocumento a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TipoDocumento'
 *     responses:
 *       200:
 *         description: TipoDocumento actualizado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TipoDocumento'
 *       404:
 *         description: TipoDocumento no encontrado.
 */
/**
 * @swagger
 * /generales/tipodocumento/{id}:
 *   delete:
 *     summary: Elimina un TipoDocumento por ID
 *     tags: [TipoDocumento]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del TipoDocumento a eliminar
 *     responses:
 *       200:
 *         description: TipoDocumento eliminado exitosamente.
 *       404:
 *         description: TipoDocumento no encontrado.
 */


router.get("/", TipoDocumentoController.getTipoDocumentoAll);
router.get("/:id", TipoDocumentoController.getTipoDocumentoById);
router.post("/create", TipoDocumentoController.createTipoDocumento);
router.put("/update/:id", TipoDocumentoController.updateTipoDocumento);
router.delete("/:id", TipoDocumentoController.deleteTipoDocumento);

module.exports = router;
