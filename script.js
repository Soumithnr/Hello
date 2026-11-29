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
  document.body.dataset.scene = document.querySelector(".scene.active")?.id || "welcome";


  function showScene(id) {
    scenes.forEach(scene => {
      scene.classList.toggle("active", scene.id === id);
    });
    document.body.dataset.scene = id;

    if (id === "welcome") playOpeningAnimation();
    if (id === "tree") playTreeGrowthAnimation();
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

  // Build a full, dimensional heart-leaf canopy that follows every branch.
  const svgNS = "http://www.w3.org/2000/svg";
  const blossoms = document.getElementById("blossoms");

  const treeArt = document.getElementById("treeArt");

  function playTreeGrowthAnimation() {
    if (!treeArt) return;
    treeArt.classList.remove("grow");
    void treeArt.getBoundingClientRect();
    treeArt.classList.add("grow");
  }


  const defs = document.createElementNS(svgNS, "defs");
  defs.innerHTML = `
    <linearGradient id="treeHeartPink" x1="18%" y1="8%" x2="82%" y2="100%">
      <stop offset="0%" stop-color="#fff5fa"/>
      <stop offset="22%" stop-color="#ffc0d7"/>
      <stop offset="58%" stop-color="#ed6b9d"/>
      <stop offset="100%" stop-color="#ad3568"/>
    </linearGradient>
    <linearGradient id="treeHeartRed" x1="18%" y1="8%" x2="82%" y2="100%">
      <stop offset="0%" stop-color="#fff1f0"/>
      <stop offset="22%" stop-color="#ffaaa9"/>
      <stop offset="58%" stop-color="#ef5368"/>
      <stop offset="100%" stop-color="#a91f3d"/>
    </linearGradient>
    <linearGradient id="treeHeartYellow" x1="18%" y1="8%" x2="82%" y2="100%">
      <stop offset="0%" stop-color="#fffde9"/>
      <stop offset="22%" stop-color="#ffedaa"/>
      <stop offset="58%" stop-color="#f5c65b"/>
      <stop offset="100%" stop-color="#b77b24"/>
    </linearGradient>
    <linearGradient id="treeHeartShine" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".95"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <filter id="treeHeartShadow" x="-65%" y="-65%" width="230%" height="230%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.8" result="blur"/>
      <feOffset in="blur" dx="1.2" dy="2.2" result="offset"/>
      <feComponentTransfer in="offset" result="shadow">
        <feFuncA type="linear" slope=".32"/>
      </feComponentTransfer>
      <feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  `;
  blossoms.appendChild(defs);

  // Overlapping canopy clusters cover the tips and lengths of all four branches.
  const canopyZones = [
    { x: 145, y: 112, rx: 58, ry: 48 },
    { x: 274, y: 126, rx: 62, ry: 52 },
    { x: 112, y: 190, rx: 48, ry: 45 },
    { x: 315, y: 158, rx: 54, ry: 55 },
    { x: 207, y: 145, rx: 76, ry: 66 },
    { x: 165, y: 207, rx: 57, ry: 42 },
    { x: 247, y: 202, rx: 61, ry: 43 },
    { x: 208, y: 245, rx: 43, ry: 24 }
  ];

  function insideCanopy(x, y) {
    return canopyZones.some(zone =>
      ((x - zone.x) / zone.rx) ** 2 + ((y - zone.y) / zone.ry) ** 2 <= 1
    );
  }

  let placedHearts = 0;
  let attempts = 0;
  while (placedHearts < 430 && attempts < 9000) {
    attempts++;
    const x = 210 + (Math.random() * 2 - 1) * 165;
    const y = 160 + (Math.random() * 2 - 1) * 105;
    if (!insideCanopy(x, y)) continue;

    const size = 0.39 + Math.random() * 0.19;
    const group = document.createElementNS(svgNS, "g");
    group.setAttribute("class", "tree-heart-3d");
    group.setAttribute("transform",
      `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-28 + Math.random() * 56).toFixed(1)}) scale(${size.toFixed(2)})`);
    group.style.animationDelay = `${Math.random() * 4}s`;
    group.style.animationDuration = `${3.2 + Math.random() * 2.6}s`;

    const heart = document.createElementNS(svgNS, "path");
    heart.setAttribute("class", "tree-heart-face");
    const heartPalettes = ["treeHeartPink", "treeHeartPink", "treeHeartRed", "treeHeartYellow"];
    const heartPalette = heartPalettes[Math.floor(Math.random() * heartPalettes.length)];
    heart.setAttribute("fill", `url(#${heartPalette})`);
    heart.setAttribute("d", "M0 17 C-5 12 -19 2 -19 -8 C-19 -20 -4 -23 0 -11 C4 -23 19 -20 19 -8 C19 2 5 12 0 17Z");
    heart.setAttribute("filter", "url(#treeHeartShadow)");

    const shine = document.createElementNS(svgNS, "path");
    shine.setAttribute("class", "tree-heart-gloss");
    shine.setAttribute("d", "M-13 -8 C-12 -17 -3 -18 -1 -11 C-5 -13 -9 -10 -10 -5Z");
    shine.setAttribute("fill", "url(#treeHeartShine)");

    const ridge = document.createElementNS(svgNS, "path");
    ridge.setAttribute("d", "M0 -10 C1 -2 2 7 0 15");
    ridge.setAttribute("fill", "none");
    ridge.setAttribute("stroke", "#9f315e");
    ridge.setAttribute("stroke-opacity", ".18");
    ridge.setAttribute("stroke-width", "1.2");

    const heartArt = document.createElementNS(svgNS, "g");
    heartArt.setAttribute("class", "tree-heart-art");
    heartArt.append(heart, shine, ridge);
    group.appendChild(heartArt);

    // A small portion of the heart-leaves detach and gently fall after the canopy blooms.
    if (Math.random() < 0.065) {
      group.classList.add("falling-heart");
      group.style.setProperty("--fall-delay", `${4.1 + Math.random() * 2.4}s`);
      group.style.setProperty("--fall-duration", `${2.6 + Math.random() * 1.5}s`);
    }
    group.style.setProperty("--bloom-delay", `${1.65 + Math.random() * 2.35}s`);
    blossoms.appendChild(group);
    placedHearts++;
  }

  // Create a much fuller, continuous rain of clearly visible rose blooms.
  const roseField = document.getElementById("roseField");
  const roseSymbols = ["🌹", "🌹", "🌹", "🌷"];

  for (let i = 0; i < 110; i++) {
    const rose = document.createElement("span");

    rose.className = "rose";
    rose.textContent = roseSymbols[i % roseSymbols.length];
    rose.style.left = `${Math.random() * 100}%`;
    rose.style.animationDuration = `${6.5 + Math.random() * 4.5}s`;
    rose.style.animationDelay = `${-Math.random() * 12}s`;
    rose.style.fontSize = `${1.45 + Math.random() * 1.35}rem`;
    rose.style.setProperty("--sway", `${-24 + Math.random() * 48}px`);

    roseField.appendChild(rose);
  }

  // Dynamic photo gallery
  const gallery = document.getElementById("galleryGrid");

  gallery.innerHTML = "";

  (config.photos || []).forEach((photo, index) => {
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");

    figure.className = photo.layout === "feature" ? "gallery-feature" : "gallery-memory";
    image.src = photo.src;
    image.alt = photo.alt || `Memory ${index + 1}`;
    image.loading = index < 2 ? "eager" : "lazy";

    image.onerror = () => {
      image.alt = "Photo not found: " + photo.src;
      image.style.background = "#f3dce3";
    };

    caption.textContent = photo.caption || "A beautiful memory";

    figure.appendChild(image);
    figure.appendChild(caption);
    gallery.appendChild(figure);
  });

  // Add the uploaded video as a full-width memory with native playback controls.
  if (config.galleryVideo?.src) {
    const videoCard = document.createElement("figure");
    videoCard.className = "gallery-video-card";
    const video = document.createElement("video");
    const caption = document.createElement("figcaption");
    video.src = config.galleryVideo.src;
    video.poster = config.galleryVideo.poster || "";
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", config.galleryVideo.caption || "A video memory");
    caption.textContent = config.galleryVideo.caption || "A little memory in motion ♥";
    videoCard.append(video, caption);
    gallery.appendChild(videoCard);
  }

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

  // Door opening and interactive scratch-to-reveal photo.
  const door = document.getElementById("doorButton");
  const photoReveal = document.getElementById("photoReveal");
  const photoRevealTitle = document.getElementById("photoRevealTitle");
  const scratchCard = document.getElementById("scratchCard");
  const scratchCanvas = document.getElementById("scratchCanvas");
  const scratchHint = document.getElementById("scratchHint");
  const scratchInstruction = document.getElementById("scratchInstruction");
  const afterDoor = document.getElementById("afterDoor");
  const scratchRevealFallback = document.getElementById("scratchRevealFallback");

  let activeScratchPointer = null;
  let scratchReady = false;
  let scratchFinished = false;
  let scratchContext = null;
  const scratchGridColumns = 12;
  const scratchGridRows = 18;
  let scratchedCells = new Uint8Array(scratchGridColumns * scratchGridRows);
  let scratchPaintAttempts = 0;

  function paintScratchCover() {
    if (!scratchCanvas || !scratchCard || scratchFinished) return;
    const rect = scratchCard.getBoundingClientRect();
    // Wait for the newly revealed card to receive its final layout dimensions.
    if (!rect.width || !rect.height) {
      if (scratchPaintAttempts++ < 20) window.setTimeout(paintScratchCover, 80);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    scratchCanvas.width = Math.round(rect.width * dpr);
    scratchCanvas.height = Math.round(rect.height * dpr);
    scratchCanvas.style.width = rect.width + "px";
    scratchCanvas.style.height = rect.height + "px";
    scratchCanvas.style.pointerEvents = "auto";
    scratchContext = scratchCanvas.getContext("2d");
    if (!scratchContext) {
      finishScratchReveal();
      return;
    }
    scratchContext.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cover = scratchContext.createLinearGradient(0, 0, rect.width, rect.height);
    cover.addColorStop(0, "#fff4fb");
    cover.addColorStop(.22, "#d7d1df");
    cover.addColorStop(.48, "#f8f2fa");
    cover.addColorStop(.72, "#c9c3d3");
    cover.addColorStop(1, "#fff7fc");
    scratchContext.globalCompositeOperation = "source-over";
    scratchContext.fillStyle = cover;
    scratchContext.fillRect(0, 0, rect.width, rect.height);

    for (let i = 0; i < 420; i++) {
      const x = Math.random() * rect.width;
      const y = Math.random() * rect.height;
      scratchContext.fillStyle = i % 2 ? "rgba(255,255,255,.34)" : "rgba(111,91,125,.10)";
      scratchContext.fillRect(x, y, 1.2, 1.2);
    }
    scratchContext.globalCompositeOperation = "destination-out";
    scratchedCells = new Uint8Array(scratchGridColumns * scratchGridRows);
    scratchReady = true;
  }

  function scratchAt(event) {
    if (!scratchReady || scratchFinished) return;
    const rect = scratchCanvas.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    const radius = Math.max(28, Math.min(42, rect.width * .09));

    // Remove the silver cover visually.
    scratchContext.globalCompositeOperation = "destination-out";
    scratchContext.beginPath();
    scratchContext.arc(x, y, radius, 0, Math.PI * 2);
    scratchContext.fill();

    // Track touched grid cells independently of canvas pixel readback. This is
    // reliable across browsers, device-pixel ratios and touch screens.
    const cellWidth = rect.width / scratchGridColumns;
    const cellHeight = rect.height / scratchGridRows;
    for (let row = 0; row < scratchGridRows; row++) {
      for (let column = 0; column < scratchGridColumns; column++) {
        const centerX = (column + .5) * cellWidth;
        const centerY = (row + .5) * cellHeight;
        if (Math.hypot(centerX - x, centerY - y) <= radius + Math.max(cellWidth, cellHeight) * .45) {
          scratchedCells[row * scratchGridColumns + column] = 1;
        }
      }
    }
    checkScratchProgress();
  }

  function finishScratchReveal() {
    if (scratchFinished) return;
    scratchFinished = true;
    scratchCanvas.classList.add("revealed");
    scratchInstruction.classList.add("hidden");
    scratchHint.textContent = "You found it ♥";
    scratchRevealFallback.classList.add("hidden");
    afterDoor.classList.remove("hidden");
    afterDoor.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function checkScratchProgress() {
    if (!scratchReady || scratchFinished) return;
    const clearedCells = scratchedCells.reduce((total, value) => total + value, 0);
    if (clearedCells / scratchedCells.length >= .24) finishScratchReveal();
  }

  door.addEventListener("click", () => {
    if (door.classList.contains("open")) return;
    door.classList.add("open");
    document.getElementById("doorHint").textContent = "A little memory is waiting behind the door…";
    window.setTimeout(() => {
      photoReveal.classList.remove("hidden");
      photoRevealTitle.classList.remove("hidden");
      scratchHint.classList.remove("hidden");
      scratchRevealFallback.classList.remove("hidden");
      window.setTimeout(paintScratchCover, 180);
    }, 720);
  });

  scratchCanvas.addEventListener("pointerdown", event => {
    if (scratchFinished || !scratchReady) return;
    event.preventDefault();
    activeScratchPointer = event.pointerId;
    try {
      if (scratchCanvas.setPointerCapture) scratchCanvas.setPointerCapture(event.pointerId);
    } catch (error) {
      // Continue drawing even on browsers that do not support pointer capture.
    }
    scratchAt(event);
  });
  scratchCanvas.addEventListener("pointermove", event => {
    if (scratchFinished || activeScratchPointer !== event.pointerId) return;
    event.preventDefault();
    scratchAt(event);
  });
  function endScratchPointer(event) {
    if (activeScratchPointer !== null && event.pointerId !== activeScratchPointer) return;
    activeScratchPointer = null;
    checkScratchProgress();
  }
  scratchCanvas.addEventListener("pointerup", endScratchPointer);
  scratchCanvas.addEventListener("pointercancel", endScratchPointer);
  scratchCanvas.addEventListener("lostpointercapture", endScratchPointer);

  // A simple accessible fallback guarantees the photo can always be revealed.
  scratchRevealFallback.addEventListener("click", finishScratchReveal);

  // Build a touch-friendly 3 x 3 sliding-by-swapping photo puzzle from the newly uploaded image.
  const puzzleBoard = document.getElementById("puzzleBoard");
  const puzzleStatus = document.getElementById("puzzleStatus");
  const afterPuzzle = document.getElementById("afterPuzzle");
  const puzzleSize = 3;
  let selectedPuzzleTile = null;
  let draggedPuzzleTile = null;
  let puzzlePieces = [];

  function shufflePuzzlePieces() {
    const pieces = Array.from({ length: puzzleSize * puzzleSize }, (_, index) => index);
    for (let i = pieces.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }
    if (pieces.every((piece, index) => piece === index)) {
      [pieces[0], pieces[1]] = [pieces[1], pieces[0]];
    }
    return pieces;
  }

  function updatePuzzleTile(tile, piece) {
    tile.dataset.piece = String(piece);
    const row = Math.floor(piece / puzzleSize);
    const column = piece % puzzleSize;
    tile.style.backgroundPosition = `${column * 50}% ${row * 50}%`;
    tile.setAttribute("aria-label", `Puzzle piece ${piece + 1}`);
  }

  function checkPuzzleSolved() {
    const solved = [...puzzleBoard.children].every((tile, index) =>
      Number(tile.dataset.piece) === index
    );
    if (solved) {
      puzzleStatus.textContent = "You brought every piece together. Just like this memory ♥";
      puzzleBoard.classList.add("solved");
      afterPuzzle.classList.remove("hidden");
    }
    return solved;
  }

  function swapPuzzleTiles(first, second) {
    if (!first || !second || first === second || puzzleBoard.classList.contains("solved")) return;
    const firstPiece = Number(first.dataset.piece);
    const secondPiece = Number(second.dataset.piece);
    updatePuzzleTile(first, secondPiece);
    updatePuzzleTile(second, firstPiece);
    first.classList.remove("selected");
    second.classList.remove("selected");
    selectedPuzzleTile = null;
    checkPuzzleSolved();
  }

  function handlePuzzleTileClick(tile) {
    if (puzzleBoard.classList.contains("solved")) return;
    if (!selectedPuzzleTile) {
      selectedPuzzleTile = tile;
      tile.classList.add("selected");
      puzzleStatus.textContent = "Now choose the piece you want to swap it with.";
      return;
    }
    if (selectedPuzzleTile === tile) {
      tile.classList.remove("selected");
      selectedPuzzleTile = null;
      puzzleStatus.textContent = "Tap one piece, then tap another to swap them.";
      return;
    }
    swapPuzzleTiles(selectedPuzzleTile, tile);
    if (!puzzleBoard.classList.contains("solved")) {
      puzzleStatus.textContent = "Nice move! Keep arranging the picture.";
    }
  }

  function buildPhotoPuzzle() {
    if (!puzzleBoard || puzzleBoard.dataset.built === "true") return;
    puzzleBoard.dataset.built = "true";
    puzzlePieces = shufflePuzzlePieces();
    puzzlePieces.forEach((piece, index) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "puzzle-tile";
      tile.draggable = true;
      tile.style.backgroundImage = 'url("last.jpg")';
      updatePuzzleTile(tile, piece);
      tile.addEventListener("click", () => handlePuzzleTileClick(tile));
      tile.addEventListener("dragstart", event => {
        draggedPuzzleTile = tile;
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", String(index));
        tile.classList.add("dragging");
      });
      tile.addEventListener("dragend", () => {
        tile.classList.remove("dragging");
        draggedPuzzleTile = null;
      });
      tile.addEventListener("dragover", event => event.preventDefault());
      tile.addEventListener("drop", event => {
        event.preventDefault();
        if (draggedPuzzleTile && draggedPuzzleTile !== tile) {
          swapPuzzleTiles(draggedPuzzleTile, tile);
          puzzleStatus.textContent = "Keep going — the photo is coming together!";
        }
      });
      puzzleBoard.appendChild(tile);
    });
    puzzleBoard.addEventListener("touchmove", event => {
      if (event.target.closest(".puzzle-tile")) event.preventDefault();
    }, { passive: false });
  }

  buildPhotoPuzzle();

  // Voice note
  const audio = document.getElementById("voiceNote");

  audio.src = config.voiceFile || "assets/voice/voice-note.mp3";

  audio.addEventListener("error", () => {
    console.warn("Voice recording could not be loaded. Check the audio file path.");
  });

  console.log("Surprise website initialized successfully!");
}
