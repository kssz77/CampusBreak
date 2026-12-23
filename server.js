const express = require('express');
const app = express();
const PORT = 3000;
const lugares = [];

app.use(express.json());
app.use(express.static('public'));

let productos = [
    { 
        id: 1,
        nombre: 'Empanada de Queso', 
        categoria: 'FESTIN SALADO',
        precio: 1.00,
        descripcion: 'Deliciosa empanada crujiente y dorada rellena de queso derretido.',
        imagen: './imagenes/Empanada-queso.webp'
},
    { 
        id: 2, 
        nombre: 'Bolón de Queso',
        categoria: 'FESTIN SALADO', 
        precio: 2.50, 
        descripcion: 'Delicioso bolón relleno de queso.',
<<<<<<< HEAD
        imagen: './imagenes/bolon-4-queso.webp' 
=======
        imagen: './imagenes/bolon-4-quesos.webp' 
>>>>>>> 1f2e9a603b382c207f0f104a36a78671508ee752
    },
   { 
        id: 3, 
        nombre: 'Sandwich de Pollo', 
        categoria: 'FESTIN SALADO', 
        precio: 2.50, 
        descripcion: 'Delicioso sandwich relleno de pollo asado y vegetales.',
        imagen: './imagenes/Sándwich-pollo.webp'
    },
    {
        id: 4,
        nombre: 'Colada Morada',
        categoria: 'BEBIDAS y CAFÉS',
        precio: 2.50,
        descripcion: 'Bebida refrescante ideal para los días calurosos, hecha con ingredientes naturales.',
        imagen: './imagenes/colada-morada.webp'
    },
    {
        id: 5,
        nombre: 'Café Americano',
        categoria: 'BEBIDAS y CAFÉS',
        precio: 1.50,
        descripcion: 'Delicioso café american, perfecto para empezar el día con energía.',
        imagen: './imagenes/cafe-americano.webp'
    },
    {
        id: 6,
        nombre: 'Capuchino Clásico',
        categoria: 'BEBIDAS y CAFÉS',
        precio: 2.50,
        descripcion: 'Delicioso capuchino hecho con café de alta calidad y leche espumosa.',
<<<<<<< HEAD
        imagen: './imagenes/capuchino-classico.webp'
=======
        imagen: './imagenes/capuchino-clasico.webp'
>>>>>>> 1f2e9a603b382c207f0f104a36a78671508ee752
    },
    {
        id: 7,
        nombre: 'Fresas con Crema',
        categoria: 'POSTRES',
        precio: 1.50,
        descripcion: 'Deliciosa bebida hecha con fresas frescas y crema, perfecta para una merienda saludable.',
        imagen: './imagenes/fresas-crema.webp'
    },
    {
        id: 8,
        nombre: 'Porción de Cake de Chocolate',
        categoria: 'POSTRES',
        precio: 2.00,
        descripcion: 'Deliciosa porción de cake de chocolate, perfecta para satisfacer el antojo.',
        imagen: './imagenes/Porcion-cake-chocolate.webp'
    }

];

let siguienteId = 9;
app.get('/api/productos', (req, res) => {
    res.status(200).json(productos);
});

app.get('/api/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (!producto) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    } else {
        res.status(200).json(producto);
    }
});

app.post('/api/productos', (req, res) => {
    const { nombre, categoria, precio, descripcion, imagen } = req.body;
    if (!nombre || !categoria || precio === undefined || isNaN(precio) || Number(precio) <= 0 ) {
        return res.status(400).json({ message: 'Datos inválidos: nombre, categoria y precio mayor a 0 son obligatorios' 
});
}
const nuevoProducto = {
    id: siguienteId++,
    nombre: nombre.trim(),
    categoria: categoria.trim(),
    precio: Number(precio),
    descripcion: descripcion.trim(),
    imagen: imagen ? imagen.trim() : ' '
};
productos.push(nuevoProducto);
res.status(201).json(nuevoProducto);
});

app.put('/api/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id === id);  
    if (!producto) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }
    const { nombre, categoria, precio, descripcion, imagen } = req.body;
    if (!nombre || !categoria || precio === undefined || isNaN(precio) || Number(precio) <= 0 ) {
        return res.status(400).json({ message: 'Datos inválidos: nombre, categoria y precio mayor a 0 son obligatorios' });
    }
    producto.nombre = nombre.trim();
    producto.categoria = categoria.trim();
    producto.precio = Number(precio);
    if (descripcion !== undefined)producto.descripcion = descripcion.trim(); 
    if (imagen !== undefined) producto.imagen = imagen.trim();

    res.status(200).json(producto);
});

app.delete('/api/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);
    if (index === -1) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }
    productos.splice(index, 1);
    res.status(200).json({ message: 'Producto eliminado correctamente' });
});

app.listen(PORT, () => {
        console.log(`Servidor en http://localhost:${PORT}`);
});
