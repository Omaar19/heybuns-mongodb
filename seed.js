require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Usuario = require('./models/Usuario');
const Producto = require('./models/Producto');
const Orden = require('./models/Orden');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Limpiar datos anteriores
    await Usuario.deleteMany({});
    await Producto.deleteMany({});
    await Orden.deleteMany({});
    console.log('🗑️  Datos anteriores eliminados');

    // Crear usuario demo
    const passwordCifrada = await bcrypt.hash('Demo1234', 10);
    await Usuario.create({
      nombre: 'Usuario Demo',
      email: 'demo@demo.com',
      password: passwordCifrada
    });
    console.log('👤 Usuario demo creado: demo@demo.com / Demo1234');

    // Crear productos
    const productos = await Producto.insertMany([
      {
        nombre: 'Classic Buns',
        descripcion: 'Hamburguesa clásica con doble carne, queso cheddar, lechuga y jitomate',
        precio: 120,
        categoria: 'hamburguesa',
        disponible: true
      },
      {
        nombre: 'Spicy Buns',
        descripcion: 'Hamburguesa picante con jalapeños, habanero mayo y cebolla morada',
        precio: 135,
        categoria: 'hamburguesa',
        disponible: true
      },
      {
        nombre: 'BBQ Buns',
        descripcion: 'Hamburguesa BBQ con tocino, cebolla caramelizada y salsa ahumada',
        precio: 145,
        categoria: 'hamburguesa',
        disponible: true
      },
      {
        nombre: 'Papas Hey',
        descripcion: 'Papas fritas con sal de mar y aderezo especial de la casa',
        precio: 55,
        categoria: 'complemento',
        disponible: true
      },
      {
        nombre: 'Refresco',
        descripcion: 'Refresco de tu elección (355 ml)',
        precio: 30,
        categoria: 'bebida',
        disponible: true
      },
      {
        nombre: 'Malteada Oreo',
        descripcion: 'Malteada de vainilla con galletas Oreo trituradas',
        precio: 75,
        categoria: 'bebida',
        disponible: true
      }
    ]);
    console.log(`🍔 ${productos.length} productos creados`);

    // Crear órdenes de ejemplo
    await Orden.insertMany([
      {
        cliente: 'Ana López',
        productos: [productos[0]._id, productos[3]._id, productos[4]._id],
        total: productos[0].precio + productos[3].precio + productos[4].precio,
        estado: 'listo',
        notas: 'Sin cebolla'
      },
      {
        cliente: 'Carlos Martínez',
        productos: [productos[1]._id, productos[5]._id],
        total: productos[1].precio + productos[5].precio,
        estado: 'en preparación',
        notas: ''
      },
      {
        cliente: 'María García',
        productos: [productos[2]._id, productos[3]._id],
        total: productos[2].precio + productos[3].precio,
        estado: 'pendiente',
        notas: 'Extra salsa BBQ'
      }
    ]);
    console.log('📋 3 órdenes de ejemplo creadas');

    console.log('\n✅ ¡Seed completado exitosamente!');
    console.log('   Usuario demo: demo@demo.com / Demo1234');

  } catch (error) {
    console.error('❌ Error en seed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
  }
}

seed();