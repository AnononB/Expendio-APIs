// Importa la conexión a la base de datos MySQL
const db = require('../config/db');

// Clase que maneja todas las operaciones con la tabla 'clientes' en la BD
class clientes {
  
  // Obtiene TODOS los clientes de la base de datos
  static async getAll() { 
    const [rows] = await db.execute('SELECT * FROM clientes'); 
    // Ejecuta: SELECT * FROM clientes
    return rows; // Devuelve la lista de clientes
  }

  // Obtiene UN cliente por su ID
  static async getById(id) { 
    const [rows] = await db.execute('SELECT * FROM clientes WHERE id = ?', [id]); 
    // Ejecuta: SELECT * FROM clientes WHERE id = ? (? se reemplaza con el id)
    return rows[0]; // Devuelve el primer cliente encontrado
  }

  // CREA un nuevo cliente en la base de datos
  static async create(data) {
    // Prepara los datos que vienen desde el controlador
    const formattedData = [
      data.id || null, 
      data.nombre || null, 
      data.apellido_paterno || null, 
      data.apellido_materno || null, 
      data.telefono || null, 
      data.email || null, 
      data.calle || null, 
      data.numero || null, 
      data.colonia || null, 
      data.ciudad || null, 
      data.fecha_registro || null, 
      data.puntos || null
    ];
    // Query SQL para insertar un nuevo cliente
    const sql = 'INSERT INTO clientes (id, nombre, apellido_paterno, apellido_materno, telefono, email, calle, numero, colonia, ciudad, fecha_registro, puntos) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';
    const [result] = await db.execute(sql, formattedData);
    return result; // Devuelve el resultado de la inserción
  }

  // EDITA un cliente existente
  static async update(id, data) {
    // Prepara los datos nuevos que vienen del controlador (sin el id)
    const formattedData = [
      data.nombre || null, 
      data.apellido_paterno || null, 
      data.apellido_materno || null, 
      data.telefono || null, 
      data.email || null, 
      data.calle || null, 
      data.numero || null, 
      data.colonia || null, 
      data.ciudad || null, 
      data.fecha_registro || null, 
      data.puntos || null, 
      id // El id va al final para el WHERE
    ];
    // Query SQL para actualizar los datos del cliente
    const sql = 'UPDATE clientes SET nombre=?, apellido_paterno=?, apellido_materno=?, telefono=?, email=?, calle=?, numero=?, colonia=?, ciudad=?, fecha_registro=?, puntos=? WHERE id=?';
    await db.execute(sql, formattedData);
  }

  // BORRA un cliente de la base de datos
  static async delete(id) { 
    await db.execute('DELETE FROM clientes WHERE id = ?', [id]); 
    // Ejecuta: DELETE FROM clientes WHERE id = ?
  }
}

// Exporta la clase para que otros archivos la usen
module.exports = clientes;