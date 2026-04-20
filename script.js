const searchForm = document.querySelector("#searchForm");
const cityInput = document.querySelector("#cityInput");
const statusMessage = document.querySelector("#statusMessage");
const themeToggle = document.querySelector("#themeToggle");
const currentWeather = {
  placeName: document.querySelector("#placeName"),
  temperature: document.querySelector("#temperature"),
  condition: document.querySelector("#condition"),
  humidity: document.querySelector("#humidity"),
  wind: document.querySelector("#wind"),
  feelsLike: document.querySelector("#feelsLike"),
  uvIndex: document.querySelector("#uvIndex"),
  updatedAt: document.querySelector("#updatedAt"),
  searchedAt: document.querySelector("#searchedAt"),
  art: document.querySelector("#weatherArt"),
};
const forecastList = document.querySelector("#forecastList");
const recentList = document.querySelector("#recentList");
const clearHistory = document.querySelector("#clearHistory");

const weatherCodes = {
  0: ["Clear sky", "sun"],
  1: ["Mostly clear", "sun"],
  2: ["Partly cloudy", "cloud"],
  3: ["Cloudy", "cloud"],
  45: ["Foggy", "fog"],
  48: ["Rime fog", "fog"],
  51: ["Light drizzle", "rain"],
  53: ["Drizzle", "rain"],
  55: ["Heavy drizzle", "rain"],
  61: ["Light rain", "rain"],
  63: ["Rain", "rain"],
  65: ["Heavy rain", "rain"],
  71: ["Light snow", "snow"],
  73: ["Snow", "snow"],
  75: ["Heavy snow", "snow"],
  80: ["Rain showers", "rain"],
  81: ["Showers", "rain"],
  82: ["Heavy showers", "rain"],
  95: ["Thunderstorm", "storm"],
  96: ["Thunderstorm", "storm"],
  99: ["Severe storm", "storm"],
};

let recentSearches = getSavedRecentSearches();

function getSavedRecentSearches() {
  try {
    const savedSearches = JSON.parse(localStorage.getItem("skycastRecent"));
    return Array.isArray(savedSearches) ? savedSearches : [];
  } catch (error) {
    localStorage.removeItem("skycastRecent");
    return [];
  }
}

function setStatus(message) {
  statusMessage.textContent = message;
}

function getWeatherInfo(code) {
  return weatherCodes[code] || ["Changing weather", "cloud"];
}

function weatherIcon(type) {
  const icons = {
    sun: `
      <svg viewBox="0 0 220 220" role="img" aria-label="Sunny">
        <circle cx="110" cy="110" r="52" fill="#ffb703"/>
        <g stroke="#ffb703" stroke-width="13" stroke-linecap="round">
          <path d="M110 22v24M110 174v24M22 110h24M174 110h24M48 48l17 17M155 155l17 17M172 48l-17 17M65 155l-17 17"/>
        </g>
      </svg>`,
    moon: `
      <svg viewBox="0 0 220 220" role="img" aria-label="Clear night">
        <path d="M147 164c-48 0-87-39-87-87 0-21 8-41 20-56-36 13-61 47-61 87 0 51 41 92 92 92 40 0 74-25 87-61-15 12-35 25-51 25z" fill="#dce7ff"/>
        <g fill="#ffd166">
          <circle cx="159" cy="55" r="7"/>
          <circle cx="185" cy="86" r="5"/>
          <circle cx="138" cy="30" r="4"/>
        </g>
      </svg>`,
    cloud: `
      <svg viewBox="0 0 280 220" role="img" aria-label="Cloudy">
        <circle cx="72" cy="67" r="38" fill="#ffd166"/>
        <path d="M69 176c-29 0-52-22-52-49 0-26 20-47 47-49 11-33 43-57 81-57 42 0 77 29 86 68 29 4 51 29 51 59 0 33-27 60-61 60H69z" fill="#d9e7f2"/>
        <path d="M69 176c-29 0-52-22-52-49 0-26 20-47 47-49 11-33 43-57 81-57 42 0 77 29 86 68 29 4 51 29 51 59 0 33-27 60-61 60H69c-19 0-36-7-46-18" fill="none" stroke="#9db2c5" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M76 176h144" fill="none" stroke="#c9dbe8" stroke-width="10" stroke-linecap="round"/>
      </svg>`,
    rain: `
      <svg viewBox="0 0 220 220" role="img" aria-label="Rain">
        <path d="M61 118h95c23 0 41-17 41-39s-18-39-41-39c-10-24-34-40-62-40-36 0-66 29-66 65v6C10 77 0 94 0 114c0 24 19 43 61 43z" transform="translate(11 30)" fill="#bfd4e6" stroke="#87a2b8" stroke-width="8"/>
        <g stroke="#0077b6" stroke-width="10" stroke-linecap="round">
          <path d="M70 170l-12 24M112 170l-12 24M154 170l-12 24"/>
        </g>
      </svg>`,
    storm: `
      <svg viewBox="0 0 220 220" role="img" aria-label="Storm">
        <path d="M61 118h95c23 0 41-17 41-39s-18-39-41-39c-10-24-34-40-62-40-36 0-66 29-66 65v6C10 77 0 94 0 114c0 24 19 43 61 43z" transform="translate(11 28)" fill="#9eb1c4" stroke="#687589" stroke-width="8"/>
        <path d="M113 133l-31 48h30l-12 34 43-56h-31l1-26z" fill="#ffb703"/>
      </svg>`,
    snow: `
      <svg viewBox="0 0 220 220" role="img" aria-label="Snow">
        <path d="M61 118h95c23 0 41-17 41-39s-18-39-41-39c-10-24-34-40-62-40-36 0-66 29-66 65v6C10 77 0 94 0 114c0 24 19 43 61 43z" transform="translate(11 30)" fill="#e7f3fb" stroke="#a9bfd2" stroke-width="8"/>
        <g fill="#55c2ff">
          <circle cx="73" cy="178" r="7"/><circle cx="113" cy="190" r="7"/><circle cx="153" cy="178" r="7"/>
        </g>
      </svg>`,
    fog: `
      <svg viewBox="0 0 220 220" role="img" aria-label="Fog">
        <path d="M61 118h95c23 0 41-17 41-39s-18-39-41-39c-10-24-34-40-62-40-36 0-66 29-66 65v6C10 77 0 94 0 114c0 24 19 43 61 43z" transform="translate(11 20)" fill="#dce7ef" stroke="#aab9c6" stroke-width="8"/>
        <g stroke="#8da0b0" stroke-width="9" stroke-linecap="round">
          <path d="M38 162h145M56 188h126"/>
        </g>
      </svg>`,
  };

  return icons[type] || icons.cloud;
}

function formatDate(dateText) {
  return new Date(dateText).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function renderRecentSearches() {
  recentList.innerHTML = "";
  clearHistory.disabled = recentSearches.length === 0;

  if (!recentSearches.length) {
    recentList.textContent = "Your searched cities will appear here.";
    return;
  }

  recentSearches.forEach((city) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = city;
    button.addEventListener("click", () => loadWeather(city));
    recentList.appendChild(button);
  });
}

function saveRecentSearch(city) {
  recentSearches = [city, ...recentSearches.filter((item) => item.toLowerCase() !== city.toLowerCase())].slice(0, 5);
  localStorage.setItem("skycastRecent", JSON.stringify(recentSearches));
  renderRecentSearches();
}

function clearRecentSearches() {
  recentSearches = [];
  localStorage.removeItem("skycastRecent");
  renderRecentSearches();
}

async function geocodeCity(city) {
  const searchTerm = city.split(",")[0].trim();
  const endpoint = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchTerm)}&count=1&language=en&format=json`;
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error("Could not reach the location service.");
  }

  const data = await response.json();

  if (!data.results || !data.results.length) {
    throw new Error("City not found. Try a nearby major city.");
  }

  return data.results[0];
}

function getLocationLabel(location) {
  return [
    location.name,
    location.admin1,
    location.country,
  ].filter(Boolean).join(", ");
}

async function fetchForecast(location) {
  const params = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,uv_index_max",
    timezone: "auto",
    forecast_days: "5",
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);

  if (!response.ok) {
    throw new Error("Weather data is not available right now.");
  }

  return response.json();
}

function renderForecast(daily) {
  forecastList.innerHTML = "";

  daily.time.forEach((day, index) => {
    const [condition, iconType] = getWeatherInfo(daily.weather_code[index]);
    const forecastDay = document.createElement("article");
    forecastDay.className = "forecast-day";
    forecastDay.innerHTML = `
      <div class="forecast-icon">${weatherIcon(iconType)}</div>
      <div>
        <p class="forecast-date">${formatDate(day)}</p>
        <p class="forecast-temp">${Math.round(daily.temperature_2m_max[index])}&deg; / ${Math.round(daily.temperature_2m_min[index])}&deg;</p>
        <p class="forecast-condition">${condition}</p>
      </div>
    `;
    forecastList.appendChild(forecastDay);
  });
}

function renderWeather(location, data) {
  const [condition, iconType] = getWeatherInfo(data.current.weather_code);
  const cityLabel = `${location.name}${location.country ? `, ${location.country}` : ""}`;
  const searchTime = new Date();
  const currentIconType = data.current.is_day === 0 && iconType === "sun" ? "moon" : iconType;

  currentWeather.placeName.textContent = cityLabel;
  currentWeather.temperature.textContent = Math.round(data.current.temperature_2m);
  currentWeather.condition.textContent = condition;
  currentWeather.humidity.textContent = `${data.current.relative_humidity_2m}%`;
  currentWeather.wind.textContent = `${Math.round(data.current.wind_speed_10m)} km/h`;
  currentWeather.feelsLike.textContent = `${Math.round(data.current.apparent_temperature)} C`;
  currentWeather.uvIndex.textContent = Math.round(data.daily.uv_index_max[0]);
  currentWeather.updatedAt.textContent = `Updated ${new Date(data.current.time).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
  currentWeather.searchedAt.textContent = `Searched at ${searchTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })} on ${searchTime.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;
  currentWeather.art.innerHTML = weatherIcon(currentIconType);

  renderForecast(data.daily);
  saveRecentSearch(location.name);
}

async function loadWeather(city) {
  const cityName = city.trim();

  if (!cityName) {
    return;
  }

  try {
    setStatus("Loading fresh weather data...");
    const location = await geocodeCity(cityName);
    await loadWeatherForLocation(location);
  } catch (error) {
    setStatus(error.message);
  }
}

async function loadWeatherForLocation(location) {
  const forecast = await fetchForecast(location);
  renderWeather(location, forecast);
  cityInput.value = getLocationLabel(location);
  setStatus("");
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loadWeather(cityInput.value);
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("skycastTheme", document.body.classList.contains("dark") ? "dark" : "light");
});

clearHistory.addEventListener("click", clearRecentSearches);

function init() {
  if (localStorage.getItem("skycastTheme") === "dark") {
    document.body.classList.add("dark");
  }

  renderRecentSearches();
  currentWeather.art.innerHTML = weatherIcon("sun");
  loadWeather(recentSearches[0] || "Mumbai");
}

init();
