// ==========================================
// 1. CONFIGURATION DU JEU ET CALENDRIER
// ==========================================
const MAX_ATTEMPTS = 6;
const STORAGE_KEY = "sutom_daily_game";
const STREAK_KEY = "sutom_user_streak";
const STATS_KEY = "sutom_user_stats";

const START_DATE = new Date("2027-01-01");

const WORD_CALENDAR = {
  "2027-01-01": "LE DINER DE CONS",
  "2027-01-02": "TITANIC",
  "2027-01-03": "INTOUCHABLES",
  "2027-01-04": "LE ROI LION",
  "2027-01-05": "AVATAR",
  "2027-01-06": "LES VISITEURS",
  "2027-01-07": "LE DINER DE CONS",
  "2027-01-08": "STAR WARS",
  "2027-01-09": "LE HOBBIT",
  "2027-01-10": "CHICKEN RUN",
  "2027-01-11": "ROCKY",
  "2027-01-12": "LES BRONZES",
  "2027-01-13": "SOS FANTOME",
  "2027-01-14": "JURASSIC PARK",
  "2027-01-15": "RETOUR VERS LE FUTUR",
  "2027-01-16": "LE PARRAIN",
  "2027-01-17": "FORREST GUMP",
  "2027-01-18": "GLADIATOR",
  "2027-01-19": "PIRATES DES CARAIBES",
  "2027-01-20": "LE MONDE DE NEMO",
  "2027-01-21": "RATATOUILLE",
  "2027-01-22": "TOY STORY",
  "2027-01-23": "SHREK",
  "2027-01-24": "MADAGASCAR",
  "2027-01-25": "DOUZE HOMMES EN COLERE",
  "2027-01-26": "LA REINE DES NEIGES",
  "2027-01-27": "VICE VERSA",
  "2027-01-28": "COCO",
  "2027-01-29": "ENCANTO",
  "2027-01-30": "VAIANA",
  "2027-01-31": "LES TUCHE",
  "2027-02-01": "CAMPING",
  "2027-02-02": "LE CORNIAUD",
  "2027-02-03": "LA GRANDE VADROUILLE",
  "2027-02-04": "LA LISTE DE SCHINDLER",
  "2027-02-05": "PULP FICTION",
  "2027-02-06": "LES BRONZES FONT DU SKI",
  "2027-02-07": "FIGHT CLUB",
  "2027-02-08": "MATRIX",
  "2027-02-09": "TAXI",
  "2027-02-10": "LE CINQUIEME ELEMENT",
  "2027-02-11": "LE GRAND BLEU",
  "2027-02-12": "LÉON",
  "2027-02-13": "LE PROFESSIONNEL",
  "2027-02-14": "LA BOUM",
  "2027-02-15": "LES CHORISTES",
  "2027-02-16": "INCEPTION",
  "2027-02-17": "INTERSTELLAR",
  "2027-02-18": "THE DARK KNIGHT",
  "2027-02-19": "IRON MAN",
  "2027-02-20": "AVENGERS",
  "2027-02-21": "LA LIGNE VERTE",
  "2027-02-22": "SPIDER MAN",
  "2027-02-23": "LE VOYAGE DE CHIHIRO",
  "2027-02-24": "BATMAN",
  "2027-02-25": "SUPERMAN",
  "2027-02-26": "WONDER WOMAN",
  "2027-02-27": "BLACK PANTHER",
  "2027-02-28": "DOCTOR STRANGE",
  "2027-03-01": "LES GARDIENS DE LA GALAXIE",
  "2027-03-02": "GOLDENEYE",
  "2027-03-03": "SKYFALL",
  "2027-03-04": "MISSION IMPOSSIBLE",
  "2027-03-05": "TOP GUN",
  "2027-03-06": "KILL BILL",
  "2027-03-07": "PSYCHOSE",
  "2027-03-08": "RAMBO",
  "2027-03-09": "TERMINATOR",
  "2027-03-10": "ALIEN",
  "2027-03-11": "PREDATOR",
  "2027-03-12": "LES TEMPS MODERNES",
  "2027-03-13": "LES DENTS DE LA MER",
  "2027-03-14": "INDIANA JONES",
  "2027-03-15": "WALL E",
  "2027-03-16": "LA MOME",
  "2027-03-17": "KING KONG",
  "2027-03-18": "GODZILLA",
  "2027-03-19": "TRANSFORMERS",
  "2027-03-20": "FAST AND FURIOUS",
  "2027-03-21": "MAD MAX",
  "2027-03-22": "LE SILENCE DES AGNEAUX",
  "2027-03-23": "SEVEN",
  "2027-03-24": "APOCALYPSE NOW",
  "2027-03-25": "SHINING",
  "2027-03-26": "LE DICTATEUR",
  "2027-03-27": "SIXIEME SENS",
  "2027-03-28": "USUAL SUSPECTS",
  "2027-03-29": "TOY STORY",
  "2027-03-30": "CHANTONS SOUS LA PLUIE",
  "2027-03-31": "LE LOUP DE WALL STREET",
};

const FALLBACK_WORD = "SUTOM";

const KEYBOARD_LAYOUT = [
  ["A", "Z", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["Q", "S", "D", "F", "G", "H", "J", "K", "L", "M"],
  ["ENTER", "W", "X", "C", "V", "B", "N", "BACKSPACE"]
];

// ==========================================
// 2. VARIABLES D'ÉTAT GLOBALES
// ==========================================
let currentDayIndex = -1;
let SECRET_WORD = "";        // Mot ou expression complète (ex: "LOS ANGELES")
let WORD_LENGTH = 0;         // Longueur réelle sans les espaces (ex: 10)
let currentAttempt = 0;
let currentGuess = "";       // Lettres saisies par le joueur (sans espaces)
let gameOver = false;
let guessesHistory = [];
let keyStateMap = {};

// Éléments du DOM
const grid = document.getElementById("grid");
const messageEl = document.getElementById("message");
const dayNumberEl = document.getElementById("day-number");
const shareBtn = document.getElementById("share-btn");
const streakCountEl = document.getElementById("streak-count");
const keyboardEl = document.getElementById("keyboard");

// ==========================================
// 3. GESTION DES STATISTIQUES ET SÉRIE
// ==========================================
function getStats() {
  const saved = localStorage.getItem(STATS_KEY);
  if (!saved) {
    return {
      played: 0,
      wins: 0,
      currentStreak: 0,
      maxStreak: 0,
      guesses: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 }
    };
  }
  try {
    return JSON.parse(saved);
  } catch (e) {
    return { played: 0, wins: 0, currentStreak: 0, maxStreak: 0, guesses: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 } };
  }
}

function recordGameResult(hasWon, attemptCount) {
  const { dayNumber } = getDayInfo();
  if (localStorage.getItem(`stats_recorded_${dayNumber}`)) return; // Évite d'enregistrer deux fois le même jour

  const stats = getStats();
  stats.played += 1;

  if (hasWon) {
    stats.wins += 1;
    stats.currentStreak += 1;
    if (stats.currentStreak > stats.maxStreak) {
      stats.maxStreak = stats.currentStreak;
    }
    stats.guesses[attemptCount] = (stats.guesses[attemptCount] || 0) + 1;
  } else {
    stats.currentStreak = 0; // Réinitialise la série en cas de défaite
  }

  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  localStorage.setItem(`stats_recorded_${dayNumber}`, "true");
  
  // Synchronise aussi l'ancienne clé STREAK_KEY pour la barre de titre
  localStorage.setItem(STREAK_KEY, JSON.stringify({ count: stats.currentStreak, lastDayPlayed: currentDayIndex }));

  updateStatsDisplay();
}

function updateStatsDisplay() {
  const stats = getStats();

  if (streakCountEl) streakCountEl.textContent = stats.currentStreak;

  const playedEl = document.getElementById("stat-played");
  const winrateEl = document.getElementById("stat-winrate");
  const streakEl = document.getElementById("stat-streak");
  const maxStreakEl = document.getElementById("stat-max-streak");

  if (playedEl) playedEl.textContent = stats.played;
  if (winrateEl) {
    const winRate = stats.played > 0 ? Math.round((stats.wins / stats.played) * 100) : 0;
    winrateEl.textContent = `${winRate}%`;
  }
  if (streakEl) streakEl.textContent = stats.currentStreak;
  if (maxStreakEl) maxStreakEl.textContent = stats.maxStreak;

  // Histogramme
  const distContainer = document.getElementById("guess-distribution");
  if (!distContainer) return;
  distContainer.innerHTML = "";

  const maxVal = Math.max(...Object.values(stats.guesses), 1);

  for (let i = 1; i <= MAX_ATTEMPTS; i++) {
    const count = stats.guesses[i] || 0;
    const percentage = Math.max((count / maxVal) * 100, 7);

    const row = document.createElement("div");
    row.className = "dist-row";
    row.innerHTML = `
      <span>${i}</span>
      <div class="dist-bar-container">
        <div class="dist-bar ${count === 0 ? 'zero' : ''}" style="width: ${count === 0 ? '100%' : percentage + '%'}">
          ${count}
        </div>
      </div>
    `;
    distContainer.appendChild(row);
  }
}

// ==========================================
// 4. FONCTIONS DATES & SAUVEGARDE
// ==========================================
function getFormattedDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDayInfo() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dateKey = getFormattedDate(today);
  const start = new Date(START_DATE);
  start.setHours(0, 0, 0, 0);
  
  const diffTime = today - start;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const dayNumber = Math.max(1, diffDays + 1);

  const word = WORD_CALENDAR[dateKey] || FALLBACK_WORD;

  return { dayNumber, word, diffDays };
}

function saveGameState() {
  const gameState = {
    dayIndex: currentDayIndex,
    guesses: Array.from(grid.children)
      .slice(0, currentAttempt + (gameOver ? 1 : 0))
      .map(row => {
        let guessText = "";
        for (let i = 0; i < SECRET_WORD.length; i++) {
          if (SECRET_WORD[i] !== " ") {
            guessText += row.children[i].textContent || "";
          }
        }
        return guessText;
      }),
    gameOver: gameOver,
    hasWon: gameOver && currentGuess === SECRET_WORD.replace(/ /g, "")
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
}

function loadGameState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return null;

  try {
    const gameState = JSON.parse(saved);
    if (gameState.dayIndex === currentDayIndex) {
      return gameState;
    }
  } catch (e) {
    console.error("Erreur de lecture de la sauvegarde", e);
  }
  return null;
}

// ==========================================
// 5. INITIALISATION DU JEU & CLAVIER
// ==========================================
function setupDailyGame() {
  const { dayNumber, word, diffDays } = getDayInfo();

  if (currentDayIndex === diffDays) return;

  currentDayIndex = diffDays;
  SECRET_WORD = word.toUpperCase();
  WORD_LENGTH = SECRET_WORD.replace(/ /g, "").length; // Nb de lettres hors espaces
  currentAttempt = 0;
  currentGuess = "";
  gameOver = false;
  guessesHistory = [];
  keyStateMap = {};

  if (dayNumberEl) dayNumberEl.textContent = `n°${dayNumber}`;
  if (shareBtn) shareBtn.style.display = "none";

  initGrid();
  createKeyboard();
  setMessage("");
  updateStatsDisplay();

  const savedState = loadGameState();
  if (savedState) {
    savedState.guesses.forEach(guess => {
      currentGuess = guess;
      submitGuess(true);
    });

    if (savedState.gameOver) {
      gameOver = true;
      if (savedState.hasWon) {
        setMessage("Gagné ! 🎉");
      } else {
        setMessage(`Perdu ! Le mot était : ${SECRET_WORD}`);
      }
      showShareButton();
    }
  }
}

function initGrid() {
  grid.innerHTML = ""; 

  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    const row = document.createElement("div");
    row.className = "row";
    row.style.display = "flex";
    row.style.gap = "6px";
    row.style.justifyContent = "center";

    for (let j = 0; j < SECRET_WORD.length; j++) {
      const char = SECRET_WORD[j];

      if (char === " ") {
        // Séparateur invisible
        const spaceEl = document.createElement("div");
        spaceEl.className = "space-separator";
        row.appendChild(spaceEl);
      } else {
        // Case classique de lettre
        const cell = document.createElement("div");
        cell.className = "cell";
        row.appendChild(cell);
      }
    }
    grid.appendChild(row);
  }
}

function createKeyboard() {
  if (!keyboardEl) return;
  keyboardEl.innerHTML = "";

  KEYBOARD_LAYOUT.forEach(rowKeys => {
    const rowEl = document.createElement("div");
    rowEl.className = "keyboard-row";

    rowKeys.forEach(key => {
      const keyBtn = document.createElement("button");
      keyBtn.className = "key";
      keyBtn.dataset.key = key;

      if (key === "ENTER") {
        keyBtn.textContent = "ENTRÉE";
        keyBtn.classList.add("key-large");
      } else if (key === "BACKSPACE") {
        keyBtn.textContent = "⌫";
        keyBtn.classList.add("key-large");
      } else {
        keyBtn.textContent = key;
      }

      keyBtn.addEventListener("click", () => handleInput(key));
      rowEl.appendChild(keyBtn);
    });

    keyboardEl.appendChild(rowEl);
  });
}

function updateKeyboardColors() {
  if (!keyboardEl) return;
  const keys = keyboardEl.querySelectorAll(".key");

  keys.forEach(keyBtn => {
    const keyVal = keyBtn.dataset.key;
    const state = keyStateMap[keyVal];

    if (state) {
      keyBtn.classList.remove("correct", "present", "absent");
      keyBtn.classList.add(state);
    }
  });
}

function updateRow() {
  setMessage("");
  const row = grid.children[currentAttempt];
  
  let guessIndex = 0;
  for (let i = 0; i < SECRET_WORD.length; i++) {
    const targetChar = SECRET_WORD[i];
    const cell = row.children[i];

    if (targetChar === " ") {
      continue; // Saute l'espace
    }

    const prevChar = cell.textContent;
    const newChar = currentGuess[guessIndex] || "";

    cell.textContent = newChar;

    if (newChar !== "" && prevChar === "") {
      cell.classList.add("pop");
      setTimeout(() => cell.classList.remove("pop"), 100);
    }

    guessIndex++;
  }
}

function triggerShake() {
  const row = grid.children[currentAttempt];
  row.classList.add("shake");
  setTimeout(() => row.classList.remove("shake"), 400);
}

// ==========================================
// 6. GESTION DES ENTRÉES & DU REPLAY
// ==========================================
function handleInput(key) {
  if (gameOver) return;

  const upperKey = key.toUpperCase();

  if (upperKey === "ENTER") {
    if (currentGuess.length === WORD_LENGTH) {
      submitGuess();
    } else {
      triggerShake();
      setMessage(`Le mot doit faire ${WORD_LENGTH} lettres !`);
    }
  } else if (upperKey === "BACKSPACE") {
    currentGuess = currentGuess.slice(0, -1);
    updateRow();
  } else if (/^[A-Z]$/.test(upperKey) && currentGuess.length < WORD_LENGTH) {
    currentGuess += upperKey;
    updateRow();
  }
}

document.addEventListener("keydown", (e) => {
  handleInput(e.key);
});

function submitGuess(isRestoring = false) {
  const row = grid.children[currentAttempt];
  
  // Reconstitution de la chaîne complète avec espaces pour la comparaison
  let fullGuessWithSpaces = "";
  let guessIdx = 0;
  for (let i = 0; i < SECRET_WORD.length; i++) {
    if (SECRET_WORD[i] === " ") {
      fullGuessWithSpaces += " ";
    } else {
      fullGuessWithSpaces += currentGuess[guessIdx];
      guessIdx++;
    }
  }

  const targetLetters = SECRET_WORD.split("");
  const guessLetters = fullGuessWithSpaces.split("");
  const result = Array(SECRET_WORD.length).fill("absent");

  // Pass 1: Bien placées
  for (let i = 0; i < SECRET_WORD.length; i++) {
    if (targetLetters[i] === " ") continue;
    if (guessLetters[i] === targetLetters[i]) {
      result[i] = "correct";
      targetLetters[i] = null;
    }
  }

  // Pass 2: Mal placées
  for (let i = 0; i < SECRET_WORD.length; i++) {
    if (targetLetters[i] === " " || result[i] === "correct") continue;
    const index = targetLetters.indexOf(guessLetters[i]);
    if (index !== -1) {
      result[i] = "present";
      targetLetters[index] = null;
    }
  }

  // Application aux cases et clavier (Restauration directe vs Animation)
  if (isRestoring) {
    for (let i = 0; i < SECRET_WORD.length; i++) {
      if (SECRET_WORD[i] === " ") continue;
      const cell = row.children[i];
      const letter = guessLetters[i];
      const status = result[i];

      cell.textContent = letter;
      cell.classList.add(status);

      const currentState = keyStateMap[letter];
      if (status === "correct") keyStateMap[letter] = "correct";
      else if (status === "present" && currentState !== "correct") keyStateMap[letter] = "present";
      else if (status === "absent" && !currentState) keyStateMap[letter] = "absent";
    }
    updateKeyboardColors();
  } else {
    // Animation en cascade séquentielle de la 1ère à la dernière case
    let animIndex = 0;
    for (let i = 0; i < SECRET_WORD.length; i++) {
      if (SECRET_WORD[i] === " ") continue;

      const cell = row.children[i];
      const letter = guessLetters[i];
      const status = result[i];

      setTimeout(() => {
        cell.classList.add("flip", status);
        cell.textContent = letter;

        const currentState = keyStateMap[letter];
        if (status === "correct") keyStateMap[letter] = "correct";
        else if (status === "present" && currentState !== "correct") keyStateMap[letter] = "present";
        else if (status === "absent" && !currentState) keyStateMap[letter] = "absent";

        updateKeyboardColors();
      }, animIndex * 200);

      animIndex++;
    }
  }

  // Historique d'émojis (pour le partage)
  const emojiMap = { correct: "🟥", present: "🟨", absent: "⬛" };
  const rowEmojis = result.filter((_, idx) => SECRET_WORD[idx] !== " ").map(type => emojiMap[type]).join("");
  guessesHistory.push(rowEmojis);

  const colorDelay = isRestoring ? 0 : WORD_LENGTH * 200;

  // ==========================================
  // CONDITIONS DE FIN (VICTOIRE / DÉFAITE)
  // ==========================================
  if (fullGuessWithSpaces === SECRET_WORD) {
    gameOver = true;
    if (!isRestoring) {
      recordGameResult(true, currentAttempt + 1); // Victoire
    }

    setTimeout(() => {
      row.classList.add("win");
      if (!isRestoring) setMessage("Gagné ! 🎉");
      showShareButton();
    }, colorDelay);

  } else if (currentAttempt === MAX_ATTEMPTS - 1) {
    gameOver = true;
    if (!isRestoring) {
      recordGameResult(false, MAX_ATTEMPTS); // Défaite
    }

    setTimeout(() => {
      if (!isRestoring) setMessage(`Perdu ! Le mot était : ${SECRET_WORD}`);
      showShareButton();
    }, colorDelay);

  } else {
    currentAttempt++;
    currentGuess = "";
  }

  if (!isRestoring) {
    saveGameState();
  }
}

function setMessage(msg) {
  if (messageEl) messageEl.textContent = msg;
}

// ==========================================
// 7. PARTAGE DE SCORE
// ==========================================
function generateShareText() {
  const { dayNumber } = getDayInfo();
  const stats = getStats();
  const score = (currentGuess === SECRET_WORD.replace(/ /g, "")) ? guessesHistory.length : "X";
  
  let text = `Mutos n°${dayNumber} ${score}/${MAX_ATTEMPTS} 📅 Série : ${stats.currentStreak} j\n\n`;
  text += guessesHistory.join("\n");
  text += `\n\nJouer : ${window.location.href}`;
  
  return text;
}

function showShareButton() {
  if (!shareBtn) return;
  shareBtn.style.display = "inline-block";
  
  shareBtn.onclick = async () => {
    const textToCopy = generateShareText();
    
    if (navigator.share) {
      try {
        await navigator.share({ text: textToCopy });
      } catch (err) {
        // Annulé par l'utilisateur
      }
    } else if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(textToCopy).then(() => {
        setMessage("Score copié dans le presse-papier ! 📋");
      }).catch(() => {
        fallbackCopyTextToClipboard(textToCopy);
      });
    } else {
      fallbackCopyTextToClipboard(textToCopy);
    }
  };
}

function fallbackCopyTextToClipboard(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand("copy");
    setMessage("Score copié dans le presse-papier ! 📋");
  } catch (err) {
    setMessage("Erreur lors de la copie du score.");
  }
  document.body.removeChild(textArea);
}

// ==========================================
// 8. INITIALISATION DES MODALES ET DÉMARRAGE
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // RÈGLES
  const rulesBtn = document.getElementById("rules-btn");
  const rulesModal = document.getElementById("rules-modal");
  const closeRules = document.getElementById("close-rules");

  if (rulesBtn && rulesModal && closeRules) {
    rulesBtn.addEventListener("click", () => rulesModal.classList.add("active"));
    closeRules.addEventListener("click", () => rulesModal.classList.remove("active"));
    window.addEventListener("click", (e) => {
      if (e.target === rulesModal) rulesModal.classList.remove("active");
    });
  }

  // STATISTIQUES
  const statsBtn = document.getElementById("stats-btn");
  const statsModal = document.getElementById("stats-modal");
  const closeStats = document.getElementById("close-stats");

  if (statsBtn && statsModal && closeStats) {
    statsBtn.addEventListener("click", () => {
      updateStatsDisplay();
      statsModal.classList.add("active");
    });

    closeStats.addEventListener("click", () => statsModal.classList.remove("active"));
    window.addEventListener("click", (e) => {
      if (e.target === statsModal) statsModal.classList.remove("active");
    });
  }
});

// Lancement du jeu
setupDailyGame();
setInterval(setupDailyGame, 60000);
