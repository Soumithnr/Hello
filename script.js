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

  // Create heart-shaped tree blossoms
  const svgNS = "http://www.w3.org/2000/svg";
  const blossoms = document.getElementById("blossoms");

  for (let i = 0; i < 75; i++) {
    const angle = i * 2.399;
    const radius = 35 + Math.sqrt(i) * 15;

    const x = 210 + Math.cos(angle) * radius * 0.95;
    const y = 145 + Math.sin(angle) * radius * 0.65;

    if (y < 45 || y > 240) continue;

    const flower = document.createElementNS(svgNS, "circle");

    flower.setAttribute("cx", x);
    flower.setAttribute("cy", y);
    flower.setAttribute("r", 4 + Math.random() * 5);
    flower.setAttribute("fill", ["#e99bb0", "#f5bfd0", "#d77d9a", "#fff0f3"][i % 4]);
    flower.style.animationDelay = `${Math.random() * 2}s`;

    blossoms.appendChild(flower);
  }

  // Add little love symbols throughout the tree canopy, appearing one by one.
  const treeHeartPositions = [
    [145, 91], [181, 73], [220, 78], [258, 91], [291, 119],
    [278, 154], [247, 181], [211, 198], [174, 185], [139, 160],
    [119, 127], [164, 126], [205, 111], [247, 132], [185, 154],
    [225, 164], [154, 145], [270, 178], [196, 88], [300, 145]
  ];

  treeHeartPositions.forEach(([x, y], index) => {
    const heart = document.createElementNS(svgNS, "text");
    heart.setAttribute("x", x);
    heart.setAttribute("y", y);
    heart.setAttribute("text-anchor", "middle");
    heart.setAttribute("dominant-baseline", "central");
    heart.setAttribute("class", "tree-love-symbol");
    heart.textContent = "♥";
    heart.style.fontSize = `${12 + (index % 4) * 2}px`;
    heart.style.fill = ["#e65f8b", "#f28aaa", "#bd647d", "#ffb5ca"][index % 4];
    heart.style.animationDelay = `${index * 0.16}s`;
    blossoms.appendChild(heart);
  });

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
