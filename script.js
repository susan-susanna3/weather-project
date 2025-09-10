const apiKey = "YOUR_API_KEY";

async function getWeather() {
  const city = document.getElementById("cityInput").value || "Hyderabad"; 
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    showWeather({
      city: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      humidity: data.main.humidity,
      description: data.weather[0].description,
      icon: data.weather[0].icon
    });
  } catch (error) {
    document.getElementById("weather").innerHTML = `
      <p style="color: #ffcccb;">⚠️ ${error.message}</p>
    `;
  }
}

function showWeather(weather) {
  const weatherDiv = document.getElementById("weather");

  weatherDiv.innerHTML = `
    <h3>${weather.city}, ${weather.country}</h3>
    <p>🌡 Temperature: ${weather.temp} °C</p>
    <p>💧 Humidity: ${weather.humidity}%</p>
    <p>☁️ Weather: ${weather.description}</p>
    <img src="https://openweathermap.org/img/wn/${weather.icon}@2x.png" alt="Weather icon">
  `;
}
