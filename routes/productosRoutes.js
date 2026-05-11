// Importa Express para crear las rutas
const express = require('express');
const router = express.Router();

// Importa el controlador que tiene la lógica
const controller = require('../controllers/productosController');

// RUTAS disponibles para productos
router.get('/', controller.getAll);        // GET /api/productos
router.get('/:id', controller.getById);    // GET /api/productos/:id
router.post('/', controller.create);       // POST /api/productos
router.put('/:id', controller.update);     // PUT /api/productos/:id
router.delete('/:id', controller.delete);  // DELETE /api/productos/:id

// Exporta las rutas
module.exports = router;