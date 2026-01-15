const API_KEY = "YOUR_API_KEY";

async function getWeather() {
  const city = document.getElementById("city").value;
  const weatherDiv = document.getElementById("weather");

  if (!city) {
    weatherDiv.innerHTML = "Please enter a city name";
    return;
  }

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();

    if (data.cod !== 200) {
      weatherDiv.innerHTML = "City not found";
      return;
    }

    weatherDiv.innerHTML = `
      <h3>${data.name}</h3>
      <p>🌡 Temperature: ${data.main.temp}°C</p>
      <p>☁ Condition: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
    `;
  } catch (err) {
    weatherDiv.innerHTML = "Error fetching weather data";
  }
}
