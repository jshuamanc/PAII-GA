/*
Este es un comentario 
multilinea
*/ 
let curso = "Programacion Aplicada II";
let periodo = '2026-2';
var anio = 2026;
const universidad = "UNC";
console.log(curso);
console.log(periodo);
console.log(anio);
console.log(universidad);

periodo = "2027-1";
console.log(periodo);
console.log(typeof curso);
console.log(typeof periodo);
console.log(typeof anio);


let numero1 = 10;
let numero2 = 20;
let suma = numero1 + numero2;
console.log(suma);
console.log(numero1 + periodo);

//let nombre = prompt("Ingrese su nombre: ");
//console.log("tu nombre es: "+nombre);


function saludar(nombre, apellido){
    alert("Hola "+nombre+" "+apellido);
}


//saludar("Jeiner", "Huaman");
//saludar("Juan", "Arribazplata");
let numero = 5;
function sumarEdad(edad){
    let nuevaEdad = edad + numero;
    console.log("Nueva edad "+nuevaEdad+" años");
}

sumarEdad(30);
console.log(numero);


var nombre = "Jeiner";

function saludar(parametro){
    var nombre = prompt("Ingre su nombre");
    console.log("Hola "+nombre);
}
saludar(nombre);
console.log(nombre);