// ==========================================
// PULPERÍA ABDIEL
// SISTEMA DE CLIENTES Y CRÉDITOS
// ==========================================


// ------------------------------------------
// ELEMENTOS
// ------------------------------------------

const lista =
    document.getElementById("listaClientes");

const modal =
    document.getElementById("modalCliente");

const modalCuenta =
    document.getElementById("modalCuenta");


// ------------------------------------------
// OBTENER CLIENTES
// ------------------------------------------

function obtenerClientes() {

    const datos =
        localStorage.getItem("clientesAbdiel");

    if (!datos) {
        return [];
    }

    try {

        return JSON.parse(datos);

    } catch (error) {

        console.error(
            "Error leyendo clientes:",
            error
        );

        return [];

    }

}


// ------------------------------------------
// GUARDAR CLIENTES
// ------------------------------------------

function guardarClientes(clientes) {

    localStorage.setItem(
        "clientesAbdiel",
        JSON.stringify(clientes)
    );

}


// ------------------------------------------
// CALCULAR DEUDA
// ------------------------------------------

function deudaCliente(cliente) {

    let total = 0;


    if (!cliente.movimientos) {
        return 0;
    }


    cliente.movimientos.forEach(
        movimiento => {

            if (
                movimiento.tipo ===
                "credito"
            ) {

                total +=
                    Number(
                        movimiento.total
                    );

            }


            if (
                movimiento.tipo ===
                "pago"
            ) {

                total -=
                    Number(
                        movimiento.total
                    );

            }

        }
    );


    return Math.max(
        total,
        0
    );

}


// ------------------------------------------
// MOSTRAR CLIENTES
// ------------------------------------------

function mostrarClientes() {

    const clientes =
        obtenerClientes();


    lista.innerHTML = "";


    if (clientes.length === 0) {

        lista.innerHTML = `

            <div class="sin-pedidos">

                <div class="sin-pedidos-icono">
                    👥
                </div>

                <h3>
                    Todavía no hay clientes
                </h3>

                <p>
                    Pulsa "Registrar cliente"
                    para comenzar.
                </p>

            </div>

        `;

        actualizarResumen();

        return;

    }


    clientes.forEach(
        cliente => {

            const deuda =
                deudaCliente(cliente);


            const tarjeta =
                document.createElement("div");


            tarjeta.className =
                "tarjeta-cliente";


            tarjeta.innerHTML = `

                <div class="cliente-info">

                    <div class="avatar-cliente">
                        👤
                    </div>

                    <div>

                        <h3>
                            ${cliente.nombre}
                        </h3>

                        <small>
                            ${
                                cliente.telefono ||
                                "Sin teléfono"
                            }
                        </small>

                    </div>

                </div>


                <div class="cliente-deuda">

                    <small>
                        Deuda actual
                    </small>

                    <strong class="${
                        deuda > 0
                            ? "deuda-activa"
                            : "deuda-pagada"
                    }">

                        L${deuda.toFixed(2)}

                    </strong>

                </div>


                <button
                    type="button"
                    class="ver-cliente"
                >
                    Ver cuenta →
                </button>

            `;


            tarjeta
                .querySelector(".ver-cliente")
                .addEventListener(
                    "click",
                    () => abrirCuenta(cliente.id)
                );


            lista.appendChild(
                tarjeta
            );

        }
    );


    actualizarResumen();

}


// ------------------------------------------
// RESUMEN
// ------------------------------------------

function actualizarResumen() {

    const clientes =
        obtenerClientes();


    let conDeuda = 0;

    let total = 0;


    clientes.forEach(
        cliente => {

            const deuda =
                deudaCliente(cliente);


            if (deuda > 0) {

                conDeuda++;

            }


            total += deuda;

        }
    );


    document
        .getElementById("totalClientes")
        .textContent =
        clientes.length;


    document
        .getElementById("clientesDeuda")
        .textContent =
        conDeuda;


    document
        .getElementById("deudaTotal")
        .textContent =
        "L" + total.toFixed(2);

}


// ------------------------------------------
// ABRIR REGISTRO
// ------------------------------------------

document
    .getElementById("nuevoCliente")
    .addEventListener(
        "click",
        () => {

            modal.classList.remove(
                "oculto"
            );

            document
                .getElementById("nombre")
                .focus();

        }
    );


// ------------------------------------------
// CERRAR REGISTRO
// ------------------------------------------

document
    .getElementById("cerrarModal")
    .addEventListener(
        "click",
        () => {

            modal.classList.add(
                "oculto"
            );

        }
    );


// ------------------------------------------
// GUARDAR CLIENTE
// ------------------------------------------

document
    .getElementById("guardar")
    .addEventListener(
        "click",
        guardarCliente
    );


function guardarCliente() {

    const nombre =
        document
            .getElementById("nombre")
            .value
            .trim();


    const telefono =
        document
            .getElementById("telefono")
            .value
            .trim();


    if (nombre === "") {

        alert(
            "⚠️ Escribe el nombre del cliente."
        );

        return;

    }


    const clientes =
        obtenerClientes();


    const repetido =
        clientes.some(
            cliente =>
                cliente.nombre
                    .toLowerCase() ===
                nombre.toLowerCase()
        );


    if (repetido) {

        alert(
            "⚠️ Ese cliente ya está registrado."
        );

        return;

    }


    const nuevoCliente = {

        id: Date.now(),

        nombre: nombre,

        telefono: telefono,

        movimientos: []

    };


    clientes.push(
        nuevoCliente
    );


    guardarClientes(
        clientes
    );


    // Limpiar formulario

    document
        .getElementById("nombre")
        .value = "";


    document
        .getElementById("telefono")
        .value = "";


    // Cerrar ventana

    modal.classList.add(
        "oculto"
    );


    // Actualizar pantalla

    mostrarClientes();


    alert(
        "✅ Cliente registrado correctamente."
    );

}


// ------------------------------------------
// BUSCAR
// ------------------------------------------

document
    .getElementById("buscar")
    .addEventListener(
        "input",
        function() {

            const texto =
                this.value
                    .toLowerCase()
                    .trim();


            const clientes =
                obtenerClientes();


            const filtrados =
                clientes.filter(
                    cliente =>
                        cliente.nombre
                            .toLowerCase()
                            .includes(texto)
                );


            lista.innerHTML = "";


            filtrados.forEach(
                cliente => {

                    const deuda =
                        deudaCliente(
                            cliente
                        );


                    const tarjeta =
                        document.createElement(
                            "div"
                        );


                    tarjeta.className =
                        "tarjeta-cliente";


                    tarjeta.innerHTML = `

                        <div class="cliente-info">

                            <div class="avatar-cliente">
                                👤
                            </div>

                            <div>

                                <h3>
                                    ${cliente.nombre}
                                </h3>

                                <small>
                                    ${
                                        cliente.telefono ||
                                        "Sin teléfono"
                                    }
                                </small>

                            </div>

                        </div>


                        <div class="cliente-deuda">

                            <small>
                                Deuda actual
                            </small>

                            <strong class="${
                                deuda > 0
                                    ? "deuda-activa"
                                    : "deuda-pagada"
                            }">

                                L${deuda.toFixed(2)}

                            </strong>

                        </div>


                        <button
                            type="button"
                            class="ver-cliente"
                        >
                            Ver cuenta →
                        </button>

                    `;


                    tarjeta
                        .querySelector(
                            ".ver-cliente"
                        )
                        .addEventListener(
                            "click",
                            () =>
                                abrirCuenta(
                                    cliente.id
                                )
                        );


                    lista.appendChild(
                        tarjeta
                    );

                }
            );

        }
    );


// ------------------------------------------
// ABRIR CUENTA
// ------------------------------------------

function abrirCuenta(id) {

    const clientes =
        obtenerClientes();


    const cliente =
        clientes.find(
            c => c.id === id
        );


    if (!cliente) {

        alert(
            "No se encontró el cliente."
        );

        return;

    }


    const deuda =
        deudaCliente(
            cliente
        );


    let historial = "";


    if (
        !cliente.movimientos ||
        cliente.movimientos.length === 0
    ) {

        historial = `

            <div class="historial-vacio">

                📋

                <p>
                    No hay movimientos todavía.
                </p>

            </div>

        `;

    } else {

        cliente.movimientos
            .slice()
            .reverse()
            .forEach(
                movimiento => {

                    historial += `

                        <div class="movimiento">

                            <span>

                                ${
                                    movimiento.tipo ===
                                    "credito"
                                        ? "🛒 Compra"
                                        : "💰 Pago"
                                }

                            </span>

                            <strong>

                                ${
                                    movimiento.tipo ===
                                    "credito"
                                        ? "+"
                                        : "-"
                                }

                                L${Number(
                                    movimiento.total
                                ).toFixed(2)}

                            </strong>

                        </div>

                    `;

                }
            );

    }


    document
        .getElementById("cuenta")
        .innerHTML = `

            <div class="cuenta-cabecera">

                <div class="detalle-avatar">
                    👤
                </div>

                <div>

                    <h2>
                        ${cliente.nombre}
                    </h2>

                    <p>
                        ${
                            cliente.telefono ||
                            "Sin teléfono"
                        }
                    </p>

                </div>

            </div>


            <div class="deuda-grande">

                <small>
                    DEUDA ACTUAL
                </small>

                <strong>
                    L${deuda.toFixed(2)}
                </strong>

            </div>


            <h3>
                📋 Historial
            </h3>

            <div class="historial">

                ${historial}

            </div>


            <div class="botones-cuenta">

                <button
                    class="accion-preparar"
                    type="button"
                    onclick="agregarCompra(${id})"
                >
                    🛒 Agregar compra
                </button>


                <button
                    class="accion-entregar"
                    type="button"
                    onclick="registrarPago(${id})"
                >
                    💰 Registrar pago
                </button>

            </div>

        `;


    modalCuenta.classList.remove(
        "oculto"
    );

}


// ------------------------------------------
// AGREGAR COMPRA
// ------------------------------------------

function agregarCompra(id) {

    const cantidad =
        prompt(
            "💳 Escribe el total de la compra:"
        );


    if (
        cantidad === null
    ) {

        return;

    }


    const total =
        Number(cantidad);


    if (
        !Number.isFinite(total) ||
        total <= 0
    ) {

        alert(
            "⚠️ Escribe una cantidad válida."
        );

        return;

    }


    const clientes =
        obtenerClientes();


    const cliente =
        clientes.find(
            c => c.id === id
        );


    if (!cliente) {

        return;

    }


    if (!cliente.movimientos) {

        cliente.movimientos =
            [];

    }


    cliente.movimientos.push({

        id: Date.now(),

        tipo: "credito",

        total: total,

        fecha:
            new Date()
                .toLocaleString(
                    "es-HN"
                )

    });


    guardarClientes(
        clientes
    );


    mostrarClientes();

    abrirCuenta(id);

}


// ------------------------------------------
// REGISTRAR PAGO
// ------------------------------------------

function registrarPago(id) {

    const clientes =
        obtenerClientes();


    const cliente =
        clientes.find(
            c => c.id === id
        );


    if (!cliente) {

        return;

    }


    const deuda =
        deudaCliente(
            cliente
        );


    if (deuda <= 0) {

        alert(
            "Este cliente no tiene deuda."
        );

        return;

    }


    const cantidad =
        prompt(
            "Deuda actual: L" +
            deuda.toFixed(2) +
            "\n\n¿Cuánto pagó?"
        );


    if (
        cantidad === null
    ) {

        return;

    }


    const pago =
        Number(cantidad);


    if (
        !Number.isFinite(pago) ||
        pago <= 0
    ) {

        alert(
            "⚠️ Escribe una cantidad válida."
        );

        return;

    }


    if (pago > deuda) {

        alert(
            "⚠️ El pago no puede ser mayor que la deuda."
        );

        return;

    }


    cliente.movimientos.push({

        id: Date.now(),

        tipo: "pago",

        total: pago,

        fecha:
            new Date()
                .toLocaleString(
                    "es-HN"
                )

    });


    guardarClientes(
        clientes
    );


    mostrarClientes();

    abrirCuenta(id);

}


// ------------------------------------------
// CERRAR CUENTA
// ------------------------------------------

document
    .getElementById("cerrarCuenta")
    .addEventListener(
        "click",
        () => {

            modalCuenta.classList.add(
                "oculto"
            );

        }
    );


// ------------------------------------------
// VOLVER AL PANEL
// ------------------------------------------

document
    .getElementById("volverPanel")
    .addEventListener(
        "click",
        () => {

            window.location.href =
                "./panel.html";

        }
    );


// ------------------------------------------
// INICIAR
// ------------------------------------------

mostrarClientes();
actualizarResumen();