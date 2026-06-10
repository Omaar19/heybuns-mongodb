const express = require('express');
const router = express.Router();
const Producto = require('../models/Producto');
const { verificarSesion } = require('./middleware');

// ── GET /productos — listar todos los productos
router.get('/', verificarSesion, async (req, res) => {
  try {
    const productos = await Producto.find().sort({ createdAt: -1 });
    res.render('productos/index', {
      productos,
      usuario: req.session.usuarioNombre,
      mensaje: req.query.msg || null
    });
  } catch (error) {
    console.error(error);
    res.render('error', { mensaje: 'Error al cargar productos' });
  }
});

// ── GET /productos/nuevo — mostrar formulario para crear producto
router.get('/nuevo', verificarSesion, (req, res) => {
  res.render('productos/form', {
    producto: null,
    error: null,
    usuario: req.session.usuarioNombre
  });
});

// ── POST /productos/nuevo — guardar nuevo producto
router.post('/nuevo', verificarSesion, async (req, res) => {
  try {
    const { nombre, descripcion, precio, categoria, disponible } = req.body;

    await Producto.create({
      nombre,
      descripcion,
      precio: Number(precio),
      categoria,
      disponible: disponible === 'on'
    });

    res.redirect('/productos?msg=Producto creado correctamente');

  } catch (error) {
    console.error(error);
    res.render('productos/form', {
      producto: null,
      error: 'Error al crear el producto: ' + error.message,
      usuario: req.session.usuarioNombre
    });
  }
});

// ── GET /productos/:id — ver detalle de un producto
router.get('/:id', verificarSesion, async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto) return res.redirect('/productos');
    res.render('productos/detalle', {
      producto,
      usuario: req.session.usuarioNombre
    });
  } catch (error) {
    res.redirect('/productos');
  }
});

// ── GET /productos/:id/editar — mostrar formulario de edición
router.get('/:id/editar', verificarSesion, async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto) return res.redirect('/productos');
    res.render('productos/form', {
      producto,
      error: null,
      usuario: req.session.usuarioNombre
    });
  } catch (error) {
    res.redirect('/productos');
  }
});

// ── POST /productos/:id/editar — guardar cambios del producto
router.post('/:id/editar', verificarSesion, async (req, res) => {
  try {
    const { nombre, descripcion, precio, categoria, disponible } = req.body;

    await Producto.findByIdAndUpdate(req.params.id, {
      nombre,
      descripcion,
      precio: Number(precio),
      categoria,
      disponible: disponible === 'on'
    }, { runValidators: true });

    res.redirect('/productos?msg=Producto actualizado correctamente');

  } catch (error) {
    const producto = await Producto.findById(req.params.id);
    res.render('productos/form', {
      producto,
      error: 'Error al actualizar: ' + error.message,
      usuario: req.session.usuarioNombre
    });
  }
});

// ── POST /productos/:id/eliminar — eliminar producto
router.post('/:id/eliminar', verificarSesion, async (req, res) => {
  try {
    await Producto.findByIdAndDelete(req.params.id);
    res.redirect('/productos?msg=Producto eliminado correctamente');
  } catch (error) {
    res.redirect('/productos');
  }
});

module.exports = router;