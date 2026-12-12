const etiquetaEstado = document.getElementById("estado");
const iconoEstado = document.getElementById("icono-estado");
const etiquetaCache = document.getElementById("estado-cache");
let comprobacionEnCurso = false;

function actualizarEstadoConexion(estado) {
    const estaEnLinea = estado === "online";
    const estaSinConexion = estado === "offline";

    etiquetaEstado.textContent = estaEnLinea
        ? "En línea (servidor)"
        : estaSinConexion
            ? "Sin conexión (caché)"
            : "No se pudo verificar la conexión";
    iconoEstado.classList.toggle("online", estaEnLinea);
    iconoEstado.classList.toggle("offline", estaSinConexion);
}

async function comprobarEstadoConexion() {
    if (comprobacionEnCurso) {
        return;
    }

    comprobacionEnCurso = true;

    if (navigator.onLine === false) {
        actualizarEstadoConexion("offline");
    }

    try {
        if (!navigator.serviceWorker.controller) {
            return;
        }

        const respuesta = await fetch("./index.html", { cache: "no-store" });
        const origen = respuesta.headers.get("X-Offline-Source");

        if (origen === "server") {
            actualizarEstadoConexion("online");
        } else if (origen === "cache" || origen === "unavailable") {
            actualizarEstadoConexion("offline");
        } else {
            actualizarEstadoConexion("unknown");
        }
    } catch {
        actualizarEstadoConexion("offline");
    } finally {
        comprobacionEnCurso = false;
    }
}

function esperarControlador() {
    if (navigator.serviceWorker.controller) {
        return Promise.resolve();
    }

    return new Promise((resolve) => {
        navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true });
    });
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./worker.js")
        .then(() => {
            return navigator.serviceWorker.ready;
        })
        .then(() => esperarControlador())
        .then(() => {
            etiquetaCache.textContent = "Caché sin conexión preparada.";
            comprobarEstadoConexion();
            window.setInterval(comprobarEstadoConexion, 3000);
        })
        .catch((error) => {
            console.error("No se pudo registrar el service worker:", error);
            etiquetaCache.textContent = "No se pudo preparar la caché sin conexión.";
            actualizarEstadoConexion(navigator.onLine ? "unknown" : "offline");
        });

    window.addEventListener("online", comprobarEstadoConexion);
    window.addEventListener("offline", comprobarEstadoConexion);
} else {
    etiquetaCache.textContent = "Este navegador no admite el almacenamiento sin conexión.";
    actualizarEstadoConexion(navigator.onLine ? "unknown" : "offline");
}