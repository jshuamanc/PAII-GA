const botonIniciar = document.getElementById("btnIniciarWorker");
const inputNumero = document.getElementById("inputNumero");
const estado = document.getElementById("estado");
let worker;

botonIniciar.addEventListener("click", () => {
    const numero = Number(inputNumero.value);

    if (inputNumero.value.trim() === "" || !Number.isInteger(numero) || numero < 0 || numero > 1000) {
        estado.textContent = "Ingresa un número entero entre 0 y 1000.";
        inputNumero.focus();
        return;
    }

    botonIniciar.disabled = true;
    estado.textContent = `Calculando ${numero}! en segundo plano...`;

    try {
        worker = new Worker("./workers.js");
    } catch (error) {
        botonIniciar.disabled = false;
        estado.textContent = `No se pudo iniciar el worker: ${error.message}`;
        return;
    }

    worker.onmessage = (evento) => {
        if (evento.data.error) {
            estado.textContent = evento.data.error;
        } else {
            estado.textContent =
                `${evento.data.numero}! = ${evento.data.resultado} (calculado en ${evento.data.duracion} ms)`;
        }

        worker.terminate();
        worker = undefined;
        botonIniciar.disabled = false;
    };

    worker.onerror = (evento) => {
        estado.textContent = `Ocurrió un error en el worker: ${evento.message}`;
        worker.terminate();
        worker = undefined;
        botonIniciar.disabled = false;
    };

    worker.postMessage(numero);
});