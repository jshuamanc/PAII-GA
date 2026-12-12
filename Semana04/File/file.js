const selectorArchivos = document.getElementById("input-archivos");
const contenedorArchivos = document.getElementById("archivos");

function formatearTamano(tamano) {
    if (tamano < 1024) {
        return `${tamano} bytes`;
    }

    const unidades = ["KB", "MB", "GB", "TB"];
    let valor = tamano / 1024;
    let indiceUnidad = 0;

    while (valor >= 1024 && indiceUnidad < unidades.length - 1) {
        valor /= 1024;
        indiceUnidad += 1;
    }

    return `${valor.toFixed(2)} ${unidades[indiceUnidad]}`;
}

function mostrarError(elemento, mensaje) {
    const error = document.createElement("p");
    error.textContent = mensaje;
    elemento.appendChild(error);
}

function leerArchivo(archivo, elemento) {
    const esImagen = archivo.type.toLowerCase().startsWith("image/");
    const esTexto = archivo.type.toLowerCase() === "text/plain"
        || archivo.name.toLowerCase().endsWith(".txt");

    if (!esImagen && !esTexto) {
        return;
    }

    const lector = new FileReader();

    lector.onerror = () => {
        mostrarError(elemento, `No se pudo leer el archivo "${archivo.name}".`);
    };

    lector.onload = () => {
        if (typeof lector.result !== "string") {
            mostrarError(elemento, `No se pudo mostrar el contenido de "${archivo.name}".`);
            return;
        }

        if (esImagen) {
            const vistaPrevia = document.createElement("img");
            vistaPrevia.src = lector.result;
            vistaPrevia.alt = `Vista previa de ${archivo.name}`;
            vistaPrevia.style.maxWidth = "100%";
            vistaPrevia.style.maxHeight = "400px";
            elemento.appendChild(vistaPrevia);
            return;
        }

        const contenido = document.createElement("pre");
        contenido.textContent = lector.result;
        elemento.appendChild(contenido);
    };

    if (esImagen) {
        lector.readAsDataURL(archivo);
    } else {
        lector.readAsText(archivo);
    }
}

selectorArchivos.addEventListener("change", () => {
    const archivos = Array.from(selectorArchivos.files);
    contenedorArchivos.replaceChildren();

    if (archivos.length === 0) {
        const mensaje = document.createElement("p");
        mensaje.textContent = "Selecciona uno o mas archivos";
        contenedorArchivos.appendChild(mensaje);
        return;
    }

    archivos.forEach((archivo) => {
        const elemento = document.createElement("section");
        const metadatos = document.createElement("p");
        const tipo = archivo.type || "Desconocido";

        metadatos.textContent =
            `Nombre: ${archivo.name} | Tipo: ${tipo} | Peso: ${formatearTamano(archivo.size)}`;
        elemento.appendChild(metadatos);
        contenedorArchivos.appendChild(elemento);
        leerArchivo(archivo, elemento);
    });
});