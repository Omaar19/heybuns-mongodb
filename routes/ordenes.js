const express = require('express');
const router = express.Router();
const Orden = require('../models/Orden');
const Producto = require('../models/Producto');
const { verificarSesion } = require('./middleware');

// ── GET /ordenes — listar todas las órdenes
router.get('/', verificarSesion, async (req, res) => {
  try {
    // populate('productos') trae los datos completos de cada producto
    const ordenes = await Orden.find().populate('productos').sort({ createdAt: -1 });
    res.render('ordenes/index', {
      ordenes,
      usuario: req.session.usuarioNombre,
      mensaje: req.query.msg || null
    });
  } catch (error) {
    console.error(error);
    res.render('error', { mensaje: 'Error al cargar órdenes' });
  }
});

// ── GET /ordenes/nueva — mostrar formulario para crear orden
router.get('/nueva', verificarSesion, async (req, res) => {
  try {
    const productos = await Producto.find({ disponible: true });
    res.render('ordenes/form', {
      orden: null,
      productos,
      error: null,
      usuario: req.session.usuarioNombre
    });
  } catch (error) {
    res.redirect('/ordenes');
  }
});

// ── POST /ordenes/nueva — guardar nueva orden
router.post('/nueva', verificarSesion, async (req, res) => {
  try {
    let { cliente, productosSeleccionados, notas } = req.body;

    // Asegurarnos que productosSeleccionados sea siempre un array
    if (!productosSeleccionados) productosSeleccionados = [];
    if (!Array.isArray(productosSeleccionados)) {
      productosSeleccionados = [productosSeleccionados];
    }

    if (productosSeleccionados.length === 0) {
      const productos = await Producto.find({ disponible: true });
      return res.render('ordenes/form', {
        orden: null,
        productos,
        error: 'Debes seleccionar al menos un producto',
        usuario: req.session.usuarioNombre
      });
    }

    // Calcular el total sumando los precios de los productos seleccionados
    const productosEncontrados = await Producto.find({
      _id: { $in: productosSeleccionados }
    });
    const total = productosEncontrados.reduce((suma, p) => suma + p.precio, 0);

    await Orden.create({
      cliente,
      productos: productosSeleccionados,
      total,
      notas: notas || ''
    });

    res.redirect('/ordenes?msg=Orden creada correctamente');

  } catch (error) {
    console.error(error);
    const productos = await Producto.find({ disponible: true });
    res.render('ordenes/form', {
      orden: null,
      productos,
      error: 'Error al crear la orden: ' + error.message,
      usuario: req.session.usuarioNombre
    });
  }
});

// ── GET /ordenes/:id — ver detalle de una orden
router.get('/:id', verificarSesion, async (req, res) => {
  try {
    const orden = await Orden.findById(req.params.id).populate('productos');
    if (!orden) return res.redirect('/ordenes');
    res.render('ordenes/detalle', {
      orden,
      usuario: req.session.usuarioNombre
    });
  } catch (error) {
    res.redirect('/ordenes');
  }
});

// ── GET /ordenes/:id/editar — mostrar formulario de edición
router.get('/:id/editar', verificarSesion, async (req, res) => {
  try {
    const orden = await Orden.findById(req.params.id).populate('productos');
    const productos = await Producto.find({ disponible: true });
    if (!orden) return res.redirect('/ordenes');
    res.render('ordenes/form', {
      orden,
      productos,
      error: null,
      usuario: req.session.usuarioNombre
    });
  } catch (error) {
    res.redirect('/ordenes');
  }
});

// ── POST /ordenes/:id/editar — guardar cambios de la orden
router.post('/:id/editar', verificarSesion, async (req, res) => {
  try {
    let { cliente, productosSeleccionados, estado, notas } = req.body;

    if (!productosSeleccionados) productosSeleccionados = [];
    if (!Array.isArray(productosSeleccionados)) {
      productosSeleccionados = [productosSeleccionados];
    }

    const productosEncontrados = await Producto.find({
      _id: { $in: productosSeleccionados }
    });
    const total = productosEncontrados.reduce((suma, p) => suma + p.precio, 0);

    await Orden.findByIdAndUpdate(req.params.id, {
      cliente,
      productos: productosSeleccionados,
      total,
      estado,
      notas: notas || ''
    }, { runValidators: true });

    res.redirect('/ordenes?msg=Orden actualizada correctamente');

  } catch (error) {
    const orden = await Orden.findById(req.params.id).populate('productos');
    const productos = await Producto.find({ disponible: true });
    res.render('ordenes/form', {
      orden,
      productos,
      error: 'Error al actualizar: ' + error.message,
      usuario: req.session.usuarioNombre
    });
  }
});

// ── POST /ordenes/:id/eliminar — eliminar orden
router.post('/:id/eliminar', verificarSesion, async (req, res) => {
  try {
    await Orden.findByIdAndDelete(req.params.id);
    res.redirect('/ordenes?msg=Orden eliminada correctamente');
  } catch (error) {
    res.redirect('/ordenes');
  }
});

module.exports = router;