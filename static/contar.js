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
let cantidad = 0;
let estrellas = 0;

let reconocimiento = null;
let escuchando = false;
let hablando = false;
let microfonoPermitido = false;


// =========================
// 🔊 VOZ IA PRO
// =========================
let vocesListas = false;

speechSynthesis.onvoiceschanged = () => {
    vocesListas = true;
};

function hablar(texto){

    if(!window.speechSynthesis) return;

    speechSynthesis.cancel();

    hablando = true;

    const ejecutar = () => {

        const msg =
            new SpeechSynthesisUtterance(texto);

        const voces =
            speechSynthesis.getVoices();

        // 🔥 VOZ SABINA
        const sabina = voces.find(v =>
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

        setTimeout(ejecutar, 300);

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

    reconocimiento =
        new SpeechRecognition();

    reconocimiento.lang = "es-MX";

    reconocimiento.continuous = false;

    reconocimiento.interimResults = false;

    reconocimiento.maxAlternatives = 10;


    // =========================
    // 🎤 RESULTADO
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

        textoFinal =
            textoFinal
            .toLowerCase()
            .trim();

        console.log("🗣️ Dijiste:", textoFinal);

        let numero =
            convertirTextoANumero(textoFinal);

        if(numero !== null){

            console.log("✅ Número:", numero);

            document.getElementById("respuesta").value =
                numero;

            reconocimiento.stop();

            setTimeout(() => {

                verificar();

            }, 250);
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

    } else {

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

    texto =
        texto
        .toLowerCase()
        .trim();

    texto = texto.replace(
        /(la respuesta es|respuesta|es|son|creo que es|yo digo|seria|sería)/g,
        ""
    ).trim();

    // 🔥 ERRORES COMUNES
    texto = texto
        .replace("tre", "tres")
        .replace("tree", "tres")
        .replace("nobe", "nueve")
        .replace("nuebe", "nueve")
        .replace("nuevee", "nueve")
        .replace("dosss", "dos");

    let directo =
        texto.match(/\d+/);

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
        "diez":10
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
// 🎲 GENERAR OBJETOS
// =========================
function generarObjetos() {

    let zona =
        document.getElementById("zona-objetos");

    zona.innerHTML = "";

    cantidad =
        Math.floor(Math.random() * 10) + 1;

    for (let i = 0; i < cantidad; i++) {

        zona.innerHTML += "🍎 ";
    }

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

    let user =
        parseInt(input, 10);

    let explicacion =
        document.getElementById("explicacion-error");

    // =========================
    // ✅ CORRECTO
    // =========================
    if (user === cantidad) {

        estrellas++;

        if (estrellas > 5){

            estrellas = 5;
        }

        document.getElementById("resultado").innerText =
            "🎉 ¡Correcto!";

        explicacion.innerText = "";

        sonidoCorrecto.currentTime = 0;

        sonidoCorrecto.play();

        hablar("Correcto");

        // ⭐ RACHA
        if (estrellas === 5) {

            sonidoRacha.currentTime = 0;

            sonidoRacha.play();

            setTimeout(() => {

                hablar(
                    "Increíble, llevas una racha perfecta"
                );

            }, 300);
        }

        actualizarEstrellas();

        setTimeout(() => {

            generarObjetos();

        }, 900);

    }


    // =========================
    // ❌ INCORRECTO
    // =========================
    else {

        estrellas = 0;

        document.getElementById("resultado").innerText =
            "😅 Intenta otra vez";

        let conteo = "";

        for (let i = 1; i <= cantidad; i++) {

            conteo += i + "️⃣ ";
        }

        explicacion.innerText =
`Observa:

Cuenta cada manzana una por una:

${"🍎 ".repeat(cantidad)}

Conteo:

${conteo}

Total = ${cantidad}`;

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

        texto +=
            (i < estrellas)
            ? "★"
            : "☆";
    }

    document.getElementById("estrellas").innerText =
        texto;
}


// =========================
// 🤖 MENSAJE IA
// =========================
let textoIA = `Vamos a aprender a contar.

Observa las manzanas.

Cuenta una por una:
1, 2, 3...

Contar es decir cuántos objetos hay.

Para contar:
1. Señala cada objeto
2. Di un número
3. No repitas ni saltes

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

    generarObjetos();

    actualizarEstrellas();
};


// =========================
// 🔊 DESBLOQUEAR AUDIO
// =========================
document.body.addEventListener("click", () => {

    speechSynthesis.resume();

}, { once: true });

// =========================
// 🏠 FINALIZAR FASE 2
// =========================
function finalizarFase2(){

    localStorage.setItem("mensaje_pendiente", "fase2");
    window.location.href = "/home";
}