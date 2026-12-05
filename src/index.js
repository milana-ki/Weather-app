import "../style.css";
import { getWeather } from "./weatherService.js";
import { displayWeather } from "./displayWeather.js";

const searchForm = document.querySelector('.search-form');
const citySearch = document.querySelector('#city-search');
const cityName = document.querySelector('.city-name');
const searchError=document.querySelector('.search-error');

const loadingScreen=document.querySelector('.loading-screen');

function showSearchError(message){
    searchError.textContent=message;
    citySearch.classList.add('error');
}

function clearSearchError(){
    searchError.textContent='';
    citySearch.classList.remove('error');
}

function showLoading(){
    loadingScreen.hidden=false;
}

function hideLoading(){
    loadingScreen.hidden=true;
}

searchForm.addEventListener('submit', async (event)=>{
    event.preventDefault();
    const city = citySearch.value.trim();

    clearSearchError()

    if(!city){
        showSearchError('Please enter a city name.');
        return;
    }

    try{
        showLoading();
        const data = await getWeather(city);
        displayWeather(data);
        cityName.textContent = data.resolvedAddress;
    }catch(error){

        if(error.message==='City not found'){
            showSearchError('City not found. Please check the spelling.');
        }else{
            showSearchError('Unable to load weather. Please check your internet connection.');
        }
    } finally{
        hideLoading();
    }

});

citySearch.addEventListener('input',()=>{
    clearSearchError();
})
