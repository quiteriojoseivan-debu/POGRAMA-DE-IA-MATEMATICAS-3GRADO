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

let respuestaProcesada = false;


// =========================
// 🔊 VOZ IA
// =========================
speechSynthesis.onvoiceschanged = () => {};

function hablar(texto){

    if(!window.speechSynthesis) return;

    speechSynthesis.cancel();

    hablando = true;

    const msg =
        new SpeechSynthesisUtterance(texto);

    const voces =
        speechSynthesis.getVoices();

    // 🔥 VOZ SABINA
    const sabina =
        voces.find(v =>
            v.name.toLowerCase().includes("sabina")
        );

    const vozEspanol =
        voces.find(v =>
            v.lang.toLowerCase().includes("es")
        );

    msg.voice =
        sabina ||
        vozEspanol ||
        voces[0];

    msg.rate = 0.95;

    msg.pitch = 1;

    msg.volume = 1;

    msg.onend = () => {

        hablando = false;
    };

    speechSynthesis.speak(msg);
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

    if(reconocimiento){

        try{
            reconocimiento.abort();
        }
        catch(e){}

        reconocimiento = null;
    }

    escuchando = true;

    respuestaProcesada = false;

    const btn =
        document.querySelector(".btn-micro");

    if(btn){

        btn.classList.add("activo");
    }

    reconocimiento = new SpeechRecognition();

    reconocimiento.lang = "es-MX";

    reconocimiento.continuous = false;

    reconocimiento.interimResults = false;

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

        if(respuestaProcesada) return;

        let textoFinal =
            event.results[0][0].transcript
            .toLowerCase()
            .trim();

        console.log("🗣️ Dijiste:", textoFinal);

        let numero =
            convertirTextoANumero(textoFinal);

        if(numero !== null){

            respuestaProcesada = true;

            document.getElementById("respuesta").value =
                numero;

            reconocimiento.stop();

            setTimeout(() => {

                verificar();

            }, 200);
        }
        else{

            hablar("No entendí el número");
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
    // 🎤 PERMISO
    // =========================
    if(!microfonoPermitido){

        navigator.mediaDevices.getUserMedia({
            audio:true
        })

        .then(() => {

            microfonoPermitido = true;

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

    let directo = texto.match(/\d+/);

    if(directo){

        return parseInt(directo[0]);
    }

    const mapa = {

        "cero":0,
        "uno":1,
        "un":1,
        "dos":2,
        "tres, Tres":3,
        "cuatro":4,
        "cinco":5,
        "seis":6,
        "siete":7,
        "ocho":8,
        "nueve, Nueve":9,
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
        "veinte":20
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

    num1 = Math.floor(Math.random() * 10);

    num2 = Math.floor(Math.random() * 10);

    // 🔥 EVITAR NEGATIVOS
    if (num2 > num1) {

        let temp = num1;

        num1 = num2;

        num2 = temp;
    }

    document.getElementById("pregunta").innerText =
        num1 + " - " + num2 + " = ?";

    document.getElementById("resultado").innerText = "";

    document.getElementById("respuesta").value = "";

    document.getElementById("explicacion-error").innerText = "";
}


// =========================
// ✅ VERIFICAR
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

    let correcto = num1 - num2;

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

        sonidoCorrecto.pause();
        sonidoCorrecto.currentTime = 0;
        sonidoCorrecto.play();

        hablar("Correcto");

        if (estrellas === 5) {

            sonidoRacha.pause();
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

        let todas = "🍎".repeat(num1);

        let quitadas = "❌".repeat(num2);

        let restantes = "🍎".repeat(correcto);

        explicacion.innerText =
`Observa:

Tienes ${num1} manzanas.

${todas}

Quitamos ${num2} manzanas:

${quitadas}

Te quedan:

${restantes}

Total = ${correcto} manzanas`;

        sonidoError.pause();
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
let textoIA = `Vamos a aprender a restar.

Tengo 5 manzanas.
Si quito 2 manzanas,
me quedan 3.

Restar significa quitar.

Para restar:
1. Observa los números
2. Quita la cantidad
3. Cuenta lo que queda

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