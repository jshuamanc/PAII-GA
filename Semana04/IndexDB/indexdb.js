const nombreInput = document.getElementById("input-producto");
const precioInput = document.getElementById("input-precio");
const botonGuardar = document.getElementById("btnGuardar");
const listaProductos = document.getElementById("lista-productos");
const estado = document.getElementById("estado");
const nombreBaseDatos = "TiendaDB";
const nombreAlmacen = "productos";
let baseDatos;

function mostrarEstado(mensaje) {
    estado.textContent = mensaje;
}

function cargarProductos() {
    const transaccion = baseDatos.transaction(nombreAlmacen, "readonly");
    const solicitud = transaccion.objectStore(nombreAlmacen).getAll();

    solicitud.onsuccess = () => {
        listaProductos.replaceChildren();

        solicitud.result.forEach((producto) => {
            const elemento = document.createElement("li");
            elemento.textContent = `${producto.nombre} - $${producto.precio.toFixed(2)}`;
            listaProductos.appendChild(elemento);
        });
    };

    solicitud.onerror = () => {
        mostrarEstado("No se pudieron cargar los productos guardados.");
    };
}

if (!window.indexedDB) {
    mostrarEstado("Este navegador no admite IndexedDB.");
    botonGuardar.disabled = true;
} else {
    const solicitudBaseDatos = window.indexedDB.open(nombreBaseDatos, 1);

    solicitudBaseDatos.onupgradeneeded = (evento) => {
        const baseDatosActualizada = evento.target.result;

        if (!baseDatosActualizada.objectStoreNames.contains(nombreAlmacen)) {
            baseDatosActualizada.createObjectStore(nombreAlmacen, {
                keyPath: "id",
                autoIncrement: true
            });
        }
    };

    solicitudBaseDatos.onsuccess = (evento) => {
        baseDatos = evento.target.result;
        cargarProductos();
    };

    solicitudBaseDatos.onerror = () => {
        mostrarEstado("No se pudo abrir la base de datos local.");
        botonGuardar.disabled = true;
    };

    solicitudBaseDatos.onblocked = () => {
        mostrarEstado("La base de datos está bloqueada. Cierra otras pestañas de esta página e inténtalo de nuevo.");
    };
}

botonGuardar.addEventListener("click", () => {
    const nombre = nombreInput.value.trim();
    const valorPrecio = precioInput.value.trim();
    const precio = Number(valorPrecio);

    if (!nombre) {
        mostrarEstado("Ingresa el nombre del producto.");
        nombreInput.focus();
        return;
    }

    if (!valorPrecio || !Number.isFinite(precio) || precio < 0) {
        mostrarEstado("Ingresa un precio válido mayor o igual a cero.");
        precioInput.focus();
        return;
    }

    if (!baseDatos) {
        mostrarEstado("La base de datos todavía no está disponible.");
        return;
    }

    const transaccion = baseDatos.transaction(nombreAlmacen, "readwrite");
    transaccion.objectStore(nombreAlmacen).add({ nombre, precio });

    transaccion.oncomplete = () => {
        nombreInput.value = "";
        precioInput.value = "";
        mostrarEstado("Producto guardado correctamente.");
        cargarProductos();
    };

    transaccion.onerror = () => {
        mostrarEstado("No se pudo guardar el producto.");
    };
});