async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) return alert("Please enter a city name");

  const API_KEY = "YOUR_API_KEY"; // Replace with your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
      alert("City not found");
      return;
    }

    document.getElementById("weatherBox").style.display = "block";
    document.getElementById("temp").innerHTML = `${data.main.temp}°C`;
    document.getElementById("desc").innerHTML = data.weather[0].description;
    document.getElementById("icon").innerHTML =
      `<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" />`;

    const lat = data.coord.lat;
    const lon = data.coord.lon;

    getClimateAlerts(lat, lon);

  } catch (error) {
    alert("Error fetching weather data");
  }
}

async function getClimateAlerts(lat, lon) {
  const API_KEY = "YOUR_API_KEY";
  const url = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Alerts
    const alertBox = document.getElementById('alerts');
    if (data.alerts && data.alerts.length > 0) {
      alertBox.style.display = "block";
      alertBox.innerHTML = `⚠️ <strong>${data.alerts[0].event}</strong><br>${data.alerts[0].description}`;
    } else {
      alertBox.style.display = "none";
    }

    // Climate details
    document.getElementById('humidity').innerHTML = `Humidity: ${data.current.humidity}%`;
    document.getElementById('wind').innerHTML = `Wind: ${data.current.wind_speed} m/s`;
    document.getElementById('pressure').innerHTML = `Pressure: ${data.current.pressure} hPa`;

  } catch (error) {
    console.log("Climate fetch error", error);
  }
}
