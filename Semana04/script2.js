let titulo = document.querySelector("h1");
let parrafo = document.querySelector("#parrafo");

console.log(titulo);
console.log(parrafo);
console.log(titulo.textContent);


function saludar(){
    alert("Hola UNC");
}


let botonSaludar = document.getElementById("btnSaludar");
console.log(botonSaludar);
//botonSaludar.addEventListener("click",saludar);
botonSaludar.onclick = () => {
    alert("Hola Sistemas")
};