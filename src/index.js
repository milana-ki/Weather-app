import "../style.css";
import { getWeather } from "./weatherService.js";
import { displayWeather } from "./displayWeather.js";

const searchForm = document.querySelector('.search-form');
const citySearch = document.querySelector('#city-search');
const cityName = document.querySelector('.city-name');

searchForm.addEventListener('submit', async (event)=>{
    event.preventDefault();
    const city = citySearch.value.trim();
    cityName.textContent = city;
    const data = await getWeather(city);
    displayWeather(data);
})