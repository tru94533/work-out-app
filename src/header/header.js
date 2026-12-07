const headerMarkupUrl = new URL("header.html", document.currentScript.src);

window.headerReady = fetch(headerMarkupUrl)
  .then(response => {
    if (!response.ok) {
      throw new Error(`Header request failed with status ${response.status}.`);
    }
    return response.text();
  })
  .then(markup => {
    const placeholder = document.getElementById("appHeader");
    if (!placeholder) {
      throw new Error("The app header placeholder was not found.");
    }

    const template = document.createElement("template");
    template.innerHTML = markup.trim();
    const header = template.content.firstElementChild;
    if (!header || header.tagName !== "HEADER") {
      throw new Error("The shared header file did not contain a header element.");
    }
    placeholder.replaceWith(template.content);

    try {
      const activeProfile = ProfileStore.getActiveProfile();
      const rawProfile = activeProfile
        ? localStorage.getItem(ProfileStore.getIntakeStorageKey(activeProfile.id))
        : null;
      const profile = rawProfile ? JSON.parse(rawProfile) : null;
      const startDate = ProgramCalendar.getStartDate(profile);
      if (startDate) {
        const range = ProgramCalendar.formatDateRange(startDate, ProgramCalendar.addDays(startDate, 27));
        document.getElementById("programDateRange").textContent = `4-WEEK BLOCK • ${range}`;
        document.title = `4-Week Dumbbell Hypertrophy Workspace | ${range}`;
      }
    } catch (error) {
      console.warn("Could not display the dynamic program date range.", error);
    }

    return true;
  })
  .catch(error => {
    console.error("Could not load the shared app header.", error);
    const placeholder = document.getElementById("appHeader");
    if (placeholder) {
      placeholder.textContent = "The app header could not be loaded. Start the local server and reload this page.";
      placeholder.setAttribute("role", "alert");
    }
    return false;
  });

let timerSeconds = 90;
let timerDefault = 90;
let timerInterval = null;
let isTimerRunning = false;

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function updateTimerUI() {
  const display = document.getElementById("timerDisplay");
  const btn = document.getElementById("timerToggleBtn");
  const box = document.getElementById("timerBox");
  if (!display || !btn || !box) return;

  display.textContent = formatTime(timerSeconds);
  btn.textContent = isTimerRunning ? "Pause" : "Start";
  btn.dataset.state = isTimerRunning ? "running" : "idle";

  if (timerSeconds === 0) {
    box.dataset.done = "true";
    display.dataset.done = "true";
  } else {
    box.dataset.done = "false";
    display.dataset.done = "false";
  }
}

function playTimerChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch (e) {
    // Ignore if browser blocks audio before gesture.
  }
}

function toggleTimer() {
  if (isTimerRunning) {
    clearInterval(timerInterval);
    isTimerRunning = false;
  } else {
    if (timerSeconds === 0) timerSeconds = timerDefault;
    isTimerRunning = true;
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        updateTimerUI();
        if (timerSeconds === 0) {
          clearInterval(timerInterval);
          isTimerRunning = false;
          updateTimerUI();
          playTimerChime();
          showToast("Rest complete — ready for next set!");
        }
      }
    }, 1000);
  }
  updateTimerUI();
}

function setTimer(sec) {
  clearInterval(timerInterval);
  isTimerRunning = false;
  timerDefault = sec;
  timerSeconds = sec;
  updateTimerUI();
}

function startRestForStep(sec) {
  setTimer(sec);
  toggleTimer();
}

function resetTimer() {
  clearInterval(timerInterval);
  isTimerRunning = false;
  timerSeconds = timerDefault;
  updateTimerUI();
}
