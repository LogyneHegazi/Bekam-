const cities = {
Cairo: { lat: 30.04, lon: 31.24 },
Giza: { lat: 30.01, lon: 31.21 },
Luxor: { lat: 25.69, lon: 32.64 },
Aswan: { lat: 24.09, lon: 32.90 }
};
const sites = [
{ city: "Cairo", type: "Indoor" },
{ city: "Cairo", type: "Indoor" },
{ city: "Cairo", type: "Outdoor" },
{ city: "Giza", type: "Indoor" },
{ city: "Giza", type: "Outdoor" },
{ city: "Giza", type: "Outdoor" },
{ city: "Luxor", type: "Outdoor" },
{ city: "Luxor", type: "Outdoor" },
{ city: "Luxor", type: "Indoor" },
{ city: "Aswan", type: "Outdoor" },
{ city: "Aswan", type: "Outdoor" },
{ city: "Aswan", type: "Indoor" }
];
const pills = document.querySelectorAll(".pill-btn");
const siteRows = document.querySelectorAll(".site-row");
const weatherCity = document.querySelector("#weather-city");
const weatherTemp = document.querySelector("#weather-temp");
const weatherDesc = document.querySelector("#weather-desc");
const weatherNote = document.querySelector("#weather-note");
// Use case 1
async function loadWeather(city) {
weatherCity.textContent = city + " · now";
weatherTemp.textContent = "-- °C";
weatherDesc.textContent = "Weather unavailable right now";
weatherNote.style.display = "none";
for (let i = 0; i < siteRows.length; i++) {
siteRows[i].style.display = "none";
}
const url = "https://api.open-meteo.com/v1/forecast?latitude=" + cities[city].lat +
"&longitude=" + cities[city].lon +
"&current=temperature_2m,weather_code&daily=temperature_2m_max&timezone=auto";
const response = await fetch(url);
const data = await response.json();
const temp = Math.round(data.current.temperature_2m);
const max = Math.round(data.daily.temperature_2m_max[0]);
const code = data.current.weather_code;
let sky = "Clear";
if (code === 0) {
sky = "Sunny";
} else if (code <= 3) {
sky = "Partly cloudy";
} else if (code <= 48) {
sky = "Foggy";
} else if (code <= 67) {
sky = "Rainy";
}
weatherTemp.textContent = temp + " °C";
weatherDesc.textContent = sky + " · Today's max " + max + " °C";
showSites(city, max);
}
for (let i = 0; i < pills.length; i++) {
pills[i].addEventListener("click", function () {
for (let j = 0; j < pills.length; j++) {
pills[j].style.backgroundColor = "#DBEAFE";
pills[j].style.color = "#1D4ED8";
}
pills[i].style.backgroundColor = "#1D4ED8";
pills[i].style.color = "#FFFFFF";
loadWeather(pills[i].textContent);
});
}
// Use case 2
function showSites(city, max) {
let firstType = "Outdoor";
weatherNote.style.display = "flex";
if (max >= 35) {
firstType = "Indoor";
weatherNote.textContent = "Hot day (35 °C or more): we're showing indoor sites first.";
weatherNote.style.backgroundColor = "#FFF7ED";
} else {
weatherNote.textContent = "Pleasant day: we're showing outdoor sites first.";
weatherNote.style.backgroundColor = "#DCFCE7";
}
for (let i = 0; i < sites.length; i++) {
if (sites[i].city === city) {
siteRows[i].style.display = "flex";
if (sites[i].type === firstType) {
siteRows[i].style.order = "1";
} else {
siteRows[i].style.order = "2";
}
}
}
}
loadWeather("Cairo");