# Bekam?

**Know the fair price before you pay**

**BINF 301 Information & Communication Architecture, GIU**
Team leader: Logyne Hegazi (17005452)

**Bekam?** is a web app for tourists in Egypt. It tells them what things should cost, so they can check a price before they pay, convert prices with live exchange rates, plan their day around the weather, budget their trip, learn key Arabic phrases, avoid common scams and tip fairly.

## The problem

Tourists don't know local prices, pay in an unfamiliar currency and can't speak Arabic. This makes them easy targets for inflated taxi fares, souvenir markups and staged scams. Existing travel apps list attractions and hotels, but none tells you whether the price someone just quoted you is fair.

**Target users:** first time international tourists in Cairo, Giza, Luxor and Aswan, especially independent travellers who are not on a guided tour.

## Team and features

| # | Feature | What it does | Owner | Student ID |
| --- | --- | --- | --- | --- |
| | Home page | Search, live rate and weather cards, links to every feature | Logyne Hegazi | 17005452 |
| F1 | Fair Price Checker | Pick an item, type the quoted price, get a Fair, A bit high or Rip off verdict | Logyne Hegazi | 17005452 |
| F2 | Live Currency Converter | Convert between EGP and the visitor's currency using live rates | Essam Mostafa | 13004743 |
| F3 | Weather Smart Day Planner | Shows today's weather per city and suggests indoor or outdoor sites | Adam Tamer | 19001108 |
| F4 | Trip Cost & Itinerary Builder | Tick the sites you plan to visit and see the total ticket cost and visiting time | Abdelrahman Kabesh | 19002743 |
| F5 | Survival Phrasebook | Search and filter Arabic phrases and reveal a usage tip on click | Yahya Rami | 19002442 |
| F6 | Scam Alerts & Report | Browse common scams by city and report a new one through a checked form | Omar Mawas | 19008492 |
| F7 | Tipping (Ba2sheesh) Calculator | Suggests a fair tip for a chosen service and splits the bill | Sama Hashish | 19009882 |

## User stories (summary)

* **F1:** check whether a quoted price is fair, and browse fair prices by category
* **F2:** convert an EGP price into my currency, and swap the conversion direction
* **F3:** see today's weather for my city, and get indoor or outdoor suggestions based on the heat
* **F4:** pick sites and see the total ticket cost, and see how long my plan takes
* **F5:** find phrases by situation, and search the phrasebook
* **F6:** read common scams in my city, and report a scam I experienced
* **F7:** know how much to tip for a service, and split the bill and tip among my group

## Deliverables

| Deliverable | Status |
| --- | --- |
| PD1: Concept, user stories & wireframes | Submitted |
| PD2: Clickable Figma prototype | Submitted |
| PD3: Website + live JavaScript API | In progress |

## PD3: how we build the website

### Folder structure

```
index.html          Home page (Logyne)
css/style.css       ONE shared stylesheet for everyone
js/home.js          Home page JavaScript (live rate and weather)
js/<feature>.js     Each member's own JavaScript
pages/more.html     All tools page (shared)
pages/<feature>.html  Each member's own page
```

| Feature | Your page | Your JavaScript |
| --- | --- | --- |
| F1 Fair Price Checker (Logyne) | pages/fair-price.html | js/fair-price.js |
| F2 Currency Converter (Essam) | pages/currency.html | js/currency.js |
| F3 Day Planner (Adam) | pages/day-planner.html | js/day-planner.js |
| F4 Trip Builder (Abdelrahman) | pages/trip-builder.html | js/trip-builder.js |
| F5 Phrasebook (Yahya) | pages/phrasebook.html | js/phrasebook.js |
| F6 Scam Alerts (Omar) | pages/scam-alerts.html | js/scam-alerts.js |
| F7 Tipping Calculator (Sama) | pages/tipping.html | js/tipping.js |

### Rules so we don't break each other's work

1. **Only edit your own two files.** The header, nav bar and owner tag are already on your page. Build your feature inside the `card` section marked with your name.
2. **Use the shared classes** from `css/style.css` (card, btn, pills, pill-btn, result, note, error-text, row, live-badge). They match the Figma design.
3. **Need extra CSS?** Add it at the very bottom of `css/style.css`, under a comment with your name. Never change the shared rules above it.
4. **Commit from your own GitHub account**, with a clear message like `F5: add phrase search`.
5. **Always pull before you push**, so you have everyone's latest work.
6. **Test on a phone size** (right click, Inspect, then the phone icon) before you push.

### Live APIs

| API | Used on | Endpoint |
| --- | --- | --- |
| ExchangeRate API (free, no key) | Home, F2 | `https://open.er-api.com/v6/latest/USD` |
| Open Meteo (free, no key) | Home, F3 | `https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.24&current=temperature_2m` |

### Deadline

PD3 is due **Fri 11 Dec, 23:59**. The repository is frozen at the deadline. Team target: features coded by **Tue 8 Dec**, then testing and the Final Report.
