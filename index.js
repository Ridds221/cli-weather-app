const axios = require('axios');

// Read city name from command line arguments
const city = process.argv[2];

if (!city) {
  console.error("Usage: node index.js <city>");
  process.exit(1);
}

// Insert your OpenWeatherMap API key here
const API_KEY = '1806daf4231d8b7ee52b2935107344e5';

// Construct the API URL (metric units for Celsius)
const URL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

async function fetchWeather() {
  try {
    const response = await axios.get(URL);
    const temp = response.data.main.temp;
    const description = response.data.weather[0].description;
    console.log(`Weather in ${city}: ${temp}°C, ${description}`);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.error(`City "${city}" not found. Please check the city name.`);
    } else {
      console.error("Failed to fetch weather data. Please check your internet connection or try again later.");
    }
    process.exit(1);
  }
}

fetchWeather();
//Test