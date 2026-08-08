const productosIniciales = [
    { nombre: "Arroz Progreso - libra", precio: 16 },
    { nombre: "Arroz Selecto - media libra", precio: 7 },
    { nombre: "Aceite - libra", precio: 24 },
    { nombre: "Cartón de huevos", precio: 115 },
    { nombre: "Huevo - unidad", precio: 5 },
    { nombre: "Cloro - bolsita", precio: 7 },
    { nombre: "Suavitel - bolsa pequeña", precio: 7 },
    { nombre: "Xedex - libra", precio: 16 },
    { nombre: "Papel Bingo - rollo", precio: 15 },
    { nombre: "Papel Bingo - paquete", precio: 60 },
    { nombre: "Papel Encanto - rollo", precio: 15 },
    { nombre: "Papel Encanto - paquete", precio: 60 },
    { nombre: "Papel Scott - rollo", precio: 20 },
    { nombre: "Papel Scott - paquete", precio: 80 },
    { nombre: "Chorizo Parrillero Picante - unidad", precio: 14 },
    { nombre: "Chorizo Parrillero Picante - paquete", precio: 90 },
    { nombre: "Hot Dog de Pollo - unidad", precio: 11 },
    { nombre: "Mortadela - unidad", precio: 15 },
    { nombre: "Chuleta de cerdo - libra", precio: 47 },
    { nombre: "Costillita de cerdo - libra", precio: 47 },
    { nombre: "Menudos y patas de pollo - libra", precio: 23 },
    { nombre: "Hot Dog Delicia - unidad", precio: 3 },
    { nombre: "Longaniza Delicia - unidad", precio: 6 },
    { nombre: "Carne molida de res Delicia - libra", precio: 30 },
    { nombre: "Chorizo de cerdo Mi Casita - unidad", precio: 20 }
];

let productos = JSON.parse(
    localStorage.getItem("productosAbdiel")
);

if (!Array.isArray(productos) || productos.length === 0) {

    productos = productosIniciales;

    localStorage.setItem(
        "productosAbdiel",
        JSON.stringify(productos)
    );
}

const lista = document.getElementById(
    "listaProductosAdmin"
);

const formulario = document.getElementById(
    "formularioProducto"
);

const nombre = document.getElementById(
    "nombreProducto"
);

const precio = document.getElementById(
    "precioProducto"
);

let productoEditando = null;


// MOSTRAR PRODUCTOS

function mostrarProductos() {

    lista.innerHTML = "";

    productos.forEach(function(producto, indice) {

        const tarjeta = document.createElement("div");

        tarjeta.className = "producto-admin";

        tarjeta.innerHTML = `
            <div>
                <h3>${producto.nombre}</h3>
                <strong>
                    L${Number(producto.precio).toFixed(2)}
                </strong>
            </div>

            <div class="acciones-producto">

                <button
                    class="boton-secundario"
                    onclick="editarProducto(${indice})"
                >
                    ✏️ Editar
                </button>

                <button
                    class="boton-eliminar"
                    onclick="eliminarProducto(${indice})"
                >
                    🗑️
                </button>

            </div>
        `;

        lista.appendChild(tarjeta);
    });
}


// GUARDAR EN EL NAVEGADOR

function guardarProductos() {

    localStorage.setItem(
        "productosAbdiel",
        JSON.stringify(productos)
    );
}


// AGREGAR PRODUCTO

document
    .getElementById("nuevoProducto")
    .addEventListener("click", function() {

        productoEditando = null;

        document.getElementById(
            "tituloFormulario"
        ).textContent = "Nuevo producto";

        nombre.value = "";
        precio.value = "";

        formulario.classList.remove("oculto");
    });


// CANCELAR

document
    .getElementById("cancelarProducto")
    .addEventListener("click", function() {

        formulario.classList.add("oculto");

    });


// GUARDAR PRODUCTO

document
    .getElementById("guardarProducto")
    .addEventListener("click", function() {

        const nombreNuevo = nombre.value.trim();
        const precioNuevo = Number(precio.value);

        if (nombreNuevo === "" || precioNuevo <= 0) {

            alert(
                "Escribe un nombre y un precio válido."
            );

            return;
        }

        if (productoEditando === null) {

            productos.push({
                nombre: nombreNuevo,
                precio: precioNuevo
            });

        } else {

            productos[productoEditando] = {
                nombre: nombreNuevo,
                precio: precioNuevo
            };
        }

        guardarProductos();

        mostrarProductos();

        formulario.classList.add("oculto");
    });


// EDITAR PRODUCTO

function editarProducto(indice) {

    productoEditando = indice;

    document.getElementById(
        "tituloFormulario"
    ).textContent = "Editar producto";

    nombre.value = productos[indice].nombre;

    precio.value = productos[indice].precio;

    formulario.classList.remove("oculto");
}


// ELIMINAR PRODUCTO

function eliminarProducto(indice) {

    const confirmar = confirm(
        "¿Quieres eliminar este producto?"
    );

    if (!confirmar) {
        return;
    }

    productos.splice(indice, 1);

    guardarProductos();

    mostrarProductos();
}


// VOLVER AL PANEL

document
    .getElementById("volverPanel")
    .addEventListener("click", function() {

        window.location.href = "panel.html";

    });


// MOSTRAR AL ABRIR LA PÁGINA

mostrarProductos();