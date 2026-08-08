// ==========================================
// PULPERÍA ABDIEL - TIENDA
// ==========================================


// ==========================================
// PRODUCTOS
// ==========================================

let productos = JSON.parse(
    localStorage.getItem("productosAbdiel")
);

if (!Array.isArray(productos)) {

    productos = [];

}


// ==========================================
// CARRITO
// ==========================================

let carrito = [];

const contenedorProductos =
    document.getElementById("productos");


// ==========================================
// MOSTRAR PRODUCTOS
// ==========================================

function mostrarProductos() {

    contenedorProductos.innerHTML = "";

    productos.forEach(function(producto, indice) {

        const tarjeta =
            document.createElement("div");

        tarjeta.className = "producto";

        tarjeta.innerHTML = `

            <h3>
                ${producto.nombre}
            </h3>

            <p class="precio">
                L${Number(producto.precio).toFixed(2)}
            </p>

            <button class="boton-principal">
                🛒 Agregar
            </button>

        `;


        tarjeta
            .querySelector("button")
            .addEventListener(
                "click",
                function() {

                    agregarAlCarrito(indice);

                }
            );


        contenedorProductos.appendChild(
            tarjeta
        );

    });

}


mostrarProductos();


// ==========================================
// AGREGAR AL CARRITO
// ==========================================

function agregarAlCarrito(indice) {

    const existente =
        carrito.find(function(producto) {

            return producto.indice === indice;

        });


    if (existente) {

        existente.cantidad++;

    } else {

        carrito.push({

            indice: indice,

            nombre:
                productos[indice].nombre,

            precio:
                Number(
                    productos[indice].precio
                ),

            cantidad: 1

        });

    }


    actualizarCarrito();

}


// ==========================================
// ACTUALIZAR CARRITO
// ==========================================

function actualizarCarrito() {

    const lista =
        document.getElementById(
            "listaCarrito"
        );

    const totalElemento =
        document.getElementById(
            "total"
        );


    lista.innerHTML = "";

    let total = 0;


    carrito.forEach(
        function(producto, indice) {

            const subtotal =
                producto.precio *
                producto.cantidad;


            total += subtotal;


            const item =
                document.createElement("div");


            item.className =
                "item-carrito";


            item.innerHTML = `

                <strong>
                    ${producto.nombre}
                </strong>

                <p>
                    L${producto.precio.toFixed(2)}
                    × ${producto.cantidad}
                </p>

                <div>

                    <button class="menos">
                        −
                    </button>

                    <span>
                        ${producto.cantidad}
                    </span>

                    <button class="mas">
                        +
                    </button>

                    <button class="eliminar">
                        🗑️
                    </button>

                </div>

                <p>
                    Subtotal:
                    L${subtotal.toFixed(2)}
                </p>

            `;


            item
                .querySelector(".menos")
                .addEventListener(
                    "click",
                    function() {

                        producto.cantidad--;

                        if (
                            producto.cantidad <= 0
                        ) {

                            carrito.splice(
                                indice,
                                1
                            );

                        }

                        actualizarCarrito();

                    }
                );


            item
                .querySelector(".mas")
                .addEventListener(
                    "click",
                    function() {

                        producto.cantidad++;

                        actualizarCarrito();

                    }
                );


            item
                .querySelector(".eliminar")
                .addEventListener(
                    "click",
                    function() {

                        carrito.splice(
                            indice,
                            1
                        );

                        actualizarCarrito();

                    }
                );


            lista.appendChild(item);

        }
    );


    if (carrito.length === 0) {

        lista.innerHTML =
            "<p>El carrito está vacío.</p>";

    }


    totalElemento.textContent =
        `L${total.toFixed(2)}`;

}


// ==========================================
// ABRIR CARRITO
// ==========================================

document
    .getElementById("carritoBtn")
    .addEventListener(
        "click",
        function() {

            document
                .getElementById("carrito")
                .classList
                .remove("oculto");

        }
    );


// ==========================================
// CERRAR CARRITO
// ==========================================

document
    .getElementById("cerrarCarrito")
    .addEventListener(
        "click",
        function() {

            document
                .getElementById("carrito")
                .classList
                .add("oculto");

        }
    );


// ==========================================
// PREPARAR PEDIDO
// ==========================================

document
    .getElementById("pedidoBtn")
    .addEventListener(
        "click",
        function() {

            if (carrito.length === 0) {

                alert(
                    "Primero agrega productos al carrito."
                );

                return;

            }


            document
                .getElementById("datosCliente")
                .classList
                .remove("oculto");

        }
    );


// ==========================================
// CONFIRMAR PEDIDO
// ==========================================

document
    .getElementById("confirmarPedido")
    .addEventListener(
        "click",
        function() {

            const nombre =
                document
                    .getElementById(
                        "nombreCliente"
                    )
                    .value
                    .trim();


            if (nombre === "") {

                alert(
                    "Escribe tu nombre para continuar."
                );

                return;

            }


            let total = 0;


            // ------------------------------
            // CALCULAR TOTAL
            // ------------------------------

            carrito.forEach(
                function(producto) {

                    total +=
                        producto.precio *
                        producto.cantidad;

                }
            );


            // ------------------------------
            // CREAR PEDIDO
            // ------------------------------

            const pedidos =
                JSON.parse(
                    localStorage.getItem(
                        "pedidosAbdiel"
                    )
                ) || [];


            const nuevoPedido = {

                id: Date.now(),

                cliente: nombre,

                productos:
                    carrito.map(
                        function(producto) {

                            return {

                                nombre:
                                    producto.nombre,

                                precio:
                                    producto.precio,

                                cantidad:
                                    producto.cantidad,

                                subtotal:
                                    producto.precio *
                                    producto.cantidad

                            };

                        }
                    ),

                total: total,

                estado: "Pendiente",

                fecha:
                    new Date()
                        .toLocaleString()

            };


            pedidos.push(
                nuevoPedido
            );


            // ------------------------------
            // GUARDAR PEDIDO
            // ------------------------------

            localStorage.setItem(
                "pedidosAbdiel",
                JSON.stringify(pedidos)
            );


            // ------------------------------
            // MOSTRAR FACTURA
            // ------------------------------

            const facturaProductos =
                document.getElementById(
                    "facturaProductos"
                );


            const facturaCliente =
                document.getElementById(
                    "facturaCliente"
                );


            const facturaTotal =
                document.getElementById(
                    "facturaTotal"
                );


            facturaCliente.textContent =
                "Cliente: " + nombre;


            facturaProductos.innerHTML =
                "";


            carrito.forEach(
                function(producto) {

                    const subtotal =
                        producto.precio *
                        producto.cantidad;


                    facturaProductos.innerHTML += `

                        <div
                            class="factura-producto"
                        >

                            <span>
                                ${producto.nombre}
                                × ${producto.cantidad}
                            </span>

                            <strong>
                                L${subtotal.toFixed(2)}
                            </strong>

                        </div>

                    `;

                }
            );


            facturaTotal.textContent =
                "TOTAL: L" +
                total.toFixed(2);


            document
                .getElementById("factura")
                .classList
                .remove("oculto");


            // ------------------------------
            // LIMPIAR CARRITO
            // ------------------------------

            carrito = [];

            actualizarCarrito();

        }
    );