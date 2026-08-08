const usuarioCorrecto = "admin";
const contraseñaCorrecta = "1234";

document.getElementById("entrar").addEventListener("click", function() {

    const usuario =
        document.getElementById("usuario").value;

    const contraseña =
        document.getElementById("password").value;

    const mensaje =
        document.getElementById("mensajeError");


    if (
        usuario === usuarioCorrecto &&
        contraseña === contraseñaCorrecta
    ) {

        window.location.href = "panel.html";

    } else {

        mensaje.textContent =
            "Usuario o contraseña incorrectos.";

    }

});