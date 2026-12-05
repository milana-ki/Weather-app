const apiKey = process.env.API_KEY;

async function getWeather(city) {
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=${apiKey}&unitGroup=metric&include=current,hours&contentType=json`;

    const response = await fetch(url);

    if(!response.ok){
        throw new Error ("City not found");
    }

    const data = await response.json();
    return data;
}

export { getWeather };