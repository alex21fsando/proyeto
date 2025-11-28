// =========================
//  desarollo.js
//  Carrito + Envío WhatsApp
// =========================

let carrito = [];
const listaProductos = document.querySelector('#lista-1');
const carritoDOM = document.querySelector('#carrito tbody');
const vaciarCarritoBtn = document.querySelector('#vaciar-carrito');
const pagarCarritoBtn = document.querySelector('#pagar-carrito');
const carritoIcono = document.querySelector('#img-carrito');
const carritoContenedor = document.querySelector('#carrito');

// Mostrar/Ocultar carrito
carritoIcono.addEventListener('click', () => {
    carritoContenedor.classList.toggle('active');
});

// Eventos principales
cargarEventListeners();
function cargarEventListeners() {

    listaProductos.addEventListener('click', agregarProducto);

    carritoDOM.addEventListener('click', eliminarProducto);

    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);

    pagarCarritoBtn.addEventListener('click', enviarComprobanteWhatsApp);
}

// Agregar producto
function agregarProducto(e) {
    e.preventDefault();

    if (e.target.classList.contains('agregar-carrito')) {
        const productCard = e.target.parentElement.parentElement;
        leerDatosProducto(productCard);
    }
}

// Leer datos del producto
function leerDatosProducto(producto) {

    const infoProducto = {
        imagen: producto.querySelector('img').src,
        nombre: producto.querySelector('h3').textContent,
        precio: producto.querySelector('.precio').textContent,
        id: producto.querySelector('a').getAttribute('data-id'),
        cantidad: 1
    };

    const existe = carrito.some(prod => prod.id === infoProducto.id);

    if (existe) {
        carrito = carrito.map(prod => {
            if (prod.id === infoProducto.id) {
                prod.cantidad++;
            }
            return prod;
        });

    } else {
        carrito.push(infoProducto);
    }

    carritoHTML();
}

// Dibujar el carrito
function carritoHTML() {

    limpiarCarrito();

    carrito.forEach(prod => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><img src="${prod.imagen}" width="60"></td>
            <td>${prod.nombre}</td>
            <td>${prod.precio}</td>
            <td>${prod.cantidad}</td>
            <td>
                <a href="#" class="borrar-producto" data-id="${prod.id}">X</a>
            </td>
        `;
        carritoDOM.appendChild(row);
    });
}

// Eliminar producto
function eliminarProducto(e) {
    if (e.target.classList.contains('borrar-producto')) {
        const productoID = e.target.getAttribute('data-id');

        carrito = carrito.filter(prod => prod.id !== productoID);

        carritoHTML();
    }
}

// Vaciar carrito
function vaciarCarrito() {
    carrito = [];
    limpiarCarrito();
}

// Limpiar HTML
function limpiarCarrito() {
    carritoDOM.innerHTML = '';
}

// =====================================
// ENVIAR COMPROBANTE AL WHATSAPP
// =====================================
function enviarComprobanteWhatsApp(e) {
    e.preventDefault();

    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }

    let numeroDestino = "59164916803";  // ← TU NÚMERO AQUÍ

    let mensaje = "🧾 *COMPROBANTE DE COMPRA - TechCore Store* %0A%0A";

    carrito.forEach(prod => {
        mensaje += `📦 *${prod.nombre}*%0A`;
        mensaje += `Cantidad: ${prod.cantidad}%0A`;
        mensaje += `Precio: ${prod.precio}%0A%0A`;
    });

    mensaje += "Gracias por su compra 🙌";

    let url = `https://wa.me/${numeroDestino}?text=${mensaje}`;

    window.open(url, "_blank");
}
// =====================================
// ENVIAR RECLAMO
// =====================================

document.getElementById('formReclamo').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que el formulario recargue la página

    const nombre = this.name.value;
    const email = this.email.value;
    const mensaje = this.message.value;

    // Tu número de WhatsApp en formato internacional, por ejemplo: 591XXXXXXXX
    const numeroWhatsapp = '59164926803';

    // Crear el mensaje
    const texto = `Hola, tengo un reclamo:\nNombre: ${nombre}\nEmail: ${email}\nMensaje: ${mensaje}`;

    // Abrir WhatsApp con el mensaje
    const url = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(texto)}`;

    // Abrir en una nueva pestaña
    window.open(url, '_blank');
});