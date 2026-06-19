document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");
  const weatherIcon = document.getElementById("weather-icon");

  const API_KEY = "a498764120c80dce2ac80e1d0c1128ab";

  getWeatherBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) return;

    // Remember two things while making a web request

    // 1. Server may throw you some error.
    // 2. Server/Databases are always on another continent.

    try {
      const data = await fetchWeatherData(city);
      //   displayWeatherData(data);
      const description = displayWeatherData(data);
      weatherUserInterface(description);
    } catch (error) {
      errorFetchingData(error);
    }
  });

  async function fetchWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Response Status : ${response.status}`);
    }

    const data = await response.json();
    return data;
  }

  function displayWeatherData(data) {
    console.log(data);
    weatherInfo.classList.remove("hidden");
    if (!errorMessage.classList.contains("hidden")) {
      errorMessage.classList.add("hidden");
    }

    const { name, main, weather } = data;

    cityNameDisplay.textContent = name;
    temperatureDisplay.textContent = `Temperature : ${main.temp}`;
    descriptionDisplay.textContent = `Description : ${weather[0].description}`;

    return weather[0].description;
  }

  function errorFetchingData(error) {
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden");
    console.log(error);
  }

  function weatherUserInterface(description) {
    const keyDescription = description.toLowerCase();
    weatherIcon.classList.remove("hidden");
    document.body.style.backgroundColor = "white"
    // Apply styling once

    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";

    if (keyDescription.includes("thunderstorm")) {
      weatherIcon.textContent = "⛈️";
      document.body.style.backgroundImage = "url('images/storm.jpg')";
    } else if (keyDescription.includes("drizzle")) {
      weatherIcon.textContent = "🌦️";
      document.body.style.backgroundImage = "url('images/drizzle.jpg')";
    } else if (keyDescription.includes("rain")) {
      weatherIcon.textContent = "🌧️";
      document.body.style.backgroundImage = "url('images/rain.jpg')";
    } else if (keyDescription.includes("snow")) {
      weatherIcon.textContent = "❄️";
      document.body.style.backgroundImage = "url('images/snow.jpg')";
    } else if (keyDescription.includes("cloud")) {
      weatherIcon.textContent = "☁️";
      document.body.style.backgroundImage = "url('images/cloudy.jpg')";
    } else if (keyDescription.includes("clear")) {
      weatherIcon.textContent = "☀️";
      document.body.style.backgroundImage = "url('images/sunny.jpg')";
    } else {
      weatherIcon.textContent = "🌫️";
      document.body.style.backgroundImage = "url('images/fog.jpg')";
    }
  }
});
