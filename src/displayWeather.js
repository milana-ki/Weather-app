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

function setupDayCardListeners(data){
    const dayCards=document.querySelectorAll('.day-card');
    dayCards.forEach((card,index)=>{
        card.addEventListener("click",()=>{
            dayCards.forEach((dayCard)=>{
                dayCard.classList.remove('active');
                dayCard.setAttribute("aria-pressed","false");
            });
            card.classList.add("active");
            card.setAttribute("aria-pressed","true");
            displaySelectedDay(data,index);
            displayHourlyForecast(data,index);
            displayWeatherDetails(data,index);
        });
    })
}

function displaySelectedDay(data,dayIndex=0){
    const day=data.days[dayIndex];
    const hours=day.hours;

    const currentWeatherToday=document.querySelector('.current-weather-today');
    const forecastPeriods=document.querySelector('.forecast-periods');

    const selectedDayTitle=document.querySelector('.selected-day-title');
    const currentTime=document.querySelector('.current-time');
    const currentDate=new Date(day.datetime);
    const dayName=currentDate.toLocaleDateString("en-US",{ weekday:"long",});

    const periodCard=document.querySelectorAll('.period-card')
    const periodTemperature=document.querySelectorAll('.period-temperature');

    const wind=document.querySelector('.wind-value');
    const humidity=document.querySelector('.humidity-value');
    const pressure=document.querySelector('.pressure-value');
    const visibility=document.querySelector('.visibility-value');

    const cityTime=new Date();
    const time=new Intl.DateTimeFormat("en-GB",{
        hour: "2-digit",
        minute: "2-digit",
        timeZone: data.timezone,
    }).format(cityTime);

    if(dayIndex==0){
        currentWeatherToday.style.display='block';
        forecastPeriods.style.display='none';

        selectedDayTitle.textContent="Today's weather";
        currentTime.textContent =`${dayName} · ${time}`;

        const currentTemperature=document.querySelector('.current-temperature-value');
        currentTemperature.textContent=`${Math.round(data.currentConditions.temp)}°`;

        const weatherDescription=document.querySelector('.weather-description');
        weatherDescription.textContent=data.currentConditions.conditions;

        const feelsLike=document.querySelector('.feels-like');
        feelsLike.textContent=`Feels like ${Math.round(data.currentConditions.feelslike)}°C`;

        const currentWeatherIcon=document.querySelector('.current-weather-icon');
        const iconName=data.currentConditions.icon;
        currentWeatherIcon.src=`../images/${iconName}.png`;

        const temperatureRange=document.querySelector('.temperature-range');
        temperatureRange.textContent=`Maximum: ${Math.round(data.days[0].tempmax)}°C · Minimum: ${Math.round(data.days[0].tempmin)}°C`;


        wind.textContent=`${Math.round(data.currentConditions.windspeed)} km/h`;
        humidity.textContent=`${Math.round(data.currentConditions.humidity)}%`;
        pressure.textContent=`${Math.round(data.currentConditions.pressure)} hPa`;
        visibility.textContent =`${Math.round(day.visibility)} km`;

    } else{
        currentWeatherToday.style.display='none';
        forecastPeriods.style.display='grid';

        selectedDayTitle.textContent=dayName;
        currentTime.textContent ='';

        const minTemperature=periodTemperature[0].querySelector('.period-temperature-value');
        const minTemperatureIcon=periodTemperature[0].querySelector('.period-weather-icon');
        const minPeriodDescription=periodCard[0].querySelector('.period-description');

        const maxTemperature=periodTemperature[1].querySelector('.period-temperature-value');
        const maxTemperatureIcon=periodTemperature[1].querySelector('.period-weather-icon');
        const maxPeriodDescription=periodCard[1].querySelector('.period-description');

        const minHour=hours.reduce((min,current)=>{
            if(current.temp<min.temp){
                return current;
            }
            return min;
        })

        const maxHour=hours.reduce((max,current)=>{
            if(current.temp>max.temp){
                return current;
            }
            return max;
        })

        minTemperature.textContent=`${Math.round(day.tempmin)}°`;
        minTemperatureIcon.src=`../images/${minHour.icon}.png`;
        minPeriodDescription.textContent=minHour.conditions;

        maxTemperature.textContent=`${Math.round(day.tempmax)}°`;
        maxTemperatureIcon.src=`../images/${maxHour.icon}.png`;
        maxPeriodDescription.textContent=maxHour.conditions;

        

        wind.textContent=`${Math.round(day.windspeed)} km/h`;
        humidity.textContent=`${Math.round(day.humidity)}%`;
        pressure.textContent=`${Math.round(day.pressure)} hPa`;
        visibility.textContent =`${Math.round(day.visibility)} km`;
    }

    
}

function displayHourlyForecast(data, dayIndex=0){
    const day=data.days[dayIndex];
    const hours=day.hours;
    const hourlyList=document.querySelector('.hourly-list');

    hourlyList.innerHTML='';

    if(dayIndex==0){
        const now=new Date();
        const currentHour=Number(
            new Intl.DateTimeFormat('en-Us',{
                timeZone: data.timeZone,
                hour: '2-digit',
                hourCycle: 'h23'
            }).format(now)
        );

        const todayHours=data.days[0].hours;
        const tomorrowHours=data.days[1].hours;

        const next24Hours=[...todayHours.slice(currentHour),...tomorrowHours.slice(0,currentHour)];

        for(let i=0;i<24;i++){
            const hourCard=document.createElement('div');
            hourCard.classList.add('hour-card');

            const time=document.createElement('span');
            time.textContent=next24Hours[i].datetime.slice(0,5);
                
            const icon=document.createElement('img');
            icon.src=`../images/${next24Hours[i].icon}.png`;

            const temp=document.createElement('span');
            temp.textContent=`${Math.round(next24Hours[i].temp)}°`;

            hourCard.appendChild(time);
            hourCard.appendChild(icon);
            hourCard.appendChild(temp);
            hourlyList.appendChild(hourCard);
        }

    }else{
            for(let i=0;i<24;i++){
                const hourCard=document.createElement('div');
                hourCard.classList.add('hour-card');

                const time=document.createElement('span');
                time.textContent=hours[i].datetime.slice(0,5);
                
                const icon=document.createElement('img');
                icon.src=`../images/${hours[i].icon}.png`;

                const temp=document.createElement('span');
                temp.textContent=`${Math.round(hours[i].temp)}°`;

                hourCard.appendChild(time);
                hourCard.appendChild(icon);
                hourCard.appendChild(temp);
                hourlyList.appendChild(hourCard);
            }
    }
}

function displayWeatherDetails(data, dayIndex=0){
    const day=data.days[dayIndex];

    const uvIndexValue=document.querySelector('.uv-index-value');
    const windGustValue=document.querySelector('.wind-gust-value');
    const precipitationValue=document.querySelector('.precipitation-value');
    const dewPointValue=document.querySelector('.dew-point-value');
    const cloudCoverValue=document.querySelector('.cloud-cover-value');
    const sunriseValue=document.querySelector('.sunrise-value');

    uvIndexValue.textContent=`${day.uvindex}`;
    windGustValue.textContent=`${Math.round(day.windgust)} km/h`;
    precipitationValue.textContent=`${day.precipprob}%`;
    dewPointValue.textContent=`${Math.round(day.dew)}°C`;
    cloudCoverValue.textContent=`${Math.round(day.cloudcover)}%`;
    sunriseValue.textContent=day.sunrise.slice(0,5);
}

function displayWeather(data){

    displayWeeklyForecast(data);
    setupDayCardListeners(data)
    displaySelectedDay(data);
    displayHourlyForecast(data);
    displayWeatherDetails(data);

}

export {displayWeather};