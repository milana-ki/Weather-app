function displayWeeklyForecast(data){
    const dayCards=document.querySelectorAll('.day-card');
    const dayNames=document.querySelectorAll('.day-name');

    for(let i=0; i<dayCards.length; i++){
        const day=data.days[i];
        const card=dayCards[i];
        const date=new Date(day.datetime);
        const dName=date.toLocaleDateString("en-US",{weekday: "short"});

        const dayName=card.querySelector('.day-name');
        const icon=card.querySelector('.day-weather-icon');
        const temperatureMax=card.querySelector('.temperature');
        const temperatureMin=card.querySelector('.temperature-min');

        if(card==dayCards[0]){
            dayName.textContent='Today';
        }else{
            dayName.textContent=dName;
        }
        icon.src=`/images/${day.icon}.png`;
        temperatureMax.textContent=`${Math.round(day.tempmax)}°`;
        temperatureMin.textContent=`${Math.round(day.tempmin)}°`;
    }
}


function displayWeather(data){

    displayWeeklyForecast(data);


}

export {displayWeather};