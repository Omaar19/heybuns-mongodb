const mongoose = require('mongoose');

const ordenSchema = new mongoose.Schema({
  cliente: {
    type: String,
    required: [true, 'El nombre del cliente es obligatorio'],
    trim: true
  },
  // Aquí está la RELACIÓN: cada orden tiene una lista de productos
  // Solo guardamos el ID del producto (referencia), no toda su información
  productos: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Producto',          // referencia al modelo Producto
    required: true
  }],
  total: {
    type: Number,
    required: true,
    min: 0
  },
  estado: {
    type: String,
    enum: ['pendiente', 'en preparación', 'listo', 'cancelado'],
    default: 'pendiente'
  },
  notas: {
    type: String,
    trim: true,
    default: ''
  }
}, {
  timestamps: true   // guarda automáticamente la fecha del pedido
});

module.exports = mongoose.model('Orden', ordenSchema);