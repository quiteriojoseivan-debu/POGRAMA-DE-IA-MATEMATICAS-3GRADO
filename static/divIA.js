// =========================
// 🔊 SONIDOS
// =========================
const sonidoCorrecto = new Audio("/static/sonidos/correcto.wav");
const sonidoError = new Audio("/static/sonidos/error.wav");
const sonidoRacha = new Audio("/static/sonidos/racha.wav");

sonidoCorrecto.volume = 0.5;
sonidoError.volume = 0.5;
sonidoRacha.volume = 0.6;


// =========================
// 🎮 VARIABLES
// =========================
let num1, num2;

let estrellas = 0;

let reconocimiento = null;

let escuchando = false;

let hablando = false;

let microfonoPermitido = false;


// =========================
// 🔊 VOZ IA
// =========================
let vocesListas = false;

speechSynthesis.onvoiceschanged = () => {

    vocesListas = true;
};

function hablar(texto){

    if(!window.speechSynthesis) return;

    // 🔥 DETENER VOZ ANTERIOR
    speechSynthesis.cancel();

    hablando = true;

    const ejecutar = () => {

        const msg =
            new SpeechSynthesisUtterance(texto);

        const voces =
            speechSynthesis.getVoices();

        // 🔥 VOZ SABINA
        const sabina =
            voces.find(v =>
                v.name.toLowerCase().includes("sabina")
            );

        msg.voice =
            sabina ||
            voces.find(v =>
                v.lang.toLowerCase().includes("es")
            ) ||
            voces[0];

        msg.rate = 0.92;

        msg.pitch = 1;

        msg.volume = 1;

        msg.onend = () => {

            hablando = false;
        };

        speechSynthesis.speak(msg);
    };

    if(!vocesListas){

        setTimeout(ejecutar, 400);

    } else {

        ejecutar();
    }
}


// =========================
// 🎤 INICIAR VOZ
// =========================
function iniciarVoz(){

    if(escuchando) return;

    if(hablando){

        speechSynthesis.cancel();

        hablando = false;
    }

    iniciarReconocimiento();
}


// =========================
// 🎤 RECONOCIMIENTO
// =========================
function iniciarReconocimiento(){

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if(!SpeechRecognition){

        alert("Tu navegador no soporta reconocimiento 😢");

        return;
    }

    // 🔥 LIMPIAR MICRO ANTERIOR
    if(reconocimiento){

        try{

            reconocimiento.abort();

        } catch(e){}

        reconocimiento = null;
    }

    escuchando = true;

    const btn =
        document.querySelector(".btn-micro");

    if(btn){

        btn.classList.add("activo");
    }

    reconocimiento = new SpeechRecognition();

    reconocimiento.lang = "es-MX";

    reconocimiento.continuous = true;

    reconocimiento.interimResults = true;

    reconocimiento.maxAlternatives = 5;


    // =========================
    // 🎤 INICIO
    // =========================
    reconocimiento.onstart = function(){

        console.log("🎤 Escuchando...");
    };


    // =========================
    // 🗣️ RESULTADO
    // =========================
    reconocimiento.onresult = function(event){

        let textoFinal = "";

        for(
            let i = event.resultIndex;
            i < event.results.length;
            i++
        ){

            textoFinal +=
                event.results[i][0].transcript + " ";
        }

        textoFinal = textoFinal
            .toLowerCase()
            .trim();

        console.log("🗣️ Dijiste:", textoFinal);

        let numero =
            convertirTextoANumero(textoFinal);

        if(numero !== null){

            document.getElementById("respuesta").value =
                numero;

            reconocimiento.stop();

            setTimeout(() => {

                verificar();

            }, 300);
        }
    };


    // =========================
    // ❌ ERROR
    // =========================
    reconocimiento.onerror = function(e){

        console.log("❌ Error voz:", e.error);

        if(
            e.error !== "aborted" &&
            e.error !== "no-speech"
        ){

            hablar("No pude escucharte");
        }

        escuchando = false;

        if(btn){

            btn.classList.remove("activo");
        }
    };


    // =========================
    // 🔚 FINALIZA
    // =========================
    reconocimiento.onend = function(){

        console.log("🎤 Micrófono apagado");

        escuchando = false;

        if(btn){

            btn.classList.remove("activo");
        }

        reconocimiento = null;
    };


    // =========================
    // 🎤 PERMISO SOLO 1 VEZ
    // =========================
    if(!microfonoPermitido){

        navigator.mediaDevices.getUserMedia({
            audio:true
        })

        .then(() => {

            microfonoPermitido = true;

            console.log("🎤 Permiso concedido");

            setTimeout(() => {

                if(reconocimiento){

                    reconocimiento.start();
                }

            }, 300);
        })

        .catch(err => {

            console.log(err);

            alert("Debes permitir el micrófono 😢");

            escuchando = false;

            if(btn){

                btn.classList.remove("activo");
            }
        });

    }
    else{

        setTimeout(() => {

            if(reconocimiento){

                reconocimiento.start();
            }

        }, 300);
    }
}


// =========================
// 🔢 TEXTO → NÚMERO
// =========================
function convertirTextoANumero(texto){

    texto = texto
        .toLowerCase()
        .trim();

    texto = texto.replace(
        /(la respuesta es|respuesta|es|son|creo que es|yo digo|seria|sería)/g,
        ""
    ).trim();

    // 🔥 MEJORAR DETECCIÓN
    texto = texto
        .replace("tre", "tres")
        .replace("nuebe", "nueve")
        .replace("nu eve", "nueve")
        .replace("treeees", "tres");

    let directo = texto.match(/\d+/);

    if(directo){

        return parseInt(directo[0]);
    }

    const mapa = {

        "cero":0,
        "uno":1,
        "un":1,
        "dos":2,
        "tres":3,
        "cuatro":4,
        "cinco":5,
        "seis":6,
        "siete":7,
        "ocho":8,
        "nueve":9,

        "diez":10,
        "once":11,
        "doce":12,
        "trece":13,
        "catorce":14,
        "quince":15,
        "dieciseis":16,
        "dieciséis":16,
        "diecisiete":17,
        "dieciocho":18,
        "diecinueve":19,

        "veinte":20,
        "treinta":30,
        "cuarenta":40,
        "cincuenta":50,
        "sesenta":60,
        "setenta":70,
        "ochenta":80,
        "noventa":90,
        "cien":100
    };

    if(mapa[texto] !== undefined){

        return mapa[texto];
    }

    for(let palabra in mapa){

        if(texto.includes(palabra)){

            return mapa[palabra];
        }
    }

    return null;
}


// =========================
// 🎲 GENERAR EJERCICIO
// =========================
function generarEjercicio() {

    // 🔥 EVITAR DECIMALES
    num2 = Math.floor(Math.random() * 9) + 1;

    let resultado =
        Math.floor(Math.random() * 10);

    num1 = num2 * resultado;

    document.getElementById("pregunta").innerText =
        num1 + " ÷ " + num2 + " = ?";

    document.getElementById("resultado").innerText = "";

    document.getElementById("respuesta").value = "";

    document.getElementById("explicacion-error").innerText = "";
}


// =========================
// ✅ VERIFICAR RESPUESTA
// =========================
function verificar() {

    let input =
        document.getElementById("respuesta").value;

    if (input === "") {

        document.getElementById("resultado").innerText =
            "Escribe un número";

        hablar("Escribe o di un número");

        return;
    }

    let user = parseInt(input);

    let correcto = num1 / num2;

    let explicacion =
        document.getElementById("explicacion-error");


    // =========================
    // ✅ CORRECTO
    // =========================
    if (user === correcto) {

        estrellas++;

        if (estrellas > 5){

            estrellas = 5;
        }

        document.getElementById("resultado").innerText =
            "¡Correcto!";

        explicacion.innerText = "";

        sonidoCorrecto.currentTime = 0;

        sonidoCorrecto.play();

        hablar("Correcto");

        // ⭐ RACHA
        if (estrellas === 5) {

            sonidoRacha.currentTime = 0;

            sonidoRacha.play();

            hablar(
                "Increíble, llevas una racha perfecta"
            );
        }

        actualizarEstrellas();

        setTimeout(() => {

            generarEjercicio();

        }, 800);

    }


    // =========================
    // ❌ INCORRECTO
    // =========================
    else {

        estrellas = 0;

        document.getElementById("resultado").innerText =
            "Intenta otra vez";

        let grupos = "";

        for(let i = 0; i < num2; i++){

            grupos +=
                "🍎".repeat(correcto) + " ";
        }

        explicacion.innerText =
`Observa:

Tienes ${num1} manzanas.

Debes repartirlas
en ${num2} grupos iguales.

Así queda:

${grupos}

Cada grupo tiene:

${correcto} manzanas`;

        sonidoError.currentTime = 0;

        sonidoError.play();

        hablar("Intenta otra vez");

        actualizarEstrellas();
    }
}


// =========================
// ⭐ ESTRELLAS
// =========================
function actualizarEstrellas() {

    let texto = "";

    for (let i = 0; i < 5; i++) {

        texto += (i < estrellas)
            ? "★"
            : "☆";
    }

    document.getElementById("estrellas").innerText =
        texto;
}


// =========================
// 🤖 MENSAJE IA
// =========================
let textoIA = `Vamos a aprender a dividir.

Tengo 6 manzanas.

Si las reparto en
2 grupos iguales,

cada grupo tiene
3 manzanas.

Dividir significa repartir
en partes iguales.

Para dividir:

1. Observa los números

2. Reparte en grupos

3. Cuenta cuánto recibe
cada grupo

Ahora intenta los ejercicios.`;


// =========================
// ✍️ ESCRIBIR + HABLAR
// =========================
function escribirYHablar() {

    let elemento =
        document.getElementById("asistente");

    if(!elemento) return;

    elemento.innerHTML = "";

    let i = 0;

    function escribir() {

        if (i < textoIA.length) {

            elemento.innerHTML +=
                textoIA.charAt(i);

            i++;

            setTimeout(escribir, 20);

        }
        else {

            hablar(textoIA);
        }
    }

    escribir();
}


// =========================
// 🚀 INICIO
// =========================
window.onload = function () {

    escribirYHablar();

    generarEjercicio();

    actualizarEstrellas();
};


// =========================
// 🔊 DESBLOQUEAR AUDIO
// =========================
document.body.addEventListener("click", () => {

    speechSynthesis.resume();

}, { once: true });