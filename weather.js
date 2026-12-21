// ---------- El tiempo (weather.js) ----------
// Usa Open-Meteo (gratuito, sin clave de API):
//   Geocodificación: https://geocoding-api.open-meteo.com
//   Tiempo: https://api.open-meteo.com
const WEATHER_LOC_KEY = "inicio.weatherLocation";

const form = document.getElementById("weather-form");
const input = document.getElementById("weather-location");
const content = document.getElementById("weather-content");

// Códigos de tiempo (WMO) de Open-Meteo traducidos a texto e icono
const WMO = {
  0:  ["Despejado", "☀️"], 1: ["Mayormente despejado", "🌤️"], 2: ["Parcialmente nublado", "⛅"],
  3:  ["Nublado", "☁️"], 45: ["Niebla", "🌫️"], 48: ["Niebla con escarcha", "🌫️"],
  51: ["Llovizna ligera", "🌦️"], 53: ["Llovizna", "🌦️"], 55: ["Llovizna intensa", "🌧️"],
  61: ["Lluvia ligera", "🌦️"], 63: ["Lluvia", "🌧️"], 65: ["Lluvia intensa", "🌧️"],
  71: ["Nieve ligera", "🌨️"], 73: ["Nieve", "🌨️"], 75: ["Nieve intensa", "❄️"],
  80: ["Chubascos", "🌦️"], 81: ["Chubascos", "🌧️"], 82: ["Chubascos fuertes", "⛈️"],
  95: ["Tormenta", "⛈️"], 96: ["Tormenta con granizo", "⛈️"], 99: ["Tormenta con granizo", "⛈️"]
};

async function showWeather(locationName) {
  content.innerHTML = `<p class="muted">Buscando "${locationName}"…</p>`;
  try {
    // 1. Convertir el nombre del lugar en coordenadas
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(locationName)}&count=1&language=es&format=json`
    );
    const geo = await geoRes.json();
    const place = geo.results?.[0];
    if (!place) {
      content.innerHTML = `<p class="muted">No se encontró "${locationName}". Prueba con otro nombre.</p>`;
      return;
    }

    // 2. Obtener el tiempo actual en esas coordenadas
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code`
    );
    const data = await res.json();
    const c = data.current;
    const [desc, icon] = WMO[c.weather_code] || ["—", "🌡️"];

    content.innerHTML = `
      <p class="muted">${place.name}${place.admin1 ? ", " + place.admin1 : ""} (${place.country})</p>
      <div class="weather-main">
        <span class="weather-icon">${icon}</span>
        <span class="weather-temp">${Math.round(c.temperature_2m)}°C</span>
        <span class="weather-desc">${desc}<br>Sensación: ${Math.round(c.apparent_temperature)}°C</span>
      </div>
      <div class="weather-extra">
        <span>💧 ${c.relative_humidity_2m}%</span>
        <span>💨 ${Math.round(c.wind_speed_10m)} km/h</span>
      </div>`;
    localStorage.setItem(WEATHER_LOC_KEY, locationName);
  } catch {
    content.innerHTML = `<p class="muted">No se pudo obtener el tiempo. Comprueba tu conexión.</p>`;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const loc = input.value.trim();
  if (loc) showWeather(loc);
});

// Restaurar la última ubicación guardada
const saved = localStorage.getItem(WEATHER_LOC_KEY);
if (saved) {
  input.value = saved;
  showWeather(saved);
}
