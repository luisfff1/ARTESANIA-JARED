// mi-formulario.js

function Guardar() {
    // Obtener los valores de los campos del formulario
    const nombre = document.getElementById('txtnombre').value.trim();
    const apellidos = document.getElementById('txtapellidos').value.trim();
    const correo = document.getElementById('txtcorreo').value.trim();
    const celular = document.getElementById('txtcelular').value.trim();

    // Validación simple
    if (!nombre || !apellidos || !correo || !celular) {
        alert("⚠️ Por favor, complete todos los campos antes de continuar.");
        return;
    }

    // Crear objeto de usuario
    const usuario = {
        nombre,
        apellidos,
        correo,
        celular,
        fechaRegistro: new Date().toLocaleString()
    };

    // Guardar en localStorage
    let listaUsuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    listaUsuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(listaUsuarios));

    // Mostrar mensaje de éxito en el modal
    const nombreCompleto = `${nombre} ${apellidos}`;
    document.getElementById('txtcliente').textContent = nombreCompleto;

    // Mostrar modal de Bootstrap
    const modal = new bootstrap.Modal(document.getElementById('exampleModal'));
    modal.show();
    modal._element.removeAttribute('aria-hidden');

    // Limpiar el formulario
    LimpiarFormulario();
}

function LimpiarFormulario() {
    document.getElementById('txtnombre').value = '';
    document.getElementById('txtapellidos').value = '';
    document.getElementById('txtcorreo').value = '';
    document.getElementById('txtcelular').value = '';
}
