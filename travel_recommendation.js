const API_URL = 'travel_recommendation_api.json';

const searchInput = document.getElementById('searchInput');
const btnSearch = document.getElementById('btnSearch');
const btnReset = document.getElementById('btnReset');
const resultsEl = document.getElementById('results');

let travelData = null;
let clockTimer = null;

// Task 6: fetch the recommendation data with the Fetch API
function loadData() {
  if (travelData) {
    return Promise.resolve(travelData);
  }
  return fetch(API_URL)
    .then(response => {
      if (!response.ok) {
        throw new Error('HTTP ' + response.status);
      }
      return response.json();
    })
    .then(data => {
      travelData = data;
      console.log('Travel recommendation data:', data);
      return data;
    });
}

// Task 10: current local time for a time zone
function getLocalTime(timeZone) {
  const options = {
    timeZone: timeZone,
    hour12: true,
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'
  };
  return new Date().toLocaleTimeString('en-US', options);
}

function updateClocks() {
  document.querySelectorAll('.local-time[data-timezone]').forEach(el => {
    el.textContent = 'Local time: ' + getLocalTime(el.dataset.timezone);
  });
}

// Task 7: map keyword variations to a category
// e.g. "beach", "beaches", "Beach", "BEACH" -> "beaches"
function getCategory(keyword) {
  const beachWords = ['beach', 'beaches'];
  const templeWords = ['temple', 'temples'];
  const countryWords = ['country', 'countries'];

  if (beachWords.includes(keyword)) return 'beaches';
  if (templeWords.includes(keyword)) return 'temples';
  if (countryWords.includes(keyword)) return 'countries';
  return null;
}

// Task 8: pick the places to recommend for a keyword
function findRecommendations(data, keyword) {
  const category = getCategory(keyword);

  if (category === 'beaches') return data.beaches;
  if (category === 'temples') return data.temples;
  if (category === 'countries') {
    // Every city of every country
    return data.countries.flatMap(country => country.cities);
  }

  // The user typed a country name, e.g. "japan" -> cities in Japan
  const country = data.countries.find(c => c.name.toLowerCase() === keyword);
  if (country) return country.cities;

  return [];
}

function createCard(place) {
  const card = document.createElement('article');
  card.className = 'result-card';

  const img = document.createElement('img');
  img.src = place.imageUrl;
  img.alt = place.name;

  const body = document.createElement('div');
  body.className = 'result-body';

  const title = document.createElement('h3');
  title.textContent = place.name;

  const description = document.createElement('p');
  description.textContent = place.description;

  body.append(title, description);

  if (place.timeZone) {
    const time = document.createElement('span');
    time.className = 'local-time';
    time.dataset.timezone = place.timeZone;
    time.textContent = 'Local time: ' + getLocalTime(place.timeZone);
    body.appendChild(time);
  }

  card.append(img, body);
  return card;
}

function showMessage(text) {
  const message = document.createElement('div');
  message.className = 'message';
  message.textContent = text;
  resultsEl.appendChild(message);
}

// Task 9: clear the results
function clearResults() {
  resultsEl.innerHTML = '';
  if (clockTimer) {
    clearInterval(clockTimer);
    clockTimer = null;
  }
}

function search() {
  const keyword = searchInput.value.trim().toLowerCase();
  clearResults();

  if (!keyword) {
    showMessage('Please enter a keyword such as beach, temple or country.');
    return;
  }

  loadData()
    .then(data => {
      const places = findRecommendations(data, keyword);

      if (places.length === 0) {
        showMessage('No recommendations found for "' + searchInput.value.trim() +
          '". Try beach, temple, country, or a country name like Japan.');
        return;
      }

      places.forEach(place => resultsEl.appendChild(createCard(place)));
      clockTimer = setInterval(updateClocks, 1000);
    })
    .catch(error => {
      console.error('Error fetching travel data:', error);
      showMessage('Sorry, we could not load the recommendations. Please try again later.');
    });
}

// Results only appear after the Search button is clicked
btnSearch.addEventListener('click', search);

btnReset.addEventListener('click', () => {
  searchInput.value = '';
  clearResults();
});

// Check that the data can be fetched (see the browser console)
loadData().catch(error => console.error('Error fetching travel data:', error));
