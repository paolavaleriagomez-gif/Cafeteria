
// Lista de productos

let productos = [

    {nombre: "Chilaquiles", precio: 45, categoria: "Comida", emoji: "🍳"},
    {nombre: "Molletes", precio: 30, categoria: "Comida", emoji: "🥖"},
    {nombre: "Tacos dorados", precio: 40, categoria: "Comida", emoji: "🌮"},
    {nombre: "Torta", precio: 30, categoria: "Comida", emoji: "🥪"},
    {nombre: "Cuernitos de jamón", precio: 30, categoria: "Comida", emoji: "🥐"},

    {nombre: "Vasito de fruta", precio: 20, categoria: "Postres", emoji: "🍉"},
    {nombre: "Muffin Costco", precio: null, categoria: "Postres", emoji: "🧁"},
    {nombre: "Kinder Delice", precio: 30, categoria: "Postres", emoji: "🍫"},
    {nombre: "Gelatina", precio: 20, categoria: "Postres", emoji: "🍮"},
    {nombre: "Panqué de queso", precio: 20, categoria: "Postres", emoji: "🍰"},

    {nombre: "Papas a granel", precio: 30, categoria: "Botanas", emoji: "🥔"},
    {nombre: "Maruchan", precio: 25, categoria: "Botanas", emoji: "🍜"},

    {nombre: "Leche Santa Clara", precio: 20, categoria: "Bebidas", emoji: "🥛"},
    {nombre: "Agua chica 500 ml", precio: 15, categoria: "Bebidas", emoji: "💧"},
    {nombre: "Agua grande natural", precio: 25, categoria: "Bebidas", emoji: "💧"},
    {nombre: "Agua grande de sabor", precio: 25, categoria: "Bebidas", emoji: "🧃"}

];

// Carrito

let carrito = [];

// Mostrar productos

function mostrarProductos(lista) {

    let contenido = "";

    lista.forEach(function(producto) {

        let indice = productos.indexOf(producto);

        contenido += `
            <div class="producto">

                <div class="emoji">${producto.emoji}</div>

                <h3>${producto.nombre}</h3>

                <p class="precio">
                    ${producto.precio === null
                        ? "Precio por confirmar"
                        : "$" + producto.precio + " MXN"}
                </p>

                <button
                    onclick="agregar(${indice})"
                    ${producto.precio === null ? "disabled" : ""}>
                    Agregar
                </button>

            </div>
        `;

    });

    document.getElementById("listaProductos").innerHTML = contenido;

}

// Filtrar categorías

function filtrar(categoria, boton) {

    let botones = document.querySelectorAll(".categorias button");

    botones.forEach(function(b) {
        b.style.backgroundColor = "#dcebdc";
        b.style.color = "#245c3b";
    });

    boton.style.backgroundColor = "#245c3b";
    boton.style.color = "white";

    if (categoria === "Todos") {
        mostrarProductos(productos);
    } else {

        let resultado = productos.filter(function(p) {
            return p.categoria === categoria;
        });

        mostrarProductos(resultado);

    }

}

// Agregar productos

function agregar(indice) {

    let producto = productos[indice];

    let encontrado = carrito.find(function(p) {
        return p.nombre === producto.nombre;
    });

    if (encontrado) {
        encontrado.cantidad++;
    } else {

        carrito.push({
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });

    }

    mostrarCarrito();

}

// Mostrar carrito

function mostrarCarrito() {

    let contenido = "";
    let total = 0;

    if (carrito.length === 0) {

        contenido = "Tu carrito está vacío.";

    } else {

        carrito.forEach(function(p, indice) {

            let subtotal = p.precio * p.cantidad;

            total += subtotal;

            contenido += `
                <div class="carrito-item">

                    <div>
                        <strong>${p.nombre}</strong>
                        <p>$${p.precio} x ${p.cantidad}</p>
                    </div>

                    <div>
                        <button onclick="cambiarCantidad(${indice}, 1)">+</button>

                        <button onclick="cambiarCantidad(${indice}, -1)">-</button>

                        <button onclick="eliminar(${indice})">Eliminar</button>
                    </div>

                    <strong>$${subtotal.toFixed(2)}</strong>

                </div>
            `;

        });

    }

    document.getElementById("carrito").innerHTML = contenido;

    document.getElementById("total").innerText = total.toFixed(2);

}

// Cambiar cantidad

function cambiarCantidad(indice, cambio) {

    carrito[indice].cantidad += cambio;

    if (carrito[indice].cantidad <= 0) {
        carrito.splice(indice, 1);
    }

    mostrarCarrito();

}

// Eliminar producto

function eliminar(indice) {

    carrito.splice(indice, 1);

    mostrarCarrito();

}

// Vaciar carrito

function vaciarCarrito() {

    carrito = [];

    mostrarCarrito();

}

// Confirmar pedido

document.getElementById("formulario").addEventListener("submit", function(event) {

    event.preventDefault();

    if (carrito.length === 0) {
        alert("Primero agrega productos a tu carrito.");
        return;
    }

    let nombre = document.getElementById("nombre").value.trim();
    let grupo = document.getElementById("grupo").value.trim();
    let turno = document.getElementById("turno").value;
    let horario = document.getElementById("horario").value;

    let total = 0;
    let detalle = "";

    carrito.forEach(function(p) {

        total += p.precio * p.cantidad;

        detalle += `
            <p>${p.nombre} x ${p.cantidad}</p>
        `;

    });

    let folio = "VB-" + Date.now().toString().slice(-6);

    let resultado = document.getElementById("resultado");

    resultado.style.display = "block";

    resultado.innerHTML = `

        <h2>¡Pedido confirmado!</h2>

        <h3>Folio: ${folio}</h3>

        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Grupo:</strong> ${grupo}</p>
        <p><strong>Turno:</strong> ${turno}</p>
        <p><strong>Recogida:</strong> ${horario}</p>

        <hr>

        <h3>Tu pedido:</h3>

        ${detalle}

        <h3>Total: $${total.toFixed(2)} MXN</h3>

        <p>¡Gracias por comprar en VerdeBite!</p>

    `;

    carrito = [];

    mostrarCarrito();

    document.getElementById("formulario").reset();

    resultado.scrollIntoView({behavior: "smooth"});

});

// Iniciar página

mostrarProductos(productos);

mostrarCarrito();
