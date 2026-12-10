const rateText = document.querySelector("#rate-text");
const weatherText = document.querySelector("#weather-text");
async function loadRate() {
const response = await fetch("https://open.er-api.com/v6/latest/USD");
const data = await response.json();
rateText.textContent = "1 USD = " + data.rates.EGP.toFixed(1) + " EGP";
}
async function loadWeather() {
const response = await fetch(
"https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.24&current=temperature_2m,weather_code"
);
const data = await response.json();
const code = data.current.weather_code;
let sky = "Stormy";
if (code === 0) {
sky = "Sunny";
} else if (code <= 3) {
sky = "Partly cloudy";
} else if (code <= 48) {
sky = "Foggy";
} else if (code <= 67) {
sky = "Rainy";
}
weatherText.textContent = Math.round(data.current.temperature_2m) + " °C · " + sky;
}
loadRate();
loadWeather();