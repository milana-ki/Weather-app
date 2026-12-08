import "../style.css";
import { getWeather, searchCities } from "./weatherService.js";
import { displayWeather, setTemperatureUnit } from "./displayWeather.js";

// DOM elements
const temperatureButtons = document.querySelectorAll('.temperature-toggle button');
const searchForm = document.querySelector('.search-form');
const citySearch = document.querySelector('#city-search');
const cityName = document.querySelector('.city-name');
const searchError = document.querySelector('.search-error');
const suggestionsList = document.querySelector('.suggestions-list');
const loadingScreen = document.querySelector('.loading-screen');

temperatureButtons.forEach(button=>{
    button.addEventListener('click',()=>{
        temperatureButtons.forEach(button=>{
            button.classList.remove('active');
        });
        button.classList.add('active');

        const unit=button.textContent==='°F' ? 'F' : 'C';
        setTemperatureUnit(unit);
    })
})

// Search timer
let searchTimeout;

// Error handling
function showSearchError(message) {
    searchError.textContent = message;
    citySearch.classList.add('error');
}

function clearSearchError() {
    searchError.textContent = '';
    citySearch.classList.remove('error');
}

// Suggestions
function clearSuggestions() {
    suggestionsList.innerHTML = '';
}

function displaySuggestions(cities) {
    clearSuggestions();

    cities.forEach(city => {
        const item = document.createElement('li');

        const region = city.admin1 ? `, ${city.admin1}` : '';
        item.textContent = `${city.name}${region}, ${city.country}`;

        item.addEventListener('click', () => {
            selectCity(city);
        });

        suggestionsList.appendChild(item);
    });
}

// Loading screen
function showLoading() {
    loadingScreen.hidden = false;
}

function hideLoading() {
    loadingScreen.hidden = true;
}

// Weather loading
async function selectCity(city) {
    citySearch.value = `${city.name}, ${city.country}`;
    clearSuggestions();
    clearSearchError();

    try {
        showLoading();

        const location = `${city.latitude},${city.longitude}`;
        const data = await getWeather(location);

        displayWeather(data);
        cityName.textContent = `${city.name}, ${city.country}`;
    } catch (error) {
        showSearchError('Unable to load weather. Please try again.');
    } finally {
        hideLoading();
    }
}

// Form submission
searchForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    clearTimeout(searchTimeout);
    clearSuggestions();
    clearSearchError();

    const city = citySearch.value.trim();

    if (!city) {
        showSearchError('Please enter a city name.');
        return;
    }

    try {
        showLoading();

        const data = await getWeather(city);

        displayWeather(data);
        cityName.textContent = data.resolvedAddress;
    } catch (error) {
        if (error.message === 'City not found') {
            showSearchError('City not found. Please check the spelling.');
        } else {
            showSearchError('Unable to load weather. Please check your internet connection.');
        }
    } finally {
        hideLoading();
    }
});

// City autocomplete
citySearch.addEventListener('input', () => {
    clearSearchError();
    clearTimeout(searchTimeout);

    const city = citySearch.value.trim();

    if (city.length < 2) {
        clearSuggestions();
        return;
    }

    searchTimeout = setTimeout(async () => {
        try {
            const cities = await searchCities(city);
            displaySuggestions(cities);
        } catch (error) {
            console.error('City search failed:', error);
            clearSuggestions();
        }
    }, 500);
});