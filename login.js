// ==========================================
// PULPERÍA ABDIEL
// LOGIN Y REGISTRO DE CLIENTES
// ==========================================


// ==========================================
// ELEMENTOS
// ==========================================

const loginSeccion =
    document.getElementById(
        "loginSeccion"
    );

const registroSeccion =
    document.getElementById(
        "registroSeccion"
    );


// ==========================================
// MOSTRAR REGISTRO
// ==========================================

document
    .getElementById(
        "mostrarRegistro"
    )
    .addEventListener(
        "click",
        function() {

            loginSeccion
                .classList
                .add("oculto");

            registroSeccion
                .classList
                .remove("oculto");

        }
    );


// ==========================================
// MOSTRAR LOGIN
// ==========================================

document
    .getElementById(
        "mostrarLogin"
    )
    .addEventListener(
        "click",
        function() {

            registroSeccion
                .classList
                .add("oculto");

            loginSeccion
                .classList
                .remove("oculto");

        }
    );


// ==========================================
// OBTENER CLIENTES
// ==========================================

function obtenerClientes() {

    return JSON.parse(
        localStorage.getItem(
            "clientesAbdiel"
        )
    ) || [];

}


// ==========================================
// GUARDAR CLIENTES
// ==========================================

function guardarClientes(
    clientes
) {

    localStorage.setItem(
        "clientesAbdiel",
        JSON.stringify(clientes)
    );

}


// ==========================================
// CREAR CUENTA
// ==========================================

document
    .getElementById(
        "crearCuenta"
    )
    .addEventListener(
        "click",
        function() {

            const nombre =
                document
                    .getElementById(
                        "registroNombre"
                    )
                    .value
                    .trim();


            const telefono =
                document
                    .getElementById(
                        "registroTelefono"
                    )
                    .value
                    .trim();


            const clave =
                document
                    .getElementById(
                        "registroClave"
                    )
                    .value;


            if (
                nombre === "" ||
                clave === ""
            ) {

                alert(
                    "⚠️ Escribe tu nombre y contraseña."
                );

                return;

            }


            if (
                clave.length < 4
            ) {

                alert(
                    "⚠️ La contraseña debe tener al menos 4 caracteres."
                );

                return;

            }


            const clientes =
                obtenerClientes();


            const existe =
                clientes.some(
                    cliente =>
                        cliente.nombre
                            .toLowerCase() ===
                        nombre.toLowerCase()
                );


            if (existe) {

                alert(
                    "⚠️ Ya existe una cuenta con ese nombre."
                );

                return;

            }


            const nuevoCliente = {

                id: Date.now(),

                nombre: nombre,

                telefono: telefono,

                clave: clave,

                movimientos: []

            };


            clientes.push(
                nuevoCliente
            );


            guardarClientes(
                clientes
            );


            // Iniciar sesión automáticamente

            localStorage.setItem(
                "clienteActualAbdiel",
                JSON.stringify(
                    nuevoCliente
                )
            );


            alert(
                "✅ Cuenta creada correctamente."
            );


            window.location.href =
                "cliente.html";

        }
    );


// ==========================================
// INICIAR SESIÓN
// ==========================================

document
    .getElementById(
        "iniciarSesion"
    )
    .addEventListener(
        "click",
        function() {

            const nombre =
                document
                    .getElementById(
                        "loginNombre"
                    )
                    .value
                    .trim();


            const clave =
                document
                    .getElementById(
                        "loginClave"
                    )
                    .value;


            if (
                nombre === "" ||
                clave === ""
            ) {

                alert(
                    "⚠️ Completa los datos."
                );

                return;

            }


            const clientes =
                obtenerClientes();


            const cliente =
                clientes.find(
                    usuario =>
                        usuario.nombre
                            .toLowerCase() ===
                        nombre.toLowerCase() &&
                        usuario.clave ===
                        clave
                );


            if (!cliente) {

                alert(
                    "❌ Nombre o contraseña incorrectos."
                );

                return;

            }


            localStorage.setItem(
                "clienteActualAbdiel",
                JSON.stringify(
                    cliente
                )
            );


            window.location.href =
                "cliente.html";

        }
    );