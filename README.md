# 🍔 Hey Buns! — Proyecto Final MongoDB

**Nombre:** [TU NOMBRE COMPLETO]
**Materia:** Base de Datos Avanzado
**Tema:** Restaurante de hamburguesas

## Descripción
Hey Buns! es una aplicación web para gestionar el menú y las órdenes de un restaurante de hamburguesas. Permite administrar productos (hamburguesas, bebidas y complementos) y registrar las órdenes de los clientes.

## Las 2 entidades y su relación

**Producto** ← campos: nombre, descripción, precio, categoría, disponible
**Orden** ← campos: cliente, productos[], total, estado, notas

**Relación:** Referencia (ObjectId) — Una Orden contiene referencias a varios Productos.
**¿Por qué referencia?** Porque si el precio de un producto cambia, solo se actualiza en un lugar. Con embebido habría que actualizar cada orden manualmente.

## Versión de MongoDB
MongoDB 7.0.x (verificado en Atlas)

## Stack
- Node.js + Express
- MongoDB Atlas (MongoDB 7)
- Mongoose (ODM)
- EJS (vistas)
- bcryptjs (contraseñas)
- express-session

## Cómo correr el seed
```bash
npm install
node seed.js
```

## Usuario demo
- Email: demo@demo.com
- Contraseña: Demo1234

## URL desplegada
[Pega aquí tu URL de Render cuando la tengas]