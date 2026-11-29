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

  // Background song: begin on the visitor's first deliberate interaction,
  // because browsers block reliable autoplay before a user gesture.
  const backgroundMusic = document.getElementById("backgroundMusic");
  const musicToggle = document.getElementById("musicToggle");
  let musicStarted = false;

  function updateMusicButton(isPlaying) {
    if (!musicToggle) return;
    musicToggle.innerHTML = isPlaying ? "♫ <span>Music on</span>" : "♫ <span>Play music</span>";
    musicToggle.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
  }

  async function startBackgroundMusic() {
    if (!backgroundMusic) return;
    backgroundMusic.volume = 0.42;
    try {
      await backgroundMusic.play();
      musicStarted = true;
      updateMusicButton(true);
    } catch (error) {
      updateMusicButton(false);
      console.warn("Background music could not start. The visitor can tap the music control to try again.", error);
    }
  }

  musicToggle?.addEventListener("click", async () => {
    if (backgroundMusic.paused) {
      await startBackgroundMusic();
    } else {
      backgroundMusic.pause();
      updateMusicButton(false);
    }
  });

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.next === "tree" && !musicStarted) startBackgroundMusic();
      showScene(button.dataset.next);
    });
  });

  document.getElementById("restart").addEventListener("click", () => {
    showScene("welcome");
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

  // Create rose shower
  const roseField = document.getElementById("roseField");

  for (let i = 0; i < 36; i++) {
    const rose = document.createElement("span");

    rose.className = "rose";
    rose.textContent = i % 3 === 0 ? "🌹" : "🌸";
    rose.style.animationDuration = `${4 + Math.random() * 5}s`;
    rose.style.animationDelay = `${-Math.random() * 8}s`;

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
