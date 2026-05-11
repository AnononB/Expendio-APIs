// Importa el modelo de productos
const Producto = require('../models/productos');

// Controlador para OBTENER todos los productos
exports.getAll = async (req, res) => { 
  try { 
    res.json(await Producto.getAll()); 
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  } 
};

// Controlador para OBTENER un producto por ID
exports.getById = async (req, res) => { 
  try { 
    res.json(await Producto.getById(req.params.id)); 
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  } 
};

// Controlador para CREAR un nuevo producto
exports.create = async (req, res) => { 
  try { 
    await Producto.create(req.body); 
    res.status(201).json({ message: 'Creado' }); 
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  } 
};

// Controlador para EDITAR un producto
exports.update = async (req, res) => { 
  try { 
    await Producto.update(req.params.id, req.body); 
    res.json({ message: 'Actualizado' }); 
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  } 
};

// Controlador para BORRAR un producto
exports.delete = async (req, res) => { 
  try { 
    await Producto.delete(req.params.id); 
    res.json({ message: 'Eliminado' }); 
  } catch (error) { 
    res.status(500).json({ message: error.message }); 
  } 
};