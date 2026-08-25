// ================================
// CONTADOR DE DIAS
// ================================

const startDate = new Date("2025-10-10T00:00:00");
const now = new Date();

document.getElementById("days").textContent =
  Math.floor((now - startDate) / 86400000);


// ================================
// MÚSICA
// ================================

const music = document.getElementById("backgroundMusic");

music.volume = 0.45;

function startMusic() {
  if (!music.paused) return;

  music.play().catch(() => {
    console.log("O navegador bloqueou o autoplay. A música começará na primeira interação.");
  });
}

// Tenta iniciar automaticamente ao abrir o site
startMusic();

// Caso o navegador bloqueie o autoplay,
// a música inicia na primeira interação da pessoa.
["click", "touchstart", "keydown"].forEach(eventName => {
  document.addEventListener(eventName, () => {
    startMusic();
  }, {
    once: true,
    passive: true
  });
});


// ================================
// BOTÃO "DESCOBRIR NOSSA HISTÓRIA"
// ================================

// ================================
// BOTÃO "DESCOBRIR NOSSA HISTÓRIA"
// ================================

const startButton = document.getElementById("startButton");

startButton.addEventListener("click", () => {
  const story = document.getElementById("story");

  // Inicia a música
  startMusic();

  // Evita vários cliques
  startButton.disabled = true;

  // Mostra a história, mas ainda invisível
  story.classList.remove("hidden");
  story.classList.add("preparing");

  // Libera a rolagem
  document.body.classList.remove("intro-active");

  // Espera o navegador atualizar o layout
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {

      // Desce suavemente até o início da história
      story.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      // Depois faz a história aparecer suavemente
      setTimeout(() => {
        story.classList.remove("preparing");
      }, 350);

    });
  });
});


// ================================
// GALERIA DE FOTOS
// ================================

const photos = [
  "fotos/foto1.jpg",
  "fotos/foto2.jpeg",
  "fotos/foto3.jpeg",
  "fotos/foto4.jpeg",
  "fotos/foto5.jpeg",
  "fotos/foto6.jpeg",
  "fotos/foto7.jpeg",
  "fotos/foto8.jpeg",
  "fotos/foto9.jpeg",
  "fotos/foto10.jpeg",
  "fotos/foto11.jpeg",
  "fotos/foto12.jpeg"
];

const track = document.getElementById("galleryTrack");
const dots = document.getElementById("galleryDots");
const viewport = document.getElementById("galleryViewport");
const prev = document.getElementById("prevPhoto");
const next = document.getElementById("nextPhoto");

let current = 0;
let startX = 0;
let dragging = false;
let deltaX = 0;


// Cria as fotos da galeria
photos.forEach((src, index) => {

  const slide = document.createElement("div");
  slide.className = "gallery-slide";

  const img = document.createElement("img");

  img.src = src;

  img.alt = `Lucas e Mayara - Foto ${index + 1}`;

  // Caso alguma foto não seja encontrada
  img.onerror = () => {
    console.error(`Não foi possível carregar a imagem: ${src}`);
  };

  slide.appendChild(img);

  track.appendChild(slide);


  // Cria os indicadores da galeria
  if (photos.length > 1) {

    const dot = document.createElement("button");

    dot.className = "gallery-dot";

    dot.setAttribute(
      "aria-label",
      `Ir para foto ${index + 1}`
    );

    dot.addEventListener("click", () => {
      goTo(index);
    });

    dots.appendChild(dot);

  }

});


// ================================
// TROCAR DE FOTO
// ================================

function goTo(index) {

  current = Math.max(
    0,
    Math.min(index, photos.length - 1)
  );

  track.style.transform =
    `translateX(-${current * 100}%)`;


  // Atualiza os indicadores
  [...dots.children].forEach((dot, indexDot) => {

    dot.classList.toggle(
      "active",
      indexDot === current
    );

  });

}


// ================================
// SETAS DA GALERIA
// ================================

if (photos.length <= 1) {

  prev.style.display = "none";

  next.style.display = "none";

  document.querySelector(".gallery-hint").textContent =
    "Adicione mais fotos na pasta /fotos ❤️";

} else {

  // Inicia na primeira foto
  goTo(0);


  // Foto anterior
  prev.addEventListener("click", () => {

    goTo(current - 1);

  });


  // Próxima foto
  next.addEventListener("click", () => {

    goTo(current + 1);

  });

}


// ================================
// ARRASTAR AS FOTOS
// ================================

function pointerStart(x) {

  if (photos.length <= 1) return;

  dragging = true;

  startX = x;

  deltaX = 0;

  viewport.classList.add("dragging");

  // Remove temporariamente a animação
  track.style.transition = "none";

}


function pointerMove(x) {

  if (!dragging) return;

  deltaX = x - startX;

  track.style.transform =
    `translateX(calc(-${current * 100}% + ${deltaX}px))`;

}


function pointerEnd() {

  if (!dragging) return;

  dragging = false;

  viewport.classList.remove("dragging");

  // Volta a animação
  track.style.transition = "";


  const threshold = Math.min(
    100,
    viewport.clientWidth * 0.18
  );


  // Arrastou para a esquerda
  if (deltaX < -threshold) {

    goTo(current + 1);

  }

  // Arrastou para a direita
  else if (deltaX > threshold) {

    goTo(current - 1);

  }

  // Não arrastou o suficiente
  else {

    goTo(current);

  }

}


// Início do arraste
viewport.addEventListener("pointerdown", event => {

  viewport.setPointerCapture(event.pointerId);

  pointerStart(event.clientX);

});


// Durante o arraste
viewport.addEventListener("pointermove", event => {

  pointerMove(event.clientX);

});


// Final do arraste
viewport.addEventListener(
  "pointerup",
  pointerEnd
);

viewport.addEventListener(
  "pointercancel",
  pointerEnd
);


// ================================
// CORAÇÕES SUBINDO
// ================================

function createHeart() {

  const heart = document.createElement("span");

  heart.className = "heart";

  heart.textContent =
    Math.random() > 0.5
      ? "❤"
      : "♥";


  heart.style.left =
    Math.random() * 100 + "vw";


  heart.style.fontSize =
    (14 + Math.random() * 24) + "px";


  heart.style.animationDuration =
    (7 + Math.random() * 8) + "s";


  document
    .getElementById("hearts")
    .appendChild(heart);


  setTimeout(() => {

    heart.remove();

  }, 15000);

}


// Cria um coração periodicamente
setInterval(createHeart, 1100);