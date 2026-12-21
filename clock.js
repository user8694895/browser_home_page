// ---------- Reloj y fecha (clock.js) ----------
const clockEl = document.getElementById("clock");
const dateEl = document.getElementById("date");

function updateClock() {
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString("es-ES", {
    hour: "2-digit", minute: "2-digit"
  });
  dateEl.textContent = now.toLocaleDateString("es-ES", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}
updateClock();
setInterval(updateClock, 1000);
