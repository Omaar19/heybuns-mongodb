require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');
const app = express();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Conectado a MongoDB Atlas'))
  .catch(err => console.error('Error:', err));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'heybuns_super_secreto_2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 86400000 }
}));
const authRoutes = require('./routes/auth');
const productosRoutes = require('./routes/productos');
const ordenesRoutes = require('./routes/ordenes');
app.use('/', authRoutes);
app.use('/productos', productosRoutes);
app.use('/ordenes', ordenesRoutes);
app.get('/', (req, res) => { res.redirect('/login'); });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Servidor en http://localhost:' + PORT);
});