const elemento = document.getElementById("caja-arrastrable");

elemento.addEventListener("dragstart", (evento) => {
    evento.dataTransfer.setData("text/plain", elemento.id);
});

const destino = document.getElementById("destino");

destino.addEventListener("dragover", (evento) => {
    evento.preventDefault();
});

destino.addEventListener("drop", (evento) => {
    evento.preventDefault();
    const idElemento = evento.dataTransfer.getData("text/plain");
    const elementoArrastrado = document.getElementById(idElemento);

    if (elementoArrastrado) {
        destino.appendChild(elementoArrastrado); 
    }
});
