// F6 Scam Alerts
// Written by Omar Mawas (19008492)
// All JavaScript for this page goes here.

const citySelect = document.querySelector("#city");
const scamsTitle = document.querySelector("#scams-title");
const scamCards = document.querySelectorAll(".scam-card");
const moreTexts = document.querySelectorAll(".more-text");
const moreBtns = document.querySelectorAll(".more-btn");
// Use case 1
citySelect.addEventListener("input", function () {
const city = citySelect.value;
scamsTitle.textContent = "Common scams in " + city;
for (let i = 0; i < scamCards.length; i++) {
scamCards[i].style.display = "none";
}
const cityCards = document.querySelectorAll("." + city);
for (let i = 0; i < cityCards.length; i++) {
cityCards[i].style.display = "flex";
}
});
for (let i = 0; i < moreBtns.length; i++) {
moreBtns[i].addEventListener("click", function () {
moreTexts[i].classList.toggle("hidden");
if (moreBtns[i].textContent === "Show more") {
moreBtns[i].textContent = "Show less";
} else {
moreBtns[i].textContent = "Show more";
}
});
}
// Use case 2
const reportCity = document.querySelector("#report-city");
const scamType = document.querySelector("#scam-type");
const description = document.querySelector("#description");
const cityError = document.querySelector("#city-error");
const typeError = document.querySelector("#type-error");
const descriptionError = document.querySelector("#description-error");
const submitBtn = document.querySelector("#submit-btn");
const success = document.querySelector("#success");
submitBtn.addEventListener("click", function () {
let valid = true;
cityError.style.display = "none";
typeError.style.display = "none";
descriptionError.style.display = "none";
success.style.display = "none";
if (reportCity.value === "") {
cityError.style.display = "block";
valid = false;
}
if (scamType.value === "") {
typeError.style.display = "block";
valid = false;
}
if (description.value === "") {
descriptionError.textContent = "Please fill in all fields";
descriptionError.style.display = "block";
valid = false;
} else if (description.value.length < 20) {
descriptionError.textContent = "Please describe what happened (at least 20 characters)";
descriptionError.style.display = "block";
valid = false;
}
if (valid === false) {
return;
}
success.style.display = "block";
reportCity.value = "";
scamType.value = "";
description.value = "";
});