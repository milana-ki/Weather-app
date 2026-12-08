import "../style.css";
import { getWeather, searchCities } from "./weatherService.js";
import { displayWeather, setTemperatureUnit } from "./displayWeather.js";

// DOM elements
const startScreen = document.querySelector(".start-screen");
const weatherScreen = document.querySelector("#weather-screen");

const cityName = document.querySelector(".city-name");
const loadingScreen = document.querySelector(".loading-screen");

const temperatureButtons = document.querySelectorAll(".temperature-toggle button");

// Search form elements
const startSearch = {
    form: startScreen.querySelector(".search-form"),
    input: startScreen.querySelector("input"),
    suggestions: startScreen.querySelector(".suggestions-list"),
    error: startScreen.querySelector(".search-error"),
};

const headerSearch = {
    form: weatherScreen.querySelector(".search-form"),
    input: weatherScreen.querySelector("input"),
    suggestions: weatherScreen.querySelector(".suggestions-list"),
    error: weatherScreen.querySelector(".search-error"),
};

// Temperature toggle
temperatureButtons.forEach(button => {
    button.addEventListener("click", () => {
        temperatureButtons.forEach(button => {
            button.classList.remove("active");
        });

        button.classList.add("active");

        const unit = button.textContent.trim() === "°F" ? "F" : "C";
        setTemperatureUnit(unit);
    });
});

// Loading screen
function showLoading() {
    loadingScreen.hidden = false;
}

function hideLoading() {
    loadingScreen.hidden = true;
}

// Screen navigation
function showWeatherScreen() {
    startScreen.hidden = true;
    weatherScreen.hidden = false;
}

// Weather loading
async function loadWeather(location, name, searchInput) {
    try {
        showLoading();

        const data = await getWeather(location);

        displayWeather(data);
        cityName.textContent = name || data.resolvedAddress;

        // Update both search inputs
        startSearch.input.value = cityName.textContent;
        headerSearch.input.value = cityName.textContent;

        showWeatherScreen();
    } catch (error) {
        console.error("Weather loading failed:", error);
        throw error;
    } finally {
        hideLoading();
    }
}

// Search UI helpers
function clearSuggestions(search) {
    search.suggestions.innerHTML = "";
}

function showSearchError(search, message) {
    search.error.textContent = message;
    search.input.classList.add("error");
}

function clearSearchError(search) {
    search.error.textContent = "";
    search.input.classList.remove("error");
}

// City selection from suggestions
async function selectCity(city, search) {
    clearSuggestions(search);
    clearSearchError(search);

    const location = `${city.latitude},${city.longitude}`;
    const name = `${city.name}, ${city.country}`;

    try {
        await loadWeather(location, name, search.input);
    } catch (error) {
        showSearchError(
            search,
            "Unable to load weather. Please try again."
        );
    }
}

// Display city suggestions
function displaySuggestions(cities, search) {
    clearSuggestions(search);

    cities.forEach(city => {
        const item = document.createElement("li");

        const region = city.admin1 ? `, ${city.admin1}` : "";
        item.textContent = `${city.name}${region}, ${city.country}`;

        item.addEventListener("click", () => {
            selectCity(city, search);
        });

        search.suggestions.appendChild(item);
    });
}

// Setup search functionality
function setupCitySearch(search) {
    let searchTimeout;

    // Form submission
    search.form.addEventListener("submit", async event => {
        event.preventDefault();

        clearTimeout(searchTimeout);
        clearSuggestions(search);
        clearSearchError(search);

        const city = search.input.value.trim();

        if (!city) {
            showSearchError(search, "Please enter a city name.");
            return;
        }
        try {
            await loadWeather(city);
        } catch (error) {
            if (error.message === "City not found") {
                showSearchError(
                    search,
                    "City not found. Please check the spelling."
                );
            } else {
                showSearchError(
                    search,
                    "Unable to load weather. Please check your internet connection."
                );
            }
        }
    });

    // City autocomplete
    search.input.addEventListener("input", () => {
        clearSearchError(search);
        clearTimeout(searchTimeout);

        const city = search.input.value.trim();

        if (city.length < 2) {
            clearSuggestions(search);
            return;
        }

        searchTimeout = setTimeout(async () => {
            try {
                const cities = await searchCities(city);
                displaySuggestions(cities, search);
            } catch (error) {
                console.error("City search failed:", error);
                clearSuggestions(search);
            }
        }, 500);
    });
}

// Initialize both search forms
setupCitySearch(startSearch);
setupCitySearch(headerSearch);