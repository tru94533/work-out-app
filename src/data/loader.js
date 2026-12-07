const dayDataFiles = [
  "monday.json",
  "tuesday.json",
  "wednesday.json",
  "thursday.json",
  "friday.json",
  "weekend.json"
];
const dayDataBaseUrl = new URL(".", document.currentScript.src);
const expectedDayIds = ["mon", "tue", "wed", "thu", "fri", "weekend"];

window.dayDataReady = Promise.all(dayDataFiles.map(async (fileName, index) => {
  const response = await fetch(new URL(fileName, dayDataBaseUrl));
  if (!response.ok) {
    throw new Error(`Could not load ${fileName}: HTTP ${response.status}.`);
  }

  const day = await response.json();
  if (!day || day.id !== expectedDayIds[index]) {
    throw new Error(`${fileName} did not contain the expected day data.`);
  }
  return day;
})).catch(error => {
  console.error("Could not load workout day data.", error);
  const errorElement = document.getElementById("dayDataError")
    || document.getElementById("progressError");
  if (errorElement) {
    errorElement.textContent = "Workout day data could not be loaded. Start the local server and reload this page.";
    errorElement.classList.remove("hidden");
  }
  return null;
});
