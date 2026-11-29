// Opening arrow animation: replay cleanly whenever the welcome scene is revisited.
const arrowStage = document.getElementById("arrowHeartStage");
let openingAnimationTimer;

function playOpeningAnimation() {
  if (!arrowStage) return;
  window.clearTimeout(openingAnimationTimer);
  arrowStage.classList.remove("shoot");
  void arrowStage.getBoundingClientRect();
  openingAnimationTimer = window.setTimeout(() => {
    arrowStage.classList.add("shoot");
  }, 450);
}

playOpeningAnimation();
const config = window.SURPRISE_CONFIG;

if (!config) {
  console.error("config.js was not loaded!");
} else {
  // Populate all configured text
  document.querySelectorAll("[data-config]").forEach(element => {
    const key = element.dataset.config;
    if (config[key] !== undefined) {
      element.textContent = config[key];
    }
  });

  // Update browser tab title
  document.title = config.pageTitle || "A Little Surprise";

  // Personalize names in messages
  function personalize(text) {
    return String(text)
      .replaceAll("{sender}", config.senderName || "Your person")
      .replaceAll("{receiver}", config.receiverName || "you");
  }

  // Scene navigation
  const scenes = [...document.querySelectorAll(".scene")];

  function showScene(id) {
    scenes.forEach(scene => {
      scene.classList.toggle("active", scene.id === id);
    });

    if (id === "welcome") playOpeningAnimation();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Start the background song on the visitor's first deliberate action.
  // This avoids browser autoplay restrictions without adding a blocking welcome overlay.
  const backgroundMusic = document.getElementById("backgroundMusic");
  let musicStarted = false;

  async function startBackgroundMusic() {
    if (!backgroundMusic || musicStarted) return;
    backgroundMusic.volume = 0.42;
    try {
      await backgroundMusic.play();
      musicStarted = true;
    } catch (error) {
      console.warn("Background music could not start. It can be retried on the next interaction.", error);
    }
  }

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.next === "tree") startBackgroundMusic();
      showScene(button.dataset.next);
    });
  });

  document.getElementById("restart").addEventListener("click", () => {
    showScene("welcome");
  });

  // Gift box opening
  const giftBox = document.getElementById("openGiftBox");
  const giftBoxHint = document.getElementById("giftBoxHint");
  const afterGiftBox = document.getElementById("afterGiftBox");

  giftBox.addEventListener("click", () => {
    if (giftBox.classList.contains("open")) return;
    giftBox.classList.add("open");
    giftBox.setAttribute("aria-expanded", "true");
    giftBoxHint.textContent = `A little surprise, just for ${config.receiverName || "you"} ♥`;
    afterGiftBox.classList.remove("hidden");
  });

  // Build a dense canopy of tiny hearts, matching the reference screenshot.
  const svgNS = "http://www.w3.org/2000/svg";
  const blossoms = document.getElementById("blossoms");
  const heartColors = ["#f5a6c4", "#ed78a5", "#d94f87", "#ffbfd2", "#f6c1a8", "#f4d17c", "#ffe6a6", "#c978a5"];

  // Scatter hundreds of small hearts inside a mathematical heart silhouette.
  let placedHearts = 0;
  let attempts = 0;
  while (placedHearts < 285 && attempts < 5000) {
    attempts++;
    const x = 210 + (Math.random() * 2 - 1) * 116;
    const y = 145 + (Math.random() * 2 - 1) * 102;
    const nx = (x - 210) / 105;
    const ny = -(y - 145) / 92;
    const shape = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * ny * ny * ny;
    if (shape > 0 || y < 43 || y > 247) continue;

    const heart = document.createElementNS(svgNS, "text");
    heart.setAttribute("x", x.toFixed(1));
    heart.setAttribute("y", y.toFixed(1));
    heart.setAttribute("text-anchor", "middle");
    heart.setAttribute("dominant-baseline", "central");
    heart.setAttribute("class", "tree-love-symbol");
    heart.textContent = "♥";
    heart.style.fontSize = `${12 + Math.random() * 12}px`;
    heart.style.fill = heartColors[Math.floor(Math.random() * heartColors.length)];
    heart.style.animationDelay = `${Math.random() * 3.5}s`;
    heart.style.animationDuration = `${2.8 + Math.random() * 2.8}s`;
    blossoms.appendChild(heart);
    placedHearts++;
  }

  // A few tiny hearts drift around the canopy, like the reference.
  for (let i = 0; i < 14; i++) {
    const heart = document.createElementNS(svgNS, "text");
    heart.setAttribute("x", 45 + Math.random() * 330);
    heart.setAttribute("y", 55 + Math.random() * 190);
    heart.setAttribute("text-anchor", "middle");
    heart.setAttribute("class", "tree-floating-heart");
    heart.textContent = "♥";
    heart.style.fontSize = `${11 + Math.random() * 10}px`;
    heart.style.fill = heartColors[Math.floor(Math.random() * heartColors.length)];
    heart.style.animationDelay = `${Math.random() * 4}s`;
    blossoms.appendChild(heart);
  }

  // Create a continuous rain of romantic red and pink roses
  const roseField = document.getElementById("roseField");
  const roseSymbols = ["🌹", "🌹", "🌸", "🥀"];

  for (let i = 0; i < 48; i++) {
    const rose = document.createElement("span");

    rose.className = "rose";
    rose.textContent = roseSymbols[i % roseSymbols.length];
    rose.style.left = `${Math.random() * 100}%`;
    rose.style.animationDuration = `${5.5 + Math.random() * 5.5}s`;
    rose.style.animationDelay = `${-Math.random() * 11}s`;
    rose.style.fontSize = `${1.15 + Math.random() * 1.15}rem`;

    roseField.appendChild(rose);
  }

  // Dynamic photo gallery
  const gallery = document.getElementById("galleryGrid");

  gallery.innerHTML = "";

  (config.photos || []).forEach((photo, index) => {
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");

    image.src = photo.src;
    image.alt = photo.alt || `Memory ${index + 1}`;
    image.loading = "lazy";

    image.onerror = () => {
      image.alt = "Photo not found: " + photo.src;
      image.style.background = "#f3dce3";
    };

    caption.textContent = photo.caption || "A beautiful memory";

    figure.appendChild(image);
    figure.appendChild(caption);
    gallery.appendChild(figure);
  });

  // Personal letter
  const letter = document.getElementById("letterContent");

  letter.innerHTML = "";

  const greeting = document.createElement("p");
  greeting.textContent = personalize(config.letterGreeting || "Dear you,");
  letter.appendChild(greeting);

  (config.letterParagraphs || []).forEach(message => {
    const paragraph = document.createElement("p");
    paragraph.textContent = personalize(message);
    letter.appendChild(paragraph);
  });

  const closing = document.createElement("p");
  closing.textContent =
    personalize(config.letterClosing || "With love,") + " ";

  const signature = document.createElement("strong");
  signature.textContent = personalize(config.letterSignature || "{sender} ♥");

  closing.appendChild(document.createElement("br"));
  closing.appendChild(signature);
  letter.appendChild(closing);

  // Envelope opening
  const envelope = document.getElementById("openEnvelope");
  const envelopeHint = document.getElementById("envelopeHint");
  const afterEnvelope = document.getElementById("afterEnvelope");

  envelope.addEventListener("click", () => {
    envelope.classList.add("open");
    envelopeHint.textContent = `A little love, folded just for ${config.receiverName || "you"} ♥`;
    afterEnvelope.classList.remove("hidden");
  });

  // Door opening
  const door = document.getElementById("doorButton");

  door.addEventListener("click", () => {
    door.classList.add("open");

    document.getElementById("doorHint").textContent =
      "Surprise! A little something special awaits ♥";

    document.getElementById("afterDoor").classList.remove("hidden");
  });

  // Voice note
  const audio = document.getElementById("voiceNote");

  audio.src = config.voiceFile || "assets/voice/voice-note.mp3";

  audio.addEventListener("error", () => {
    console.warn("Voice recording could not be loaded. Check the audio file path.");
  });

  console.log("Surprise website initialized successfully!");
}
