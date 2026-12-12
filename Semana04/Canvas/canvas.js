let canvas = document.getElementById("lienzo");
let ctx = canvas.getContext("2d");

ctx.fillStyle = "#87F527";
ctx.fillRect(0,0,110,110);
ctx.strokeStyle = "#000";
ctx.strokeRect(0,0,110,110);

ctx.beginPath();
ctx.arc(250,250,50,0,Math.PI*2);
ctx.fillStyle = "#FF0000";
ctx.fill();

ctx.beginPath();
ctx.moveTo(120, 20);  // Vértice superior
ctx.lineTo(200, 130); // Vértice inferior derecho
ctx.lineTo(40, 130);  // Vértice inferior izquierdo
ctx.closePath();

ctx.fillStyle = "#3b82f6";
ctx.fill();

ctx.lineWidth = 3;
ctx.strokeStyle = "#1e3a8a";
ctx.stroke();