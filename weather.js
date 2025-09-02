const apiKey = "2b276373471b331c387778f6b017fad3"; 

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("weatherResult");

  if (!city) {
    resultDiv.innerHTML = "<p>⚠️ Please enter a city name.</p>";
    return;
  }

  resultDiv.innerHTML = "<p>🔄 Loading weather data...</p>";

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    displayWeather(data);
    document.getElementById("cityInput").value = "";
  } catch (err) {
    resultDiv.innerHTML = `<p>❌ ${err.message}</p>`;
  }
}

async function getLocationWeather() {
  const resultDiv = document.getElementById("weatherResult");

  if (!navigator.geolocation) {
    resultDiv.innerHTML = "<p>⚠️ Geolocation not supported.</p>";
    return;
  }

  resultDiv.innerHTML = "<p>📍 Getting your location...</p>";

  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
      );

      if (!res.ok) throw new Error("Unable to fetch weather");

      const data = await res.json();
      displayWeather(data);
    } catch (err) {
      resultDiv.innerHTML = `<p>❌ ${err.message}</p>`;
    }
  }, () => {
    resultDiv.innerHTML = "<p>❌ Location access denied.</p>";
  });
}

function displayWeather(data) {
  document.getElementById("weatherResult").innerHTML = `
    <h3>${data.name}, ${data.sys.country}</h3>
    <p>🌡️ Temperature: ${data.main.temp} °C</p>
    <p>🤒 Feels Like: ${data.main.feels_like} °C</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
    <p>☁️ Weather: ${data.weather[0].description}</p>
  `;
}
