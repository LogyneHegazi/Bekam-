// F5 Phrasebook
// Written by Yahya Rami (19002442)
// All JavaScript for this page goes here.

// ---------- Data ----------
// category, English, Arabic, pronunciation (how to say it) and a usage tip
const PHRASES = [
  // Taxi
  { category: "Taxi", english: "Please use the meter", arabic: "من فضلك شغّل العداد", pron: "min fadlak shaghghal el-addad", tip: "Say this before you get in. If the driver refuses, wave him on and take another taxi." },
  { category: "Taxi", english: "How much to Giza?", arabic: "بكام للجيزة؟", pron: "bikam lil-Giza?", tip: "Ask the price first and compare it with Bekam's fair price. Agree on it before the car moves." },
  { category: "Taxi", english: "Take me to ... please", arabic: "وديني ... لو سمحت", pron: "waddini ... law samaht", tip: "Say the place name where the dots are, for example your hotel. Agree on the price first." },
  { category: "Taxi", english: "Stop here, please", arabic: "وقّف هنا لو سمحت", pron: "wa22if hena law samaht", tip: "Use it when you see your hotel or street. 'Law samaht' is a polite 'please'." },
  { category: "Taxi", english: "Turn right / Turn left", arabic: "يمين / شمال", pron: "yameen / shimal", tip: "Short words are enough. Point with your hand at the same time." },
  { category: "Taxi", english: "Go straight", arabic: "على طول", pron: "ala tool", tip: "Tells the driver to keep going without turning." },

  // Shopping
  { category: "Shopping", english: "How much is this?", arabic: "بكام ده؟", pron: "bekam da?", tip: "Ask before you pick anything up in a shop." },
  { category: "Shopping", english: "That's too expensive", arabic: "غالي أوي", pron: "ghaali awi", tip: "Say it with a smile, then offer a lower price. Bargaining is normal and friendly." },
  { category: "Shopping", english: "Can you give me a discount?", arabic: "ممكن خصم؟", pron: "momken khasm?", tip: "Works well when you buy more than one item from the same shop." },
  { category: "Shopping", english: "No, thank you", arabic: "لا شكراً", pron: "la shukran", tip: "Say it calmly and keep walking when a seller calls you to his shop." },
  { category: "Shopping", english: "I'm just looking", arabic: "أنا بتفرج بس", pron: "ana batfarrag bas", tip: "Stops the seller from pushing you to buy." },

  // Food
  { category: "Food", english: "Where is the bathroom?", arabic: "فين الحمام؟", pron: "fein el-hammam?", tip: "Restaurants and cafés usually let customers use it. Ask the waiter." },
  { category: "Food", english: "The menu, please", arabic: "المنيو لو سمحت", pron: "el-menu law samaht", tip: "Ask for the menu so you can see the prices before you order." },
  { category: "Food", english: "How much is the bill?", arabic: "الحساب لو سمحت", pron: "el-hesab law samaht", tip: "Literally 'the bill, please'. Check the total before you pay." },
  { category: "Food", english: "Water, please", arabic: "مية لو سمحت", pron: "mayya law samaht", tip: "Ask for bottled water (mayya me'abba'a) and check that it is sealed." },
  { category: "Food", english: "Without meat", arabic: "من غير لحمة", pron: "min gheir lahma", tip: "Useful if you are vegetarian. Koshari and falafel are good options." },
  { category: "Food", english: "It's delicious", arabic: "تحفة", pron: "tohfa", tip: "A friendly compliment to the cook. It literally means 'a masterpiece'." },

  // Emergency
  { category: "Emergency", english: "Help!", arabic: "الحقوني!", pron: "el-ha2ooni!", tip: "Shout it loudly. People around you will come to help." },
  { category: "Emergency", english: "Call the police", arabic: "اتصل بالشرطة", pron: "ettasel bil-shurta", tip: "The police emergency number in Egypt is 122. The tourist police number is 126." },
  { category: "Emergency", english: "I need a doctor", arabic: "محتاج دكتور", pron: "mehtag doktor", tip: "Women say 'mehtaga doktor'. The ambulance number in Egypt is 123." },
  { category: "Emergency", english: "I am lost", arabic: "أنا تهت", pron: "ana teht", tip: "Show your hotel name on your phone while you say it." },
  { category: "Emergency", english: "Leave me alone", arabic: "سيبني في حالي", pron: "sibni fi hali", tip: "Say it firmly if someone keeps following you, then walk into a shop or toward other people." }
];

// ---------- State ----------
let activeCategory = "All";
let searchText = "";

// ---------- Elements ----------
const searchInput = document.getElementById("phrase-search");
const filterBox = document.getElementById("phrase-filters");
const listBox = document.getElementById("phrase-list");
const emptyBox = document.getElementById("phrase-empty");
const countText = document.getElementById("phrase-count");

// ---------- Filtering (US5.1 category + US5.2 search) ----------
function getFilteredPhrases() {
  const q = searchText.trim().toLowerCase();
  return PHRASES.filter(function (p) {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      q === "" ||
      p.english.toLowerCase().includes(q) ||
      p.pron.toLowerCase().includes(q) ||
      p.arabic.includes(q);
    return matchesCategory && matchesSearch;
  });
}

// ---------- Rendering ----------
function makeCard(phrase) {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "card phrase-card";
  card.setAttribute("aria-expanded", "false");

  const english = document.createElement("span");
  english.className = "card-title";
  english.textContent = phrase.english;

  const arabic = document.createElement("span");
  arabic.className = "phrase-arabic";
  arabic.lang = "ar";
  arabic.dir = "rtl";
  arabic.textContent = phrase.arabic;

  const pron = document.createElement("span");
  pron.className = "phrase-pron";
  pron.textContent = phrase.pron;

  const tip = document.createElement("span");
  tip.className = "note info phrase-tip hidden";
  tip.textContent = "Tip: " + phrase.tip;

  card.append(english, arabic, pron, tip);

  // Click toggles the usage tip
  card.addEventListener("click", function () {
    const isHidden = tip.classList.toggle("hidden");
    card.setAttribute("aria-expanded", String(!isHidden));
  });

  return card;
}

function render() {
  const phrases = getFilteredPhrases();
  listBox.replaceChildren();

  phrases.forEach(function (p) {
    listBox.appendChild(makeCard(p));
  });

  // Empty state
  emptyBox.classList.toggle("hidden", phrases.length !== 0);

  countText.textContent =
    phrases.length === 1 ? "1 phrase" : phrases.length + " phrases";
}

// ---------- Events ----------
searchInput.addEventListener("input", function () {
  searchText = searchInput.value;
  render();
});

filterBox.addEventListener("click", function (e) {
  const btn = e.target.closest(".pill-btn");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  filterBox.querySelectorAll(".pill-btn").forEach(function (b) {
    b.classList.toggle("active", b === btn);
  });
  render();
});

render();

