// ==========================================
// PULPERÍA ABDIEL - ADMINISTRACIÓN DE PEDIDOS
// ==========================================


const listaPedidos =
    document.getElementById("listaPedidos");

const contadorPedidos =
    document.getElementById("contadorPedidos");

const modal =
    document.getElementById("modalPedido");

const detalle =
    document.getElementById("detallePedido");


// ==========================================
// OBTENER PEDIDOS
// ==========================================

function obtenerPedidos() {

    return JSON.parse(
        localStorage.getItem("pedidosAbdiel")
    ) || [];

}


// ==========================================
// GUARDAR PEDIDOS
// ==========================================

function guardarPedidos(pedidos) {

    localStorage.setItem(
        "pedidosAbdiel",
        JSON.stringify(pedidos)
    );

}


// ==========================================
// MOSTRAR PEDIDOS
// ==========================================

function mostrarPedidos() {

    const pedidos =
        obtenerPedidos();


    listaPedidos.innerHTML = "";


    // Contar pendientes

    const pendientes =
        pedidos.filter(function(pedido) {

            return pedido.estado === "Pendiente";

        }).length;


    contadorPedidos.textContent =
        pendientes === 1
            ? "1 pendiente"
            : `${pendientes} pendientes`;


    // No hay pedidos

    if (pedidos.length === 0) {

        listaPedidos.innerHTML = `

            <div class="sin-pedidos">

                <div class="sin-pedidos-icono">
                    🛒
                </div>

                <h3>
                    No hay pedidos todavía
                </h3>

                <p>
                    Cuando un cliente haga un pedido,
                    aparecerá aquí.
                </p>

            </div>

        `;

        return;

    }


    // Mostrar del más reciente al más antiguo

    pedidos
        .slice()
        .reverse()
        .forEach(function(pedido) {

            crearTarjetaPedido(pedido);

        });

}


// ==========================================
// CREAR TARJETA
// ==========================================

function crearTarjetaPedido(pedido) {

    const tarjeta =
        document.createElement("div");


    tarjeta.className =
        "tarjeta-pedido";


    const estadoClase =
        obtenerClaseEstado(pedido.estado);


    tarjeta.innerHTML = `

        <div class="pedido-top">

            <div class="cliente-pedido">

                <div class="avatar-cliente">
                    👤
                </div>

                <div>

                    <h3>
                        ${pedido.cliente}
                    </h3>

                    <small>
                        ${pedido.fecha}
                    </small>

                </div>

            </div>


            <span
                class="estado-pedido ${estadoClase}"
            >
                ${obtenerIconoEstado(pedido.estado)}
                ${pedido.estado}
            </span>

        </div>


        <div class="pedido-resumen">

            <span>
                ${pedido.productos.length}
                producto(s)
            </span>

            <strong>
                L${Number(pedido.total).toFixed(2)}
            </strong>

        </div>


        <button
            class="ver-pedido"
        >
            Ver pedido
            <span>→</span>
        </button>

    `;


    tarjeta
        .querySelector(".ver-pedido")
        .addEventListener(
            "click",
            function() {

                abrirPedido(pedido.id);

            }
        );


    listaPedidos.appendChild(tarjeta);

}


// ==========================================
// CLASE DEL ESTADO
// ==========================================

function obtenerClaseEstado(estado) {

    if (estado === "Preparado") {

        return "estado-preparado";

    }


    if (estado === "Entregado") {

        return "estado-entregado";

    }


    if (estado === "Cancelado") {

        return "estado-cancelado";

    }


    return "estado-pendiente";

}


// ==========================================
// ICONO DEL ESTADO
// ==========================================

function obtenerIconoEstado(estado) {

    if (estado === "Preparado") {
        return "🟢";
    }

    if (estado === "Entregado") {
        return "🔵";
    }

    if (estado === "Cancelado") {
        return "🔴";
    }

    return "🟡";

}


// ==========================================
// ABRIR PEDIDO
// ==========================================

function abrirPedido(id) {

    const pedidos =
        obtenerPedidos();


    const pedido =
        pedidos.find(function(pedido) {

            return pedido.id === id;

        });


    if (!pedido) {
        return;
    }


    let productosHTML = "";


    pedido.productos.forEach(
        function(producto) {

            productosHTML += `

                <div class="detalle-producto">

                    <div>

                        <strong>
                            ${producto.nombre}
                        </strong>

                        <small>
                            ${producto.cantidad}
                            ×
                            L${Number(
                                producto.precio
                            ).toFixed(2)}
                        </small>

                    </div>

                    <strong>
                        L${Number(
                            producto.subtotal
                        ).toFixed(2)}
                    </strong>

                </div>

            `;

        }
    );


    detalle.innerHTML = `

        <div class="detalle-cabecera">

            <div class="detalle-avatar">
                👤
            </div>

            <div>

                <h2>
                    ${pedido.cliente}
                </h2>

                <p>
                    ${pedido.fecha}
                </p>

            </div>

        </div>


        <div class="detalle-estado">

            <span
                class="estado-pedido
                ${obtenerClaseEstado(pedido.estado)}"
            >
                ${obtenerIconoEstado(pedido.estado)}
                ${pedido.estado}
            </span>

        </div>


        <div class="lista-detalle-productos">

            ${productosHTML}

        </div>


        <div class="detalle-total">

            <span>
                TOTAL
            </span>

            <strong>
                L${Number(
                    pedido.total
                ).toFixed(2)}
            </strong>

        </div>


        <div class="acciones-pedido">

            <button
                class="accion-preparar"
                onclick="cambiarEstado(
                    ${pedido.id},
                    'Preparado'
                )"
            >
                🟢 Preparado
            </button>


            <button
                class="accion-entregar"
                onclick="cambiarEstado(
                    ${pedido.id},
                    'Entregado'
                )"
            >
                🔵 Entregado
            </button>


            <button
                class="accion-cancelar"
                onclick="cambiarEstado(
                    ${pedido.id},
                    'Cancelado'
                )"
            >
                🔴 Cancelar
            </button>

        </div>

    `;


    modal.classList.remove("oculto");

}


// ==========================================
// CAMBIAR ESTADO
// ==========================================

function cambiarEstado(id, nuevoEstado) {

    const pedidos =
        obtenerPedidos();


    const pedido =
        pedidos.find(function(pedido) {

            return pedido.id === id;

        });


    if (!pedido) {
        return;
    }


    pedido.estado =
        nuevoEstado;


    guardarPedidos(pedidos);


    modal.classList.add("oculto");


    mostrarPedidos();

}


// ==========================================
// CERRAR MODAL
// ==========================================

document
    .getElementById("cerrarModal")
    .addEventListener(
        "click",
        function() {

            modal.classList.add("oculto");

        }
    );


modal.addEventListener(
    "click",
    function(event) {

        if (event.target === modal) {

            modal.classList.add("oculto");

        }

    }
);


// ==========================================
// VOLVER AL PANEL
// ==========================================

document
    .getElementById("volverPanel")
    .addEventListener(
        "click",
        function() {

            window.location.href =
                "panel.html";

        }
    );


// ==========================================
// INICIAR
// ==========================================

mostrarPedidos();