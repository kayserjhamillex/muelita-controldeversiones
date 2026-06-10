const express = require("express");
const VinculacionController = require("../controllers/vinculacion.controller");

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Vinculacion:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: number
 *           description: ID de Vinculacion
 *       example:
 *         id: 1
 */
/**
 * @swagger
 * tags:
 *   name: Vinculacion
 *   description: API para gestionar Vinculacion
 */
/**
 * @swagger
 * /generales/vinculacion:
 *   get:
 *     summary: Obtiene la lista de Vinculacion
 *     tags: [Vinculacion]
 *     responses:
 *       200:
 *         description: Lista de Vinculacion.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Vinculacion'
 */
/**
 * @swagger
 * /generales/vinculacion/{id}:
 *   get:
 *     summary: Obtiene un Vinculacion por ID
 *     tags: [Vinculacion]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del Vinculacion
 *     responses:
 *       200:
 *         description: Vinculacion encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Vinculacion'
 *       404:
 *         description: Vinculacion no encontrado.
 */
/**
 * @swagger
 * /generales/vinculacion/create:
 *   post:
 *     summary: Crea un nuevo Vinculacion
 *     tags: [Vinculacion]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Vinculacion'
 *     responses:
 *       201:
 *         description: Vinculacion creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Vinculacion'
 */
/**
 * @swagger
 * /generales/vinculacion/update/{id}:
 *   put:
 *     summary: Actualiza un Vinculacion existente
 *     tags: [Vinculacion]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del Vinculacion a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Vinculacion'
 *     responses:
 *       200:
 *         description: Vinculacion actualizado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Vinculacion'
 *       404:
 *         description: Vinculacion no encontrado.
 */
/**
 * @swagger
 * /generales/vinculacion/{id}:
 *   delete:
 *     summary: Elimina un Vinculacion por ID
 *     tags: [Vinculacion]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del Vinculacion a eliminar
 *     responses:
 *       200:
 *         description: Vinculacion eliminado exitosamente.
 *       404:
 *         description: Vinculacion no encontrado.
 */


router.get("/", VinculacionController.getVinculacionAll);
router.get("/:id", VinculacionController.getVinculacionById);
router.post("/create", VinculacionController.createVinculacion);
router.put("/update/:id", VinculacionController.updateVinculacion);
router.delete("/:id", VinculacionController.deleteVinculacion);

module.exports = router;