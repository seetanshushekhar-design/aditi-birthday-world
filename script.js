// Aditi's Birthday World — personal details and interactions
const notes = [
  { title: "A momo-sized wish", body: "I hope your birthday is full of your favourite things: good momos, kaju katli, cosy weather and lots of reasons to laugh. Have the loveliest day, Aditi. ♡" },
  { title: "A little Dehradun daydream", body: "May you get to see Dehradun someday in the rainy weather or winter you love. I hope the places you dream about become beautiful memories. 🌧️" },
  { title: "A date to remember", body: "7 December 2025 — our first time meeting outside, at Domino's. A simple date that became a memory worth keeping. I hope the year ahead brings you many more happy moments." }
];

const quizQuestions = [
  { q: "Which food would make Aditi happiest?", a: ["Momos", "Pasta", "Pizza", "Dosa"], correct: 0, fact: "Momos, obviously! 🥟" },
  { q: "Which flower is her favourite?", a: ["Sunflower", "Rose", "Tulip", "Lily"], correct: 1, fact: "A rose for the rose lover. 🌹" },
  { q: "Which place is on her travel wishlist?", a: ["Jaipur", "Manali", "Dehradun", "Goa"], correct: 2, fact: "Dehradun is the dream destination. 🏔️" },
  { q: "Which weather does she enjoy most?", a: ["Hot summer", "Rainy season and winter", "Only spring", "Dry autumn"], correct: 1, fact: "Rainy days and winter evenings. 🌧️❄️" },
  { q: "Which everyday thing makes her nervous?", a: ["Lifts", "Escalators", "Bridges", "Airplanes"], correct: 1, fact: "Escalators! We'll take the stairs. 😄" },
  { q: "Which movie is her favourite?", a: ["3 Idiots", "Yeh Jawaani Hai Deewani", "Jab We Met", "Zindagi Na Milegi Dobara"], correct: 1, fact: "Yeh Jawaani Hai Deewani. 🎬" },
  { q: "Which sweet gets her vote?", a: ["Gulab jamun", "Rasgulla", "Kaju katli", "Jalebi"], correct: 2, fact: "Kaju katli wins. ✨" },
  { q: "What is one of her favourite activities?", a: ["Waking up at sunrise", "Sleeping", "Running marathons", "Gardening"], correct: 1, fact: "Sleeping princess mode. 💤" },
  { q: "Which city was the setting for the first time we met outside?", a: ["A café", "Domino's", "A park", "A cinema"], correct: 1, fact: "Domino's — 7 December 2025. A little memory. ♡" },
  { q: "Which description fits her playful side?", a: ["Always serious", "Childish in the funniest way", "Never jokes", "Always quiet"], correct: 1, fact: "Keep that playful spark. It makes life lighter. 🌸" }
];

const $ = (id) => document.getElementById(id);
const screens = [...document.querySelectorAll(".screen")];
function showScreen(id) {
  const changed = !$(id)?.classList.contains("active");
  screens.forEach(s => s.classList.toggle("active", s.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (changed) showerCherryBlossoms();
  if (id === "treeScreen") window.setTimeout(growBlossoms, 120);
  if (id === "quizScreen") renderQuiz();
  updatePandaMood(id);
}

// Cherry-blossom petals sweep through the page whenever a new slide opens.
function showerCherryBlossoms() {
  const layer = $("petalLayer");
  if (!layer) return;
  layer.innerHTML = "";
  const petals = ["🌸", "❀", "✿", "🌸", "❀"];
  for (let i = 0; i < 26; i++) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.textContent = petals[Math.floor(Math.random() * petals.length)];
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDelay = (Math.random() * .8) + "s";
    petal.style.setProperty("--drift", (Math.random() * 220 - 110) + "px");
    petal.style.setProperty("--spin", (Math.random() * 700 - 350) + "deg");
    petal.style.fontSize = (12 + Math.random() * 17) + "px";
    layer.appendChild(petal);
  }
  // Petals are allowed to finish their fall; the background loop keeps the garden alive.
}

// Small panda cameos recur throughout the birthday world.
const pandaMoods = {
  sleep: { art: "🐼💤", caption: "sleeping princess mode" },
  cake: { art: "🐼🎂", caption: "birthday panda!" },
  rose: { art: "🐼🌹", caption: "a rose for you" },
  bamboo: { art: "🐼🎋", caption: "bamboo break" },
  momo: { art: "🐼🥟", caption: "momo time!!" },
  play: { art: "🐼🎮", caption: "game on" },
  grumpy: { art: "🐼😠", caption: "tiny grumpy panda" }
};
function updatePandaMood(screenId) {
  document.querySelectorAll(".panda-scene[data-panda]").forEach(el => {
    const mood = pandaMoods[el.dataset.panda] || pandaMoods.sleep;
    el.innerHTML = `<span class="panda-art" aria-hidden="true">${mood.art}</span><span class="panda-caption">${mood.caption}</span>`;
  });
  // Give the photo garden a playful panda too, without covering any pictures.
  const gallery = $("galleryScreen");
  if (gallery && !gallery.querySelector(".gallery-panda")) {
    const cameo = document.createElement("div"); cameo.className = "gallery-panda";
    cameo.innerHTML = '<span>🐼🌸</span><small>photo garden visitor</small>';
    gallery.appendChild(cameo);
  }
}
document.querySelectorAll("[data-back]").forEach(b => b.addEventListener("click", () => showScreen("homeScreen")));
document.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => {
  const target = b.dataset.open;
  showScreen(target === "games" ? "gamesScreen" : target + "Screen");
}));

// Gentle background sparkles
for (let i = 0; i < 42; i++) {
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = Math.random() > .5 ? "✦" : "·";
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  s.style.fontSize = (7 + Math.random() * 10) + "px";
  s.style.animationDelay = (Math.random() * 3) + "s";
  $("sparkles").appendChild(s);
}

// Intro sequence
$("beginBtn").addEventListener("click", () => showScreen("revealScreen"));
$("toTreeBtn").addEventListener("click", () => showScreen("treeScreen"));
$("enterWorldBtn").addEventListener("click", () => showScreen("homeScreen"));

// A fuller, deterministic heart-shaped rose blossom canopy.
function growBlossoms() {
  const canopy = $("blossomCanopy");
  if (!canopy) return;
  canopy.innerHTML = "";
  const flowers = ["✿", "❀", "✽", "✾", "❁", "✿"];
  const points = [];
  for (let i = 0; i < 72; i++) {
    const t = (Math.PI * 2 * i) / 72;
    const x = 150 + 8.0 * 16 * Math.pow(Math.sin(t), 3);
    const y = 112 - 7.0 * (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
    points.push({x, y});
  }
  // Fill the heart's interior with smaller blossoms.
  for (let i = 0; i < 48; i++) {
    const x = 38 + Math.random() * 224;
    const y = 20 + Math.random() * 175;
    const nx = (x - 150) / 128;
    const ny = (112 - y) / 92;
    if (Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * Math.pow(ny, 3) <= 0) points.push({x, y});
  }
  points.forEach((point, i) => {
    const flower = document.createElement("span");
    flower.className = "blossom";
    flower.textContent = flowers[i % flowers.length];
    flower.style.left = point.x + "px";
    flower.style.top = point.y + "px";
    flower.style.animationDelay = (i * 0.035) + "s";
    flower.style.fontSize = (13 + Math.random() * 11) + "px";
    flower.style.setProperty("--tilt", (Math.random() * 50 - 25) + "deg");
    canopy.appendChild(flower);
  });
}

// Music toggle. Browsers require a click before audio can play.
let musicPlaying = false;
const musicButton = $("musicToggle");
const birthdayAudio = $("birthdayMusic");
musicButton.addEventListener("click", async () => {
  const source = birthdayAudio.querySelector("source");
  if (!source || !source.getAttribute("src")) return;
  try {
    if (musicPlaying) {
      birthdayAudio.pause(); musicPlaying = false;
      musicButton.innerHTML = "♫ <span>Music</span>";
      musicButton.setAttribute("aria-label", "Play music");
    } else {
      await birthdayAudio.play(); musicPlaying = true;
      musicButton.innerHTML = "♫ <span>Pause</span>";
      musicButton.setAttribute("aria-label", "Pause music");
    }
  } catch {
    showMusicHint();
  }
});
birthdayAudio.addEventListener("ended", () => { musicPlaying = false; musicButton.innerHTML = "♫ <span>Music</span>"; });
function showMusicHint() {
  let hint = $("musicHint");
  if (!hint) {
    hint = document.createElement("div"); hint.id = "musicHint"; hint.className = "music-hint";
    hint.textContent = "To enable this button, add an audio file you have permission to use as media/your-song.mp3.";
    document.body.appendChild(hint);
  }
  hint.classList.add("show");
  window.setTimeout(() => hint.classList.remove("show"), 4200);
}

// Personalised quiz with feedback and a proper finish screen.
let quizIndex = 0, quizCorrect = 0, quizFinished = false;
function renderQuiz() {
  if (quizFinished) {
    $("quizProgress").textContent = "YOU MADE IT TO THE END";
    $("quizQuestion").textContent = `You got ${quizCorrect} out of ${quizQuestions.length} answers right!`;
    $("answerList").innerHTML = "";
    $("quizFeedback").textContent = "Hope these little details made you smile. Happy birthday, Aditi! 🌹";
    $("nextQuestion").textContent = "Play again ↻";
    $("nextQuestion").classList.remove("hidden");
    return;
  }
  const item = quizQuestions[quizIndex];
  $("quizProgress").textContent = `QUESTION ${quizIndex + 1} OF ${quizQuestions.length}`;
  $("quizQuestion").textContent = item.q;
  $("answerList").innerHTML = "";
  $("quizFeedback").textContent = "";
  $("nextQuestion").classList.add("hidden");
  item.a.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn"; btn.textContent = answer;
    btn.addEventListener("click", () => {
      [...$("answerList").children].forEach(x => x.disabled = true);
      if (index === item.correct) {
        quizCorrect++; btn.classList.add("chosen-correct");
        $("quizFeedback").textContent = `That's right! ${item.fact}`;
      } else {
        btn.classList.add("chosen");
        $("answerList").children[item.correct].classList.add("show-correct");
        $("quizFeedback").textContent = `Not quite — ${item.fact}`;
      }
      $("nextQuestion").textContent = quizIndex === quizQuestions.length - 1 ? "See your result →" : "Next question →";
      $("nextQuestion").classList.remove("hidden");
    });
    $("answerList").appendChild(btn);
  });
}
renderQuiz();
$("nextQuestion").addEventListener("click", () => {
  if (quizFinished) {
    quizIndex = 0; quizCorrect = 0; quizFinished = false;
  } else if (quizIndex < quizQuestions.length - 1) {
    quizIndex++;
  } else {
    quizFinished = true;
  }
  renderQuiz();
});

// Envelopes
notes.forEach(note => {
  const button = document.createElement("button");
  button.className = "envelope";
  const icon = document.createElement("span"); icon.textContent = "✉";
  button.append(icon, document.createTextNode(note.title));
  button.addEventListener("click", () => {
    $("noteTitle").textContent = note.title;
    $("noteBody").textContent = note.body;
    $("noteModal").classList.remove("hidden");
  });
  $("envelopeGrid").appendChild(button);
});
$("closeNote").addEventListener("click", () => $("noteModal").classList.add("hidden"));
$("noteModal").addEventListener("click", e => { if (e.target === $("noteModal")) $("noteModal").classList.add("hidden"); });

// Catch the stars mini-game — 25 seconds, with a little birthday bonus.
let starTimer = null, spawnLoop = null, starCount = 0, seconds = 25;
function updateStarScore() { $("starScore").textContent = `Stars: ${starCount} · Time: ${seconds}s`; }
function spawnStar() {
  const field = $("starField");
  const star = document.createElement("button");
  star.className = "catch-star"; star.textContent = Math.random() > .88 ? "🌹" : "✦";
  star.setAttribute("aria-label", "Collect a star");
  star.style.left = (Math.random() * 88) + "%";
  star.style.top = (Math.random() * 75) + "%";
  star.addEventListener("click", () => { starCount++; updateStarScore(); star.remove(); });
  field.appendChild(star);
  window.setTimeout(() => star.remove(), 1450);
}
function startStarGame() {
  clearInterval(starTimer); clearInterval(spawnLoop);
  starCount = 0; seconds = 25; $("starField").innerHTML = ""; updateStarScore(); spawnStar();
  spawnLoop = setInterval(() => { if (seconds > 0) spawnStar(); }, 520);
  starTimer = setInterval(() => {
    seconds--; updateStarScore();
    if (seconds <= 0) {
      clearInterval(starTimer); clearInterval(spawnLoop);
      $("starField").innerHTML = `<p class="game-finish">You collected ${starCount} stars! ${starCount >= 15 ? "Amazing catching!" : "A little birthday sparkle for you."} ✨</p>`;
    }
  }, 1000);
}
$("startStars").addEventListener("click", () => { $("starGame").classList.remove("hidden"); $("memoryGame").classList.add("hidden"); startStarGame(); });
$("restartStars").addEventListener("click", startStarGame);

// Memory match: eight pairs inspired by Aditi's favourites.
const memoryPairs = ["🥟", "🌹", "🌧️", "❄️", "🏔️", "🎬", "💤", "🍬", "🐼", "🎋"];
let firstCard = null, lockBoard = false, matched = 0;
function setupMemory() {
  firstCard = null; lockBoard = false; matched = 0;
  $("memoryStatus").textContent = "Find all 10 pairs";
  $("memoryGrid").innerHTML = "";
  [...memoryPairs, ...memoryPairs].sort(() => Math.random() - .5).forEach(symbol => {
    const card = document.createElement("button");
    card.className = "memory-card"; card.textContent = "?"; card.dataset.symbol = symbol;
    card.setAttribute("aria-label", "Hidden memory card");
    card.addEventListener("click", () => {
      if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) return;
      card.textContent = card.dataset.symbol; card.classList.add("flipped"); card.setAttribute("aria-label", `Card ${symbol}`);
      if (!firstCard) { firstCard = card; return; }
      if (firstCard.dataset.symbol === card.dataset.symbol) {
        firstCard.classList.add("matched"); card.classList.add("matched"); firstCard = null; matched++;
        $("memoryStatus").textContent = matched === 10 ? "All 10 pairs found! Panda-approved! 🐼🌸" : `${matched} of 10 pairs found`;
      } else {
        lockBoard = true; const previous = firstCard; firstCard = null;
        window.setTimeout(() => { previous.textContent = "?"; card.textContent = "?"; previous.classList.remove("flipped"); card.classList.remove("flipped"); lockBoard = false; }, 850);
      }
    });
    $("memoryGrid").appendChild(card);
  });
}
$("startMemory").addEventListener("click", () => { $("memoryGame").classList.remove("hidden"); $("starGame").classList.add("hidden"); setupMemory(); });
$("restartMemory").addEventListener("click", setupMemory);

// Photo gallery: place image files in /photos and edit this list.
const photoItems = [
  {src:"photos/photo-1.webp", caption:"A little moment to remember"},
  {src:"photos/photo-2.webp", caption:"A favourite snapshot"},
  {src:"photos/photo-3.webp", caption:"A memory worth keeping"},
  {src:"photos/photo-4.webp", caption:"A lovely little memory"},
  {src:"photos/photo-5.webp", caption:"A momo-time memory"},
  {src:"photos/photo-6.webp", caption:"A little thumbs-up moment"},
  {src:"photos/photo-7.webp", caption:"A panda-filled snapshot"}
];
if (photoItems.length) {
  $("photoGrid").innerHTML = "";
  photoItems.forEach(item => {
    const figure = document.createElement("figure"); figure.className = "photo-card";
    const img = document.createElement("img"); img.src = item.src; img.alt = item.caption || "Birthday memory";
    const caption = document.createElement("figcaption"); caption.textContent = item.caption || "A little moment";
    figure.append(img, caption); $("photoGrid").appendChild(figure);
  });
}


// 18 connected illustrated chapters, with two real uploaded video interludes.
const storyItems = [
  {type:"chapter", n:1, title:"Once upon a sleepy day…", kicker:"A LITTLE BEGINNING", text:"In a dreamy world of cherry blossoms, a little panda was sleeping peacefully, unaware that a very special day had arrived.", art:"story-art/chapter-01.jpg", alt:"A sleepy panda resting beneath cherry blossoms."},
  {type:"chapter", n:2, title:"A very special morning", kicker:"THE DAY BEGINS", text:"A warm ray of sunshine slipped through the curtains. The little panda stretched, yawned and finally opened its eyes. Today felt different—in the loveliest way.", art:"story-art/chapter-02.jpg", alt:"A panda waking up in a cosy bedroom."},
  {type:"chapter", n:3, title:"The rose and the letter", kicker:"A MYSTERIOUS INVITATION", text:"Beside the bed sat a pink rose and a tiny envelope. Inside was a message: “Follow the cherry-blossom petals. A birthday surprise is waiting for you.”", art:"story-art/chapter-03.jpg", alt:"A panda discovering a rose and a letter."},
  {type:"chapter", n:4, title:"The garden of falling petals", kicker:"THE MAGICAL PATH", text:"The panda stepped into a garden where pink petals floated like little wishes. Every turn revealed another beautiful corner, and the adventure had only just begun.", art:"story-art/chapter-04.jpg", alt:"A panda walking through a cherry-blossom garden."},
  {type:"chapter", n:5, title:"The most important momo stop", kicker:"A TASTY LITTLE DETOUR", text:"A delicious smell led the panda to a tiny momo stall. The panda decided that no grand adventure should happen on an empty tummy. One snack break later, it was ready to go again!", art:"story-art/chapter-05.jpg", alt:"A panda enjoying momos at a little food stall."},
  {type:"chapter", n:6, title:"A rose for the journey", kicker:"A LITTLE FLOWER, A BIG WISH", text:"A rose rested among the blossoms. The panda carried it carefully, wishing that the birthday girl would always find kindness, beauty and reasons to smile along her way.", art:"story-art/chapter-06.jpg", alt:"A panda holding a pink rose."},
  {type:"video", clip:1, title:"A little memory film", kicker:"A REAL MOMENT, JUST FOR THIS STORY", text:"The panda found a tiny moving picture tucked between the pages of its adventure. Here is the first little video memory.", src:"media/memory-video-1.mp4"},
  {type:"chapter", n:7, title:"The sleepy kingdom", kicker:"A COSY LITTLE WORLD", text:"Beyond the rose garden was a soft, quiet kingdom where even the stars seemed ready for a nap. The panda smiled: some days are made for slowing down and enjoying a peaceful moment.", art:"story-art/chapter-07.jpg", alt:"A sleepy panda tucked into a cosy blanket."},
  {type:"chapter", n:8, title:"The tiny grumpy guardian", kicker:"A FUNNY LITTLE SURPRISE", text:"A grumpy panda stood in the path with its paws crossed. It tried very hard to look serious, but a tiny smile gave it away. The birthday journey was becoming more fun by the minute.", art:"story-art/chapter-08.jpg", alt:"A cute grumpy panda in a magical garden."},
  {type:"chapter", n:9, title:"The friends who danced", kicker:"KEEP THAT PLAYFUL SPARK", text:"Two playful pandas appeared and turned the path into a dance floor. They laughed, twirled and reminded our traveller that growing up never means leaving behind the joy of being playful.", art:"story-art/chapter-09.jpg", alt:"Two pandas dancing together."},
  {type:"chapter", n:10, title:"A rainy-day wonder", kicker:"RAINY SEASON MAGIC", text:"Soft rain began to fall. Under a pink umbrella, the panda watched the petals dance in the breeze. May there always be peaceful rainy afternoons and little moments that feel like magic.", art:"story-art/chapter-10.jpg", alt:"A panda under an umbrella in the rain."},
  {type:"chapter", n:11, title:"A winter wonderland", kicker:"COSY WINTER DREAMS", text:"Soon the garden turned white with snow. The panda made a tiny snow friend and looked up at the quiet sky. May every winter bring warmth, comfort and happy memories.", art:"story-art/chapter-11.jpg", alt:"A panda enjoying a snowy winter scene."},
  {type:"chapter", n:12, title:"A dream among the mountains", kicker:"A LITTLE DEHRADUN DAYDREAM", text:"The path opened onto a beautiful mountain view. The panda imagined cool air, green hills and a lovely trip to Dehradun. May the places you dream about become places you get to explore.", art:"story-art/chapter-12.jpg", alt:"A panda looking out over a mountain valley."},
  {type:"video", clip:2, title:"Another little memory", kicker:"THE SECOND VIDEO SURPRISE", text:"One more moving memory was waiting in the storybook. Press play and enjoy this second little clip before the adventure continues.", src:"media/memory-video-2.mp4"},
  {type:"chapter", n:13, title:"Something sweet for the road", kicker:"A KAJU KATLI KIND OF DAY", text:"At the next stop, a tiny birthday table was waiting with cake and kaju katli. The panda declared it a perfect combination: a little sweetness for a very special birthday.", art:"story-art/chapter-13.jpg", alt:"A panda beside a birthday cake and sweets."},
  {type:"chapter", n:14, title:"A sky full of wishes", kicker:"DREAM BIG, LITTLE ONE", text:"That night, the panda watched a shooting star cross the sky. It made a wish for courage, new adventures, kind people and countless reasons to feel proud of the person you are becoming.", art:"story-art/chapter-14.jpg", alt:"A panda looking at a starry night sky."},
  {type:"chapter", n:15, title:"The book of little memories", kicker:"A FEW MOMENTS TO KEEP", text:"Inside a flower-covered book were photographs and tiny memories. The panda turned each page slowly, remembering that ordinary moments can become the ones we treasure most.", art:"story-art/chapter-15.jpg", alt:"A panda looking through a memory scrapbook."},
  {type:"chapter", n:16, title:"A wish from the heart", kicker:"FOR YOUR 18TH YEAR", text:"The panda held a glowing heart and made one last wish: may your 18th year bring happiness, confidence, wonderful opportunities and the freedom to follow your own dreams.", art:"story-art/chapter-16.jpg", alt:"A panda holding a glowing heart."},
  {type:"chapter", n:17, title:"The birthday castle", kicker:"THE SURPRISE IS NEAR", text:"At the end of the path stood a glowing castle decorated with roses and cherry blossoms. The doors slowly opened. Inside, a celebration was waiting—with one very special name on it.", art:"story-art/chapter-17.jpg", alt:"A panda approaching a magical birthday castle."},
  {type:"chapter", n:18, title:"Happy 18th Birthday, Aditi!", kicker:"YOUR NEXT CHAPTER BEGINS", text:"Eighteen candles shimmered as the little panda arrived. Happy 18th Birthday, Aditi. May your world always be as beautiful as your dreams. Keep smiling, keep dreaming, enjoy your momos, and never lose your little panda side. — Your Sheetu ♡", art:"story-art/chapter-18.jpg", alt:"A birthday panda celebrating beside a cake with 18 candles."}
];

let storyIndex = 0;
function renderStory(shouldPlayVideo = false) {
  const item = storyItems[storyIndex];
  if (!item) return;
  const artWrap = $("storyArtWrap");
  const artwork = $("storyArtwork");
  const video = $("storyVideo");
  video.pause();
  video.removeAttribute("src");
  video.load();

  if (item.type === "video") {
    artWrap.classList.add("hidden");
    video.classList.remove("hidden");
    video.src = item.src;
    video.load();
    if (shouldPlayVideo) {
      const playAttempt = video.play();
      if (playAttempt && playAttempt.catch) playAttempt.catch(() => {});
    }
    $("storyKicker").textContent = item.kicker;
    $("storyCount").textContent = `Memory film ${item.clip} of 2 • Between the story chapters`;
  } else {
    video.classList.add("hidden");
    artWrap.classList.remove("hidden");
    artwork.src = item.art;
    artwork.alt = item.alt;
    $("storyKicker").textContent = `CHAPTER ${String(item.n).padStart(2,"0")} • ${item.kicker}`;
    $("storyCount").textContent = `Chapter ${item.n} of 18`;
  }

  $("storyTitle").textContent = item.title;
  $("storyText").textContent = item.text;
  $("storyProgressFill").style.width = `${((storyIndex + 1) / storyItems.length) * 100}%`;
  $("storyPrev").disabled = storyIndex === 0;
  $("storyNext").textContent = storyIndex === storyItems.length - 1 ? "Read the story again ↻" : (item.type === "video" ? "Continue the story →" : "Next chapter →");
  showerCherryBlossoms();
}
$("storyNext")?.addEventListener("click", () => {
  storyIndex = storyIndex === storyItems.length - 1 ? 0 : storyIndex + 1;
  renderStory(true);
});
$("storyPrev")?.addEventListener("click", () => {
  storyIndex = Math.max(0, storyIndex - 1);
  renderStory(true);
});
renderStory();

// Gentle continuous cherry-blossom drift across every screen.
function sprinkleAmbientPetals(){const layer=$("petalLayer");if(!layer)return;const petal=document.createElement("span");petal.className="falling-petal ambient-petal";petal.textContent=["🌸","❀","✿"][Math.floor(Math.random()*3)];petal.style.left=Math.random()*100+"vw";petal.style.animationDuration=(7+Math.random()*6)+"s";petal.style.setProperty("--drift",(Math.random()*160-80)+"px");petal.style.setProperty("--spin",(Math.random()*500-250)+"deg");layer.appendChild(petal);setTimeout(()=>petal.remove(),14000);}
setInterval(sprinkleAmbientPetals,650);
