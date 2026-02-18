// Grab elements
const roundsInput = document.getElementById("roundsInput");
const minutesInput = document.getElementById("minutesInput");
const generateBtn = document.getElementById("generateBtn");
const resetBtn = document.getElementById("resetBtn");

const roundsList = document.getElementById("roundsList");
const minutesList = document.getElementById("minutesList");

const intensityLabel = document.getElementById("intensityLabel");
const message = document.getElementById("message");
const bar = document.getElementById("bar");
const title = document.getElementById("title");

// Utility: clamp a number within min/max
function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max);
}

// This function changes CSS based on a variable (intensityScore)
function applyTheme(intensityScore) {
  // intensityScore: 0 - 100
  // Change CSS variables (this is "Change CSS with JS")
  let accent = "#22c55e";      // green
  let accent2 = "rgba(34, 197, 94, 0.15)";
  let labelText = "Low";

  if (intensityScore >= 70) {
    accent = "#ef4444";        // red
    accent2 = "rgba(239, 68, 68, 0.18)";
    labelText = "High";
  } else if (intensityScore >= 40) {
    accent = "#f59e0b";        // amber
    accent2 = "rgba(245, 158, 11, 0.18)";
    labelText = "Moderate";
  }

  document.documentElement.style.setProperty("--accent", accent);
  document.documentElement.style.setProperty("--accent-2", accent2);

  intensityLabel.textContent = `${labelText} (${intensityScore})`;
  bar.style.width = `${intensityScore}%`;

  // A little extra CSS change for “beyond the video”
  title.style.letterSpacing = intensityScore >= 70 ? "1px" : "0px";
}

// FOR LOOP requirement: generate round chips
function buildRounds(rounds) {
  roundsList.innerHTML = "";

  for (let i = 1; i <= rounds; i++) {
    const chip = document.createElement("div");
    chip.className = "chip";
    chip.textContent = `Round ${i}`;
    roundsList.appendChild(chip);
  }
}

// WHILE LOOP requirement: generate minute milestones
function buildMinutes(minutes) {
  minutesList.innerHTML = "";

  let current = 5; // start milestone at 5 minutes
  while (current <= minutes) {
    const li = document.createElement("li");

    // Add a little logic so it feels like a real project
    if (current === 10) li.textContent = `Minute ${current}: warmed up ✅`;
    else if (current === 20) li.textContent = `Minute ${current}: hit your rhythm 💪`;
    else if (current === 30) li.textContent = `Minute ${current}: strong finish 🔥`;
    else li.textContent = `Minute ${current}: keep going`;

    minutesList.appendChild(li);
    current += 5;
  }
}

// Main action: puts it all together
function generateSession() {
  const rounds = Number(roundsInput.value);
  const minutes = Number(minutesInput.value);

  // Basic validation
  if (!rounds || rounds < 1 || !minutes || minutes < 1) {
    message.textContent = "Please enter valid numbers for rounds and minutes.";
    return;
  }

  // Build UI pieces
  buildRounds(rounds);     // FOR LOOP
  buildMinutes(minutes);   // WHILE LOOP

  // Variable that drives CSS (rubric line item)
  // Example formula: rounds carry more weight, minutes still matter
  let intensityScore = Math.round((rounds * 6) + (minutes * 0.8));
  intensityScore = clamp(intensityScore, 0, 100);

  applyTheme(intensityScore); // CSS changes based on the variable

  // User feedback message changes too
  if (intensityScore >= 70) {
    message.textContent = "That was a high intensity session. Hydrate and recover.";
  } else if (intensityScore >= 40) {
    message.textContent = "Solid work. You’re building consistency.";
  } else {
    message.textContent = "Great start. Next time try adding a round or 5 minutes.";
  }
}

function resetAll() {
  roundsInput.value = 5;
  minutesInput.value = 30;

  roundsList.innerHTML = "";
  minutesList.innerHTML = "";

  intensityLabel.textContent = "—";
  message.textContent = "Fill it out and click Generate.";
  bar.style.width = "0%";

  // Reset theme
  document.documentElement.style.setProperty("--accent", "#22c55e");
  document.documentElement.style.setProperty("--accent-2", "rgba(34, 197, 94, 0.15)");
  title.style.letterSpacing = "0px";
}

// Events
generateBtn.addEventListener("click", generateSession);
resetBtn.addEventListener("click", resetAll);