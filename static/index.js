// =========================
// 📦 ESTADO DEL PROGRESO
// =========================
let faseActual = parseInt(localStorage.getItem("fase_actual")) || 1;

console.log("Fase actual:", faseActual);

// =========================
// 🤖 MENSAJES
// =========================
let mensajeCompleto = [];

let mensajePendiente =
localStorage.getItem("mensaje_pendiente");

// =========================
// 🎉 FELICITACIÓN FASE 1
// =========================
if(mensajePendiente === "fase1"){

mensajeCompleto = [

"¡Felicidades!",

"Has completado correctamente la Fase 1: Mundo de los Números.",

"Ahora ya conoces los conceptos básicos de los números.",

"Puedes continuar con la Fase 2: Aprender a Contar.",

"Presiona el botón Aprender a Contar para continuar."

];

localStorage.removeItem("mensaje_pendiente");

}

// =========================
// 🎉 FELICITACIÓN FASE 2
// =========================
else if(mensajePendiente === "fase2"){

mensajeCompleto = [

"¡Excelente trabajo!",

"Has completado correctamente la Fase 2: Aprender a Contar.",

"Ahora sabes identificar cantidades y contar objetos.",

"Has terminado todas las fases disponibles del programa.",

"Muchas felicidades por tu esfuerzo y aprendizaje.",

"Puedes pasar a la fase 3 donde encontraras operaciones como suma, resta, multiplicacion y division, con eso finalizarias el aprendizaje de matematicas."

];

localStorage.removeItem("mensaje_pendiente");

}

// =========================
// 👋 BIENVENIDA NORMAL
// =========================
else{

mensajeCompleto = [

"Hola estudiante, mi nombre es Jarvis.",

"Bienvenido al Programa de Matemáticas.",

"Hoy comenzarás con la Fase 1: Mundo de los Números.",

"Aquí aprenderás a identificar números y su significado.",

"Cuando termines podrás avanzar a la siguiente fase.",

"Presiona el botón correspondiente para comenzar tu aventura."

];

}

// =========================
// 🔊 VOZ PRO (SIN ROMPER)
// =========================
let vocesListas = false;

speechSynthesis.onvoiceschanged = () => {
    vocesListas = true;
};

function hablar(texto, callback){

    if(!window.speechSynthesis) return;

    const ejecutar = () => {

        const msg = new SpeechSynthesisUtterance(texto);
        const voces = speechSynthesis.getVoices();

        const sabina = voces.find(v =>
            v.name.toLowerCase().includes("sabina")
        );

        msg.voice =
            sabina ||
            voces.find(v =>
                v.lang.toLowerCase().includes("es")
            ) ||
            voces[0];

        msg.rate = 0.9;
        msg.pitch = 1;

        msg.onend = () => {
            if(callback) callback();
        };

        speechSynthesis.speak(msg);
    };

    if(!vocesListas){

        setTimeout(ejecutar, 500);

    } else {

        ejecutar();
    }
}

// =========================
// ✍️ ESCRIBIR + HABLAR
// =========================
function escribirYHablarPro() {

    let contenedor =
        document.getElementById("asistente");

    contenedor.innerHTML = "";

    let i = 0;

    function siguienteMensaje() {

        if (i >= mensajeCompleto.length) {
            return;
        }

        let texto = mensajeCompleto[i];

        let parrafo =
            document.createElement("p");

        contenedor.appendChild(parrafo);

        let j = 0;

        function escribir() {

            if (j < texto.length) {

                parrafo.innerHTML +=
                    texto.charAt(j);

                j++;

                setTimeout(escribir, 25);

            } else {

                hablar(texto, () => {

                    i++;

                    setTimeout(
                        siguienteMensaje,
                        600
                    );

                });

            }
        }

        escribir();
    }

    siguienteMensaje();
}

// =========================
// 🚀 INICIO
// =========================
window.onload = function () {

    escribirYHablarPro();

};

// =========================
// 🔊 DESBLOQUEO AUDIO
// =========================
document.body.addEventListener("click", () => {

    speechSynthesis.resume();

}, { once: true });