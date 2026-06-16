const diapositivas = [

{
titulo:"¿Qué son los números?",
imagen:"🍎 🍎 🍎 <br><br> ⚽ ⚽ ⚽ <br><br> ⭐ ⭐ ⭐",
texto:"Los números son símbolos que usamos para contar, medir y ordenar cosas.",
audio:"Hola amigo. Los números son símbolos que usamos todos los días. Nos ayudan a contar cuántos objetos tenemos, saber nuestra edad, ver la hora y muchas cosas más. Por ejemplo, si vemos tres manzanas, podemos contarlas. Uno, dos y tres. Por eso usamos el número tres. Los números están en todas partes y son muy importantes para aprender matemáticas."
},

{
titulo:"¿Qué son los signos matemáticos?",
imagen:"➕ ➖ ✖️ ➗",
texto:"Los signos matemáticos nos ayudan a realizar operaciones con los números.",
audio:"Los signos matemáticos son símbolos especiales. El signo más sirve para sumar. El signo menos sirve para restar. El signo por sirve para multiplicar. El signo división sirve para repartir cantidades. Gracias a estos signos podemos resolver problemas matemáticos y aprender nuevas operaciones."
},

{
titulo:"Números naturales",
imagen:"0️⃣ 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ <br><br> 6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟",
texto:"Los números naturales son los números que usamos para contar.",
audio:"Los números naturales son los primeros números que aprendemos. Los usamos para contar juguetes, animales, frutas y muchas cosas más. Comienzan en cero y continúan aumentando. Cada número representa una cantidad diferente."
},

{
titulo:"Conteo",
imagen:"🐶 🐶 🐶 🐶 <br><br> 🍎 🍎 🍎 🍎 <br><br> ⭐ ⭐ ⭐ ⭐",
texto:"Contar nos ayuda a saber cuántos objetos hay.",
audio:"Contar significa decir los números en orden para saber cuántos objetos tenemos. Por ejemplo, podemos contar perritos. Uno, dos, tres y cuatro. También podemos contar estrellas, pelotas, manzanas y muchas otras cosas."
},

{
titulo:"Números pares",
imagen:"🍎 🍎 <br><br> 🍎 🍎",
texto:"Los números pares forman parejas completas.",
audio:"Los números pares son aquellos que pueden agruparse de dos en dos sin que sobre ningún elemento. Por ejemplo, el número cuatro es par porque todas las manzanas tienen pareja. Algunos números pares son el dos, cuatro, seis, ocho y diez."
},

{
titulo:"Números impares",
imagen:"🍎 🍎 🍎",
texto:"Los números impares dejan un elemento sin pareja.",
audio:"Los números impares son aquellos que al agruparlos de dos en dos siempre dejan un elemento sin pareja. Por ejemplo, el número tres es impar porque una manzana queda sola. Algunos números impares son el uno, tres, cinco, siete y nueve."
},

{
titulo:"Partes de una suma",
imagen:`
<div class="formula">
2 ➕ 3 = 5
</div>

<div class="partes-operacion">

<div>
⬆️<br>
Primer<br>
Sumando
</div>

<div>
⬆️<br>
Segundo<br>
Sumando
</div>

<div>
⬆️<br>
Resultado<br>
o Total
</div>

</div>
`,
texto:"Toda suma tiene dos números y un resultado.",
audio:"Hola amigo. Observa la suma dos más tres es igual a cinco. El primer número se llama primer sumando. Representa la cantidad que tenemos al inicio. El segundo número se llama segundo sumando. Representa la cantidad que vamos a agregar. El resultado se llama suma o total. Nos muestra cuántos elementos tenemos después de juntar las cantidades. Por ejemplo. Uno más uno es igual a dos. Dos más tres es igual a cinco. Cuatro más dos es igual a seis."
},

{
titulo:"Partes de una resta",
imagen:`
<div class="formula">
8 ➖ 3 = 5
</div>

<div class="partes-operacion">

<div>
⬆️<br>
Minuendo
</div>

<div>
⬆️<br>
Sustraendo
</div>

<div>
⬆️<br>
Resta 
o
diferencia
</div>

</div>
`,
texto:"La resta también tiene partes importantes.",
audio:"resta, Observa la resta ocho menos tres es igual a cinco. El primer número se llama minuendo. Es la cantidad inicial. El segundo número se llama sustraendo. Es la cantidad que vamos a quitar. El resultado se llama diferencia. Nos indica cuánto queda después de quitar elementos. Por ejemplo. Cinco menos uno es igual a cuatro. Seis menos dos es igual a cuatro. Ocho menos tres es igual a cinco."
},

{
titulo:"Partes de una multiplicación",
imagen:`
<div class="formula">
2 ✖️ 3 = 6
</div>

<div class="partes-operacion">

<div>
⬆️<br>
Factor
</div>

<div>
⬆️<br>
Factor
</div>

<div>
⬆️<br>
Producto
</div>

</div>
`,
texto:"Multiplicar es sumar varias veces.",
audio:"multiplicación. Observa la multiplicación dos por tres es igual a seis. Los números que se multiplican se llaman factores. El resultado se llama producto. Multiplicar significa repetir una cantidad varias veces. Por ejemplo. Dos por dos es igual a cuatro. Tres por dos es igual a seis. Cuatro por dos es igual a ocho."
},

{
titulo:"Partes de una división",
imagen:`
<div class="formula">
8 ➗ 2 = 4
</div>

<div class="partes-operacion">

<div>
⬆️<br>
Dividendo
</div>

<div>
⬆️<br>
Divisor
</div>

<div>
⬆️<br>
Cociente
</div>

</div>
`,
texto:"Dividir significa repartir cantidades.",
audio:"división. Observa la división ocho entre dos es igual a cuatro. El primer número se llama dividendo. Es la cantidad que vamos a repartir. El segundo número se llama divisor. Nos indica entre cuántas partes vamos a repartir. El resultado se llama cociente. Por ejemplo. Cuatro entre dos es igual a dos. Seis entre dos es igual a tres. Ocho entre dos es igual a cuatro."
}


];

let vozSabina = null;

function cargarVoces(){

const voces = speechSynthesis.getVoices();

vozSabina = voces.find(v =>
v.name.toLowerCase().includes("sabina")
);

}

speechSynthesis.onvoiceschanged = cargarVoces;

cargarVoces();

let actual = 0;

function mostrar(){

document.getElementById("titulo").innerHTML =
diapositivas[actual].titulo;

document.getElementById("imagen").innerHTML =
diapositivas[actual].imagen;

document.getElementById("texto").innerHTML =
diapositivas[actual].texto;

document.getElementById("contador").innerHTML =
(actual + 1) + " / " + diapositivas.length;

}

function siguiente(){

if(actual < diapositivas.length - 1){

actual++;
mostrar();

}else{

document.getElementById("titulo").innerHTML =
"🎉 ¡Felicidades!";

document.getElementById("imagen").innerHTML =
"🏆";

document.getElementById("texto").innerHTML =
"¡Completaste la Fase 1!";

document.getElementById("contador").innerHTML =
"Finalizado";

speechSynthesis.cancel();

const voces = speechSynthesis.getVoices();

const sabina = voces.find(v =>
v.name.toLowerCase().includes("sabina")
);

let voz = new SpeechSynthesisUtterance(
"¡Felicidades! Has terminado la primera etapa del aprendizaje. Ahora conoces qué son los números, los signos matemáticos, los números naturales, el conteo y los números pares e impares. Ya estás listo para continuar con la siguiente fase."
);

if(sabina){
voz.voice = sabina;
}

voz.lang = "es-MX";
voz.rate = 0.9;
voz.pitch = 1;

speechSynthesis.speak(voz);

let botonEscuchar = document.querySelector(".btn-responder");

if(botonEscuchar){
botonEscuchar.style.display = "none";
}

document.querySelector(".navegacion").innerHTML =
` <button onclick="repasar()"
class="btn-responder">
📖 Volver a repasar </button>

<button onclick="finalizarFase1()"
class="btn-responder">
🏠 Finalizar fase 1
volver al menú principal </button>
`;

}

}

function anterior(){

if(actual > 0){

actual--;
mostrar();

}

}

function hablar(){

speechSynthesis.cancel();

const voces = speechSynthesis.getVoices();

const sabina = voces.find(v =>
v.name.toLowerCase().includes("sabina")
);

let voz =
new SpeechSynthesisUtterance(
diapositivas[actual].audio
);

if(sabina){
voz.voice = sabina;
}

voz.lang = "es-MX";
voz.rate = 0.9;
voz.pitch = 1;

speechSynthesis.speak(voz);

}

function repasar(){

location.reload();

}

function finalizarFase1(){

localStorage.setItem("fase_actual", 2);

localStorage.setItem("mensaje_pendiente", "fase1");

window.location.href = "/home";

}

mostrar();
