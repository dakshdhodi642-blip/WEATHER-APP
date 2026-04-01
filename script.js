// 🌦️ Weather text + background
function getWeatherInfo(code) {
  if (code === 0) return { text: "☀️ Clear", bg: "#fbc531" };
  if (code <= 3) return { text: "🌤️ Cloudy", bg: "#74b9ff" };
  if (code <= 48) return { text: "🌫️ Fog", bg: "#636e72" };
  if (code <= 67) return { text: "🌧️ Rain", bg: "#0984e3" };
  if (code <= 77) return { text: "❄️ Snow", bg: "#dfe6e9" };
  return { text: "⛈️ Storm", bg: "#2d3436" };
}

// 📍 Auto load location on start
window.onload = () => {
  getLocation();
};

// 🔍 Search city
async function getWeather() {
  const city = document.getElementById("city").value;

  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  );
  const geoData = await geoRes.json();

  if (!geoData.results) {
    alert("City not found");
    return;
  }

  const lat = geoData.results[0].latitude;
  const lon = geoData.results[0].longitude;
  const name = geoData.results[0].name;

  loadWeather(lat, lon, name);
}

// 📍 Get location
function getLocation() {
  navigator.geolocation.getCurrentPosition((pos) => {
    loadWeather(pos.coords.latitude, pos.coords.longitude, "Your Location");
  });
}

// 🌍 Load weather
async function loadWeather(lat, lon, name) {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
  );

  const data = await res.json();

  const temp = data.current_weather.temperature;
  const wind = data.current_weather.windspeed;
  const code = data.current_weather.weathercode;

  const info = getWeatherInfo(code);

  document.body.style.background = info.bg;

  document.getElementById("weatherBox").classList.remove("hidden");

  document.getElementById("cityName").innerText = name;
  document.getElementById("temp").innerText = "🌡️ " + temp + "°C";
  document.getElementById("desc").innerText = info.text;
  document.getElementById("wind").innerText = "💨 " + wind + " km/h";

  // Forecast
  const forecastDiv = document.getElementById("forecast");
  forecastDiv.innerHTML = "";

  const days = data.daily.time;
  const max = data.daily.temperature_2m_max;
  const min = data.daily.temperature_2m_min;

  for (let i = 0; i < 5; i++) {
    forecastDiv.innerHTML += `
      <div class="card">
        <p>${days[i]}</p>
        <p>${max[i]}° / ${min[i]}°</p>
      </div>
    `;
  }
}