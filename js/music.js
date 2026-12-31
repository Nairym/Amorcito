const musicButton = document.querySelector("#musicButton");
const backgroundMusic = document.querySelector("#backgroundMusic");

// Cuando tengas una canción autorizada para usar, coloca el archivo en
// assets/music/ y asigna aquí su ruta, por ejemplo:
// backgroundMusic.src = "assets/music/mi-cancion.mp3";

musicButton?.addEventListener("click", async () => {
  if (!backgroundMusic.src) {
    musicButton.querySelector("span").textContent = "Añade una canción";
    return;
  }

  try {
    if (backgroundMusic.paused) {
      await backgroundMusic.play();
      musicButton.setAttribute("aria-pressed", "true");
      musicButton.querySelector("span").textContent = "Pausar";
    } else {
      backgroundMusic.pause();
      musicButton.setAttribute("aria-pressed", "false");
      musicButton.querySelector("span").textContent = "Música";
    }
  } catch {
    musicButton.querySelector("span").textContent = "No disponible";
  }
});
