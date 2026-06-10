const express = require("express");
const GeneroController = require("../controllers/genero.controller");

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Genero:
 *       type: object
 *       required:
 *         - id
 *       properties:
 *         id:
 *           type: number
 *           description: ID de Genero
 *       example:
 *         id: 1
 */
/**
 * @swagger
 * tags:
 *   name: Genero
 *   description: API para gestionar Genero
 */
/**
 * @swagger
 * /generales/genero:
 *   get:
 *     summary: Obtiene la lista de Genero
 *     tags: [Genero]
 *     responses:
 *       200:
 *         description: Lista de Genero.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Genero'
 */
/**
 * @swagger
 * /generales/genero/{id}:
 *   get:
 *     summary: Obtiene un Genero por ID
 *     tags: [Genero]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del Genero
 *     responses:
 *       200:
 *         description: Genero encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Genero'
 *       404:
 *         description: Genero no encontrado.
 */
/**
 * @swagger
 * /generales/genero/create:
 *   post:
 *     summary: Crea un nuevo Genero
 *     tags: [Genero]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Genero'
 *     responses:
 *       201:
 *         description: Genero creado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Genero'
 */
/**
 * @swagger
 * /generales/genero/update/{id}:
 *   put:
 *     summary: Actualiza un Genero existente
 *     tags: [Genero]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del Genero a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Genero'
 *     responses:
 *       200:
 *         description: Genero actualizado exitosamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Genero'
 *       404:
 *         description: Genero no encontrado.
 */
/**
 * @swagger
 * /generales/genero/{id}:
 *   delete:
 *     summary: Elimina un Genero por ID
 *     tags: [Genero]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: number
 *         required: true
 *         description: ID del Genero a eliminar
 *     responses:
 *       200:
 *         description: Genero eliminado exitosamente.
 *       404:
 *         description: Genero no encontrado.
 */


router.get("/", GeneroController.getGeneroAll);
router.get("/:id", GeneroController.getGeneroById);
router.post("/create", GeneroController.createGenero);
router.put("/update/:id", GeneroController.updateGenero);
router.delete("/:id", GeneroController.deleteGenero);

module.exports = router;
