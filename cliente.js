// ==========================================
// CUENTA DEL CLIENTE
// ==========================================

const clienteActual =
    JSON.parse(
        localStorage.getItem(
            "clienteActualAbdiel"
        )
    );


// ------------------------------------------
// COMPROBAR SESIÓN
// ------------------------------------------

if (!clienteActual) {

    alert(
        "No hay una sesión de cliente iniciada."
    );

    window.location.href =
        "index.html";

}


// ------------------------------------------
// MOSTRAR DATOS
// ------------------------------------------

document
    .getElementById(
        "nombreCliente"
    )
    .textContent =
    clienteActual.nombre;


document
    .getElementById(
        "telefonoCliente"
    )
    .textContent =
    clienteActual.telefono ||
    "Sin teléfono";


// ------------------------------------------
// DEUDA
// ------------------------------------------

function calcularDeuda() {

    let deuda = 0;


    if (
        !clienteActual.movimientos
    ) {

        return 0;

    }


    clienteActual.movimientos
        .forEach(
            movimiento => {

                if (
                    movimiento.tipo ===
                    "credito"
                ) {

                    deuda +=
                        Number(
                            movimiento.total
                        );

                }


                if (
                    movimiento.tipo ===
                    "pago"
                ) {

                    deuda -=
                        Number(
                            movimiento.total
                        );

                }

            }
        );


    return Math.max(
        deuda,
        0
    );

}


document
    .getElementById(
        "deudaCliente"
    )
    .textContent =
    "L" +
    calcularDeuda()
        .toFixed(2);


// ------------------------------------------
// HISTORIAL
// ------------------------------------------

function mostrarHistorial() {

    const historial =
        document.getElementById(
            "historialCliente"
        );


    const movimientos =
        clienteActual.movimientos ||
        [];


    document
        .getElementById(
            "pedidosCliente"
        )
        .textContent =
        movimientos.filter(
            movimiento =>
                movimiento.tipo ===
                "credito"
        ).length;


    if (
        movimientos.length === 0
    ) {

        historial.innerHTML = `

            <div class="historial-vacio">

                📋

                <p>
                    Todavía no tienes
                    movimientos.
                </p>

            </div>

        `;

        return;

    }


    historial.innerHTML = "";


    movimientos
        .slice()
        .reverse()
        .forEach(
            movimiento => {

                const elemento =
                    document.createElement(
                        "div"
                    );


                elemento.className =
                    "movimiento";


                elemento.innerHTML = `

                    <span>

                        ${
                            movimiento.tipo ===
                            "credito"
                                ? "🛒 Compra"
                                : "💰 Pago"
                        }

                        ${
                            movimiento.fecha ||
                            ""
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

                `;


                historial.appendChild(
                    elemento
                );

            }
        );

}


mostrarHistorial();


// ------------------------------------------
// CERRAR SESIÓN
// ------------------------------------------

document
    .getElementById(
        "cerrarSesion"
    )
    .addEventListener(
        "click",
        function() {

            localStorage.removeItem(
                "clienteActualAbdiel"
            );

            window.location.href =
                "index.html";

        }
    );