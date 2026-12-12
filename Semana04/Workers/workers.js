self.onmessage = (evento) => {
    const numero = evento.data;

    if (!Number.isInteger(numero) || numero < 0 || numero > 1000) {
        self.postMessage({ error: "Ingresa un número entero entre 0 y 1000." });
        return;
    }

    const inicio = performance.now();
    const fin = inicio + 5000;
    let resultado = 1n;

    do {
        resultado = 1n;
        for (let factor = 2n; factor <= BigInt(numero); factor += 1n) {
            resultado *= factor;
        }
    } while (performance.now() < fin);

    self.postMessage({
        numero,
        resultado: resultado.toString(),
        duracion: Math.round(performance.now() - inicio)
    });
};