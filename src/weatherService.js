const apiKey = process.env.API_KEY;

async function getWeather(location) {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${apiKey}&unitGroup=metric&include=current,hours&contentType=json`;

    const response = await fetch(url);

    if(!response.ok){
        throw new Error("City not found");
    }

    const data = await response.json();
    return data;
}

async function searchCities(city) {
    const url=`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en`;
    
    const response=await fetch(url);

    if(!response.ok){
        throw new Error("Unable to search cities");
    }

    const data = await response.json();
    return data.results || [];
}

export { getWeather, searchCities };