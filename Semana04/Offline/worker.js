const CACHE_NAME = "paigb-offline-v1";
const RECURSOS_INICIALES = ["./index.html", "./offline.js"];

function marcarOrigen(respuesta, origen) {
    const cabeceras = new Headers(respuesta.headers);
    cabeceras.set("X-Offline-Source", origen);
    cabeceras.delete("Content-Encoding");
    cabeceras.delete("Content-Length");

    return new Response(respuesta.body, {
        status: respuesta.status,
        statusText: respuesta.statusText,
        headers: cabeceras
    });
}

self.addEventListener("install", (evento) => {
    evento.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(RECURSOS_INICIALES))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (evento) => {
    evento.waitUntil(
        caches.keys()
            .then((nombresCache) => Promise.all(
                nombresCache
                    .filter((nombre) => nombre.startsWith("paigb-offline-") && nombre !== CACHE_NAME)
                    .map((nombre) => caches.delete(nombre))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", (evento) => {
    const solicitud = evento.request;
    const url = new URL(solicitud.url);

    if (solicitud.method !== "GET" || !url.href.startsWith(self.registration.scope)) {
        return;
    }

    evento.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);

        if (self.navigator.onLine === false) {
            const respuestaEnCache = await cache.match(solicitud);
            if (respuestaEnCache) {
                return marcarOrigen(respuestaEnCache, "cache");
            }
        }

        const controlador = new AbortController();
        const temporizador = setTimeout(() => controlador.abort(), 2000);

        try {
            const respuesta = await fetch(solicitud, { signal: controlador.signal });

            if (respuesta.ok) {
                try {
                    await cache.put(
                        new Request(solicitud, { cache: "default" }),
                        respuesta.clone()
                    );
                } catch (errorCache) {
                    console.error("No se pudo actualizar la caché:", errorCache);
                }
            }

            return marcarOrigen(respuesta, "server");
        } catch {
            const respuestaEnCache = await cache.match(solicitud);
            if (respuestaEnCache) {
                return marcarOrigen(respuestaEnCache, "cache");
            }

            if (solicitud.mode === "navigate") {
                const paginaPrincipal = await cache.match(
                    new URL("./index.html", self.registration.scope).href
                );
                if (paginaPrincipal) {
                    return marcarOrigen(paginaPrincipal, "cache");
                }
            }

            return marcarOrigen(new Response("Sin conexión y el recurso no está disponible en caché.", {
                status: 503,
                statusText: "Service Unavailable",
                headers: { "Content-Type": "text/plain; charset=utf-8" }
            }), "unavailable");
        } finally {
            clearTimeout(temporizador);
        }
    })());
});