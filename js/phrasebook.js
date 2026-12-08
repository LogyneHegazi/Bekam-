const phrases = [
  { category: "Taxi", english: "Please use the meter" },
  { category: "Taxi", english: "How much to Giza?" },
  { category: "Taxi", english: "Take me to ... please" },
  { category: "Taxi", english: "Stop here, please" },
  { category: "Taxi", english: "Turn right / Turn left" },
  { category: "Taxi", english: "Go straight" },
  { category: "Shopping", english: "How much is this?" },
  { category: "Shopping", english: "That's too expensive" },
  { category: "Shopping", english: "Can you give me a discount?" },
  { category: "Shopping", english: "No, thank you" },
  { category: "Shopping", english: "I'm just looking" },
  { category: "Food", english: "Where is the bathroom?" },
  { category: "Food", english: "The menu, please" },
  { category: "Food", english: "How much is the bill?" },
  { category: "Food", english: "Water, please" },
  { category: "Food", english: "Without meat" },
  { category: "Food", english: "It's delicious" },
  { category: "Emergency", english: "Help!" },
  { category: "Emergency", english: "Call the police" },
  { category: "Emergency", english: "I need a doctor" },
  { category: "Emergency", english: "I am lost" },
  { category: "Emergency", english: "Leave me alone" }
];

const pills = document.querySelectorAll(".pill-btn");
const cards = document.querySelectorAll(".phrase-card");
const tips = document.querySelectorAll(".phrase-tip");
const searchInput = document.querySelector("#search");
const noPhrases = document.querySelector("#no-phrases");

let selectedCategory = "All";

function showPhrases() {
  const searchText = searchInput.value.toLowerCase();
  let found = 0;

  for (let i = 0; i < phrases.length; i++) {
    const english = phrases[i].english.toLowerCase();
    let categoryMatches = false;

    if (selectedCategory === "All") {
      categoryMatches = true;
    } else if (phrases[i].category === selectedCategory) {
      categoryMatches = true;
    }

    if (categoryMatches === true && english.includes(searchText)) {
      cards[i].style.display = "flex";
      found = found + 1;
    } else {
      cards[i].style.display = "none";
    }
  }

  if (found === 0) {
    noPhrases.style.display = "block";
  } else {
    noPhrases.style.display = "none";
  }
}

// Use case 1
for (let i = 0; i < pills.length; i++) {
  pills[i].addEventListener("click", function () {
    selectedCategory = pills[i].textContent;

    for (let j = 0; j < pills.length; j++) {
      pills[j].style.backgroundColor = "#DBEAFE";
      pills[j].style.color = "#1D4ED8";
    }

    pills[i].style.backgroundColor = "#1D4ED8";
    pills[i].style.color = "#FFFFFF";

    showPhrases();
  });
}

// Use case 2
searchInput.addEventListener("input", function () {
  showPhrases();
});

for (let i = 0; i < cards.length; i++) {
  cards[i].addEventListener("click", function () {
    tips[i].classList.toggle("hidden");
  });
}

showPhrases();

