// Array para guardar los productos del carrito
let carrito = [];

// Elementos del DOM
const contenedorCarrito = document.getElementById('lista-carrito');
const contadorCarrito = document.getElementById('contador-carrito');
const precioTotal = document.getElementById('precio-total');
const modalCarrito = document.getElementById('ventana-carrito');
const btnAbrirCarrito = document.getElementById('abrir-carrito');
const btnCerrarCarrito = document.getElementById('cerrar-carrito');
const btnVaciar = document.getElementById('btn-vaciar');

document.addEventListener('DOMContentLoaded', () => {
    // Escuchar los clicks en los botones de "Agregar"
    const botonesAgregar = document.querySelectorAll('.btn-agregar');
    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', agregarAlCarrito);
    });

    // Eventos para abrir y cerrar la ventana del carrito
    btnAbrirCarrito.addEventListener('click', (e) => {
        e.preventDefault();
        modalCarrito.classList.remove('oculto');
    });

    btnCerrarCarrito.addEventListener('click', () => {
        modalCarrito.classList.add('oculto');
    });

    // Vaciar carrito
    btnVaciar.addEventListener('click', () => {
        carrito = [];
        actualizarCarrito();
    });

    // Delegación de eventos para eliminar productos dinámicos
    contenedorCarrito.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-eliminar')) {
            const productoId = e.target.getAttribute('data-id');
            eliminarProducto(productoId);
        }
    });
});

// Función para agregar productos
function agregarAlCarrito(e) {
    const boton = e.target;
    const producto = {
        id: boton.getAttribute('data-id'),
        nombre: boton.getAttribute('data-nombre'),
        precio: parseFloat(boton.getAttribute('data-precio')),
        cantidad: 1
    };

    // Revisar si el producto ya existe en el carrito
    const existe = carrito.some(prod => prod.id === producto.id);
    
    if (existe) {
        // Si ya existe, actualizamos la cantidad
        carrito = carrito.map(prod => {
            if (prod.id === producto.id) {
                prod.cantidad++;
                return prod;
            } else {
                return prod;
            }
        });
    } else {
        // Si no existe, lo agregamos al arreglo
        carrito.push(producto);
    }

    actualizarCarrito();
}

// Función para mostrar el carrito en pantalla
function actualizarCarrito() {
    // Limpiar HTML anterior
    contenedorCarrito.innerHTML = '';

    if (carrito.length === 0) {
        contenedorCarrito.innerHTML = '<p>El carrito está vacío.</p>';
        precioTotal.textContent = '0';
        contadorCarrito.textContent = '0';
        return;
    }

    let total = 0;
    let totalArticulos = 0;

    // Generar el HTML de los productos
    carrito.forEach(producto => {
        const div = document.createElement('div');
        div.classList.add('item-carrito');
        // Estilos básicos en línea para que se vea bien al instante
        div.style.display = 'flex';
        div.style.justifyContent = 'space-between';
        div.style.marginBottom = '10px';
        div.style.borderBottom = '1px solid #ccc';
        div.style.paddingBottom = '5px';
        
        div.innerHTML = `
            <div>
                <p style="margin:0;"><strong>${producto.nombre}</strong></p>
                <p style="margin:0;">$${producto.precio} x ${producto.cantidad}</p>
            </div>
            <button class="btn-eliminar" data-id="${producto.id}" style="height: 30px; background: red; color: white; border: none; border-radius: 5px; cursor: pointer;">X</button>
        `;
        contenedorCarrito.appendChild(div);

        // Calcular totales
        total += (producto.precio * producto.cantidad);
        totalArticulos += producto.cantidad;
    });

    // Actualizar valores en el HTML
    precioTotal.textContent = total.toLocaleString('es-MX');
    contadorCarrito.textContent = totalArticulos;
}

// Función para eliminar un solo producto
function eliminarProducto(id) {
    carrito = carrito.filter(producto => producto.id !== id);
    actualizarCarrito();
}