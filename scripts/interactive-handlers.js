function selectWeek(weekId) {
  appState.activeWeek = weekId;
  saveState();
  renderAll();
}

function selectDay(dayId) {
  appState.activeDay = dayId;
  saveState();
  renderAll();
}

function selectRunPlanDay(dayId) {
  appState.runSelectedDay = dayId;
  saveState();
  renderRunningConditioningSection();
}

function selectRunPreset(presetId) {
  const dayId = appState.runSelectedDay || "sat";
  const plan = getRunDayPlan(appState.activeWeek, dayId);
  plan.presetId = presetId;
  saveState();
  renderRunningConditioningSection();
  const preset = RUN_PRESETS.find(p => p.id === presetId);
  showToast(`Set ${dayId.toUpperCase()} conditioning to ${preset ? preset.title : presetId}`);
}

function updateRunNotes(value) {
  const dayId = appState.runSelectedDay || "sat";
  const plan = getRunDayPlan(appState.activeWeek, dayId);
  plan.notes = value;
  saveState();
}

function toggleSetComplete(dayId, stepNum, setIdx, restSec) {
  const day = DAYS.find(d => d.id === dayId);
  const step = day.steps.find(s => s.stepNum === stepNum);
  const log = getStepLog(appState.activeWeek, dayId, step);

  if (!log.completed[setIdx] && !String(log.reps[setIdx] || "").trim()) {
    const repsInput = document.getElementById(`reps_${dayId}_${stepNum}_${setIdx}`);
    if (repsInput) repsInput.focus();
    showToast(`Enter reps for Set ${setIdx + 1} before marking it complete`);
    return;
  }

  log.completed[setIdx] = !log.completed[setIdx];
  log.suggestionApplied[setIdx] = true;
  if (Array.isArray(log.suggestionNeedsRefresh)) {
    log.suggestionNeedsRefresh[setIdx] = false;
  }
  saveState();
  renderAll();

  if (log.completed[setIdx] && restSec > 0) {
    startRestForStep(restSec);
    showToast(`Set ${setIdx + 1} logged • ${restSec}s rest timer started`);
  }
}

function updateSetWeight(dayId, stepNum, setIdx, val) {
  const day = DAYS.find(d => d.id === dayId);
  const step = day.steps.find(s => s.stepNum === stepNum);
  const log = getStepLog(appState.activeWeek, dayId, step);

  log.weights[setIdx] = Number(val);
  log.suggestionApplied[setIdx] = true;
  if (Array.isArray(log.suggestionNeedsRefresh)) {
    log.suggestionNeedsRefresh[setIdx] = false;
  }
  saveState();
}

function updateSetReps(dayId, stepNum, setIdx, val) {
  const day = DAYS.find(d => d.id === dayId);
  const step = day.steps.find(s => s.stepNum === stepNum);
  const log = getStepLog(appState.activeWeek, dayId, step);

  log.reps[setIdx] = val.trim();
  log.suggestionApplied[setIdx] = true;
  if (Array.isArray(log.suggestionNeedsRefresh)) {
    log.suggestionNeedsRefresh[setIdx] = false;
  }
  saveState();
}

function resetDayLogs() {
  const day = DAYS.find(d => d.id === appState.activeDay);
  if (!appState.walkCompleted) appState.walkCompleted = {};
  delete appState.walkCompleted[`w${appState.activeWeek}_${day.id}`];
  if (day.isRest) {
    saveState();
    renderAll();
    showToast("Rest day has no lifting logs to reset");
    return;
  }
  day.steps.forEach(step => {
    const key = `w${appState.activeWeek}_${day.id}_s${step.stepNum}`;
    delete appState.logs[key];
  });
  saveState();
  renderAll();
  showToast(`Cleared logs for Week ${appState.activeWeek} • ${day.dayName}`);
}

function toggleWalk(dayId) {
  const key = `w${appState.activeWeek}_${dayId}`;
  if (!appState.walkCompleted) appState.walkCompleted = {};
  appState.walkCompleted[key] = !appState.walkCompleted[key];
  saveState();
  renderAll();
  showToast(appState.walkCompleted[key] ? "Additional walk checked" : "Additional walk unchecked");
}
