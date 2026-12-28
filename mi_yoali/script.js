const music = document.getElementById('bg-music');
const btn = document.getElementById('music-btn');
music.volume = 0.5; // Volumen al 50%

btn.addEventListener('click', () => {
  if (music.paused) {
    music.play();
    btn.textContent = 'Pause 💗';
  } else {
    music.pause();
    btn.textContent = 'Play 💗';
  }
});

// Fecha objetivo: 1 de enero de 2027 a las 00:00:00 (hora local)
const fechaObjetivo = new Date("2027-01-01T00:00:00").getTime();

const bloqueo = document.getElementById("bloqueo-ano-nuevo");
const contenido = document.getElementById("contenido-ano-nuevo");
const contador = document.getElementById("contador-2027");

function actualizarContador() {
  const ahora = new Date().getTime();
  const diferencia = fechaObjetivo - ahora;

  if (diferencia <= 0) {
    // Ya es 2027: oculta el bloqueo y muestra la nota
    bloqueo.style.display = "none";
    contenido.style.display = "block";
    clearInterval(intervalo);
    return;
  }

  // Calcula días, horas, minutos y segundos restantes
  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
  const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

  contador.textContent = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
}

const intervalo = setInterval(actualizarContador, 1000);
actualizarContador();