const express = require('express');
const router = express.Router();
const runnerController = require('../controllers/RunnerController');

/**
 * @swagger
 * /api/runners:
 *   post:
 *     summary: Cadastrar um corredor
 *     tags: [Runners]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - email
 *               - idade
 *               - dataNascimento
 *               - kmHora
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *                 example: abcd@gmail.com
 *               idade:
 *                 type: integer
 *               dataNascimento:
 *                 type: string
 *                 example: 31/12/1990
 *                 description: Formato dd/mm/aaaa
 *               telefone:
 *                 type: string
 *                 description: DDD seguido de 9 dígitos, apenas números
 *                 example: 11999999999
 *               genero:
 *                 type: string
 *                 enum: [feminino, masculino]
 *               cidade:
 *                 type: string
 *               uf:
 *                 type: string
 *               pais:
 *                 type: string
 *               kmHora:
 *                 type: number
 *                 description: Tempo em horas para completar a maratona
 *     responses:
 *       201:
 *         description: Corredor cadastrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 nome:
 *                   type: string
 *                 email:
 *                   type: string
 *                 idade:
 *                   type: integer
 *                 dataNascimento:
 *                   type: string
 *                 telefone:
 *                   type: string
 *                 genero:
 *                   type: string
 *                 cidade:
 *                   type: string
 *                 uf:
 *                   type: string
 *                 pais:
 *                   type: string
 *                 kmHora:
 *                   type: number
 *                 categoria:
 *                   type: string
 *                   enum: [Verde, Amarelo, Azul]
 *       400:
 *         description: Erro de validação
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
router.post('/', runnerController.createRunner);

module.exports = router;