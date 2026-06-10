const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');

// ── GET /login — mostrar la página de login
router.get('/login', (req, res) => {
  if (req.session.usuarioId) return res.redirect('/productos');
  res.render('login', { error: null });
});

// ── POST /login — procesar el formulario de login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar el usuario en la base de datos
    const usuario = await Usuario.findOne({ email: email.toLowerCase() });

    if (!usuario) {
      return res.render('login', { error: 'Correo o contraseña incorrectos' });
    }

    // Comparar la contraseña con la que está en la base de datos
    const passwordCorrecta = await bcrypt.compare(password, usuario.password);

    if (!passwordCorrecta) {
      return res.render('login', { error: 'Correo o contraseña incorrectos' });
    }

    // Guardar en la sesión que el usuario ya inició sesión
    req.session.usuarioId = usuario._id;
    req.session.usuarioNombre = usuario.nombre;

    res.redirect('/productos');

  } catch (error) {
    console.error(error);
    res.render('login', { error: 'Hubo un error, intenta de nuevo' });
  }
});

// ── GET /registro — mostrar la página de registro
router.get('/registro', (req, res) => {
  if (req.session.usuarioId) return res.redirect('/productos');
  res.render('registro', { error: null });
});

// ── POST /registro — procesar el formulario de registro
router.post('/registro', async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    // Verificar si el email ya existe
    const usuarioExistente = await Usuario.findOne({ email: email.toLowerCase() });
    if (usuarioExistente) {
      return res.render('registro', { error: 'Ese correo ya está registrado' });
    }

    // Cifrar la contraseña (NUNCA guardar contraseñas sin cifrar)
    const passwordCifrada = await bcrypt.hash(password, 10);

    // Crear el nuevo usuario
    await Usuario.create({
      nombre,
      email: email.toLowerCase(),
      password: passwordCifrada
    });

    res.redirect('/login');

  } catch (error) {
    console.error(error);
    res.render('registro', { error: 'Hubo un error, intenta de nuevo' });
  }
});

// ── GET /logout — cerrar sesión
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;