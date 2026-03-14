// === ESTILOS CON DOM ===
let calculadora = document.getElementById("calculadora");
calculadora.style.display = "grid";
calculadora.style.gridTemplateColumns = "repeat(4, 1fr)";
calculadora.style.gap = "10px";
calculadora.style.padding = "20px";
calculadora.style.backgroundColor = "rgb(62, 62, 62)";
calculadora.style.borderRadius = "10px";

let pantalla = document.getElementById("pantalla");
pantalla.style.gridColumn = "span 4";
pantalla.style.padding = "10px";
pantalla.style.fontSize = "20px";
pantalla.style.textAlign = "right";
pantalla.style.backgroundColor = "#ffffff";
pantalla.style.border = "2px solid #333";
pantalla.style.borderRadius = "5px";
pantalla.style.marginBottom = "10px";

let botones = document.getElementsByTagName("button");
for (let i = 0; i < botones.length; i++) {
    botones[i].style.height = "60px";
    botones[i].style.width = "60px";
    botones[i].style.fontSize = "20px";
    botones[i].style.border = "1px solid black";
    botones[i].style.background = "#f8f9fa";
    botones[i].style.color = "black";
    botones[i].style.cursor = "pointer";
}

document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";
document.body.style.backgroundColor = "#868686";
document.body.style.margin = "0";

// === FUNCIONES ===
function agregar(valor) {
    let pantalla = document.getElementById("pantalla");
    pantalla.value = pantalla.value + valor;
}

function borrar() {
    let pantalla = document.getElementById("pantalla");
    pantalla.value = "";
}

function mensajeIgual() {
    alert("Calculadora básica - Solo ingresa datos");
    let pantalla = document.getElementById("pantalla");
    pantalla.style.color = "blue";
}

// === EFECTOS VISUALES ===
function cambiarHover(elemento) {
    elemento.style.background = "#007bff";
    elemento.style.color = "white";
    elemento.style.border = "none";
}

function cambiarOperador(elemento) {
    elemento.style.background = "#ffc107";
    elemento.style.color = "black";
    elemento.style.border = "none";
    elemento.style.fontWeight = "bold";
}

function cambiarBorrar(elemento) {
    elemento.style.background = "#dc3545";
    elemento.style.color = "white";
    elemento.style.border = "none";
}

function cambiarIgual(elemento) {
    elemento.style.background = "#28a745";
    elemento.style.color = "white";
    elemento.style.border = "none";
    elemento.style.fontWeight = "bold";
}

function cambiarNormal(elemento) {
    elemento.style.background = "#f8f9fa";
    elemento.style.color = "black";
    elemento.style.border = "1px solid black";
}

// === EVENTOS DIFERENTES PARA CADA BOTÓN ===

// Botón 7 - onclick directo en JS
let btn7 = document.getElementById("btn7");
btn7.onclick = function() { console.log("Botón 7 - onclick directo"); };

// Botón 8 - addEventListener con arrow function
let btn8 = document.getElementById("btn8");
btn8.addEventListener("click", () => { console.log("Botón 8 - arrow function"); });

// Botón 9 - addEventListener con function tradicional
let btn9 = document.getElementById("btn9");
btn9.addEventListener("click", function() { console.log("Botón 9 - function tradicional"); });

// Botón / - addEventListener con event.target
let btnDiv = document.getElementById("btnDiv");
btnDiv.addEventListener("click", (event) => { console.log("Botón / - event.target:", event.target.id); });

// Botón 4 - ondblclick (doble click)
let btn4 = document.getElementById("btn4");
btn4.ondblclick = function() { console.log("Botón 4 - doble click"); };

// Botón 5 - addEventListener con arrow function
let btn5 = document.getElementById("btn5");
btn5.addEventListener("click", () => { console.log("Botón 5 - arrow function"); });

// Botón 6 - addEventListener con function tradicional
let btn6 = document.getElementById("btn6");
btn6.addEventListener("click", function() { console.log("Botón 6 - function tradicional"); });

// Botón * - addEventListener con event.target
let btnMult = document.getElementById("btnMult");
btnMult.addEventListener("click", (event) => { console.log("Botón * - event.target:", event.target.id); });

// Botón 1 - onclick directo en JS
let btn1 = document.getElementById("btn1");
btn1.onclick = function() { console.log("Botón 1 - onclick directo"); };

// Botón 2 - addEventListener con arrow function
let btn2 = document.getElementById("btn2");
btn2.addEventListener("click", () => { console.log("Botón 2 - arrow function"); });

// Botón 3 - addEventListener con function tradicional
let btn3 = document.getElementById("btn3");
btn3.addEventListener("click", function() { console.log("Botón 3 - function tradicional"); });

// Botón - - addEventListener con event.target
let btnRest = document.getElementById("btnRest");
btnRest.addEventListener("click", (event) => { console.log("Botón - - event.target:", event.target.id); });

// Botón C - onclick directo en JS
let btnC = document.getElementById("btnC");
btnC.onclick = function() { console.log("Botón C - onclick directo"); };

// Botón 0 - addEventListener con arrow function
let btn0 = document.getElementById("btn0");
btn0.addEventListener("click", () => { console.log("Botón 0 - arrow function"); });

// Botón = - addEventListener con event.target
let btnIgual = document.getElementById("btnIgual");
btnIgual.addEventListener("click", (event) => { console.log("Botón = - event.target:", event.target.id); });

// Botón + - addEventListener con function tradicional
let btnSum = document.getElementById("btnSum");
btnSum.addEventListener("click", function() { console.log("Botón + - function tradicional"); });

// Pantalla - addEventListener change
let pant = document.getElementById("pantalla");
pant.addEventListener("change", (event) => { console.log("Pantalla - change:", event.target.value); });