const citySelect = document.getElementById("city-select");
const getWeatherBtn = document.getElementById("get-weather-btn");

const weatherIcon = document.getElementById("weather-icon");
const locationEl = document.getElementById("location");
const weatherMain = document.getElementById("weather-main");
const mainTemperature = document.getElementById("main-temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const windGust = document.getElementById("wind-gust");
const card = document.getElementById("weather-display");

// ---------- Data (must NOT use const/let: tests reassign these) ----------
async function getWeather(city) {
  try {
    const response = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(error);
  }
}

async function showWeather(city) {
  const data = await getWeather(city);

  // Error path: one alert, touch nothing
  if (!data || typeof data !== "object") {
    alert("Something went wrong, please try again later");
    return;
  }

  const w = data.weather?.[0] ?? {};

  setText(locationEl, data.name);
  setText(weatherMain, w.main);
  setText(mainTemperature, data.main?.temp);
  setText(feelsLike, data.main?.feels_like);
  setText(humidity, data.main?.humidity);
  setText(wind, data.wind?.speed);
  setText(windGust, data.wind?.gust);

  if (w.icon) {
    weatherIcon.src = w.icon;
    weatherIcon.alt = w.description ?? "weather icon";
  } else {
    weatherIcon.removeAttribute("src");
    weatherIcon.alt = "N/A";
  }

  playEntrance();
  applyTheme(w.main, w.icon);
}

// ---------- Helpers ----------
function setText(el, value) {
  // ?? keeps 0 as 0, only undefined/null become N/A
  el.textContent = value ?? "N/A";
  el.classList.toggle("na", value == null);
}

function playEntrance() {
  card.classList.add("show");
  card.classList.remove("pop");
  void card.offsetWidth; // force reflow so the animation replays
  card.classList.add("pop");
}

// ---------- Background effects ----------
const fx = document.getElementById("fx");
const ctx = fx.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let particles = [];
let mode = "none";
let W = 0;
let H = 0;

function makeParticle(initial) {
  return {
    x: Math.random() * W,
    y: initial ? Math.random() * H : -10,
    z: Math.random() * 0.8 + 0.4,
    r: Math.random() * 2 + 1,
    t: Math.random() * Math.PI * 2,
  };
}

function seed() {
  const counts = { rain: 170, snow: 110, stars: 100 };
  particles = Array.from({ length: counts[mode] ?? 0 }, () => makeParticle(true));
}

function resize() {
  W = fx.width = window.innerWidth;
  H = fx.height = window.innerHeight;
  seed();
}

function frame() {
  ctx.clearRect(0, 0, W, H);

  for (const p of particles) {
    if (mode === "rain") {
      ctx.strokeStyle = "rgba(190, 215, 255, 0.45)";
      ctx.lineWidth = p.z;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - 2 * p.z, p.y + 14 * p.z);
      ctx.stroke();
      p.y += 12 * p.z;
      p.x -= 1.5 * p.z;
    } else if (mode === "snow") {
      p.t += 0.02;
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
      ctx.fill();
      p.y += 1.2 * p.z;
      p.x += Math.sin(p.t) * 0.6;
    } else if (mode === "stars") {
      p.t += 0.03;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.4 + 0.6 * Math.abs(Math.sin(p.t))})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    if (p.y > H || p.x < -20) {
      p.y = -10;
      p.x = Math.random() * W;
    }
  }
  requestAnimationFrame(frame);
}

function applyTheme(main = "", icon = "") {
  const m = String(main).toLowerCase();
  const isNight = /n\.png$/.test(String(icon));
  let theme = "default";

  if (m === "clear") {
    theme = isNight ? "clear-night" : "clear-day";
    mode = isNight ? "stars" : "none";
  } else if (m === "clouds") {
    theme = "clouds";
    mode = "none";
  } else if (m === "rain" || m === "drizzle") {
    theme = "rain";
    mode = "rain";
  } else if (m === "thunderstorm") {
    theme = "storm";
    mode = "rain";
  } else if (m === "snow") {
    theme = "snow";
    mode = "snow";
  } else if (["mist", "fog", "haze", "smoke"].includes(m)) {
    theme = "mist";
    mode = "none";
  } else {
    mode = "none";
  }

  document.body.dataset.theme = theme;
  seed();
}

// ---------- Interaction ----------
getWeatherBtn.addEventListener("click", async (e) => {
  const city = citySelect.value;
  if (!city) return;

  const rect = getWeatherBtn.getBoundingClientRect();
  const dot = document.createElement("span");
  dot.className = "ripple";
  dot.style.left = `${e.clientX - rect.left - 10}px`;
  dot.style.top = `${e.clientY - rect.top - 10}px`;
  getWeatherBtn.appendChild(dot);
  setTimeout(() => dot.remove(), 600);

  getWeatherBtn.classList.add("loading");
  try {
    await showWeather(city);
  } finally {
    getWeatherBtn.classList.remove("loading");
  }
});

if (!reduceMotion) {
  document.addEventListener("pointermove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 12;
    const y = (e.clientY / window.innerHeight - 0.5) * -12;
    document.documentElement.style.setProperty("--tx", `${x}deg`);
    document.documentElement.style.setProperty("--ty", `${y}deg`);
  });
}

window.addEventListener("resize", resize);
resize();
if (!reduceMotion) frame();
