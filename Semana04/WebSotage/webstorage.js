let nombre = document.getElementById("input-nombre");
const botonGuardar = document.getElementById("btnGuardar");
const botonBorrar = document.getElementById("btnBorrar");
const salidaLocal = document.getElementById("salida-local");
const salidaSession = document.getElementById("salida-session");

botonGuardar.addEventListener("click", () => {
    const valorNombre = nombre.value.trim();
    if (valorNombre) {
        localStorage.setItem("nombre", valorNombre);
        sessionStorage.setItem("nombre", valorNombre);
        mostrarDatos();
    }
});

botonBorrar.addEventListener("click", () => {
    localStorage.removeItem("nombre");
    sessionStorage.removeItem("nombre");
    mostrarDatos();
});

function mostrarDatos() {
    const nombreLocal = localStorage.getItem("nombre")||"vacio";
    const nombreSession = sessionStorage.getItem("nombre")||"vacio";
    salidaLocal.textContent = nombreLocal;
    salidaSession.textContent = nombreSession;
}

mostrarDatos();