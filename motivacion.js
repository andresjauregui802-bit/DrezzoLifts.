const videos = document.querySelectorAll(".reels-container video");

videos.forEach(video => {
    video.addEventListener("mouseenter", () => {
        video.play();
    });

    video.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
    });
});
const frases = [
    "La disciplina te llevará donde la motivación no alcanza",
    "Nadie va a entrenar por ti",
    "Hazlo cansado, pero hazlo", 
    "El progreso no se negocia",
    "La constancia es la verdadera genética",
    "Entrena aunque no tengas ganas",
    "El éxito es la suma de pequeños esfuerzos repetidos día tras día",
    "Si no te esfuerzas hasta el máximo, ¿cómo sabrás dónde está tu límite?",
    "La persistencia es el camino al éxito",
    "No se trata de tener tiempo, se trata de hacer tiempo"
];

function nuevaFrase() {
    const random = Math.floor(Math.random() * frases.length);
    document.getElementById("frase").innerText = frases[random];
}

function entreneHoy() {
    localStorage.setItem("entrene", "sí");
    document.getElementById("contadorTexto").innerText =
        "🔥 Bien hecho. La disciplina suma.";
}

// Cargar estado
if (localStorage.getItem("entrene") === "sí") {
    document.getElementById("contadorTexto").innerText =
        "🔥 Ya entrenaste hoy. Sigue así.";
}

nuevaFrase();
