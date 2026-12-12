const boton = document.getElementById("btnObtenerUbicacion");
const salidaUbicacion = document.getElementById("ubicacion");

boton.addEventListener("click", () => {
    if (!navigator.geolocation) {
        salidaUbicacion.textContent = "Este navegador no admite la geolocalización.";
        return;
    }

    boton.disabled = true;
    salidaUbicacion.textContent = "Obteniendo ubicación...";

    navigator.geolocation.getCurrentPosition(
        (posicion) => {
            const { latitude, longitude, accuracy } = posicion.coords;
            salidaUbicacion.textContent =
                `Latitud: ${latitude.toFixed(6)} | Longitud: ${longitude.toFixed(6)} | Precisión: ${Math.round(accuracy)} m`;
            boton.disabled = false;
        },
        (error) => {
            const mensajes = {
                1: "Se denegó el permiso para acceder a la ubicación.",
                2: "No se pudo determinar la ubicación.",
                3: "Se agotó el tiempo de espera al obtener la ubicación."
            };

            salidaUbicacion.textContent =
                mensajes[error.code] || "Ocurrió un error al obtener la ubicación.";
            boton.disabled = false;
        },
        { timeout: 10000 }
    );
});