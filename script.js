const weatherForm = document.querySelector('.weatherForm');
const inputCity = document.getElementById('inputCity');
const searchBtn = document.querySelector(".searchCity");
const infosContainer = document.querySelector('.infos-container');
const apiKey = "3245f70c1d3290a99da8868b0b15cf7b";

weatherForm.addEventListener('submit',async e => {
  e.preventDefault();

  const city = inputCity.value;

  if(city){
    try{
      const hourlyWeatherData = await getHourlyWeatherData(city);
      const weatherData = await getWeatherCityData(city);
      //const sevenDaysData = await getSevenDaysWeather(city);
      displayWeatherCityData(weatherData);
      displayHourlyData(hourlyWeatherData);
      //displaySevenDaysData(sevenDaysData);
    }
    catch(error){
      console.error(error);
      displayError(error);
    }
  }else{
    getWeatherCurrentCity();
  }

});

async function getWeatherCityData(city){

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  const response = await fetch(apiUrl);

  if(!response.ok){
    throw new Error(`oops! we can't fetch data`);
  }
  return  response.json();

}

function displayWeatherCityData(data){
  const cityNow = document.querySelector('.cityNow');
  const conditions = document.querySelectorAll('.condition');
  //console.log(data);
  const {
    name:city,
    main:{humidity,temp,feels_like,pressure},
    weather:[{description,icon}],
    wind:{speed,deg}
  } = data;

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`;

  cityNow.innerHTML = `
    <div class="cityNow-infos">
      <p class="citynow-name">${city}</p>
      <p class="citynow-humidity">Humidity: ${humidity}%</p>
      <p class="citynow-temp">${(temp - 273.1).toFixed(0)}°C</p>
    </div>
    <div class="cityNow-icon">
      <img src="${iconUrl}" alt="${description}">
    </div>
  `;

  conditions[0].innerHTML = `
    <div class="condition1">
      <div class="condition1-header">
        <img class="condition-img" src="img/thermostat.png" alt="">
        <p class="conditin1-text">Real Feel</p>
      </div>
      <p class="condition1-value">${(feels_like - 273.1).toFixed(0)}°C</p>
    </div>
    <div class="condition2">
      <div class="condition2-header">
        <img class="condition-img" src="img/wind.png" alt="">
        <p class="conditin2-text">Wind</p>
      </div>
      <p class="condition2-value">${(speed*3.6).toFixed(1)}km/h</p>
    </div>
  `;

  function windDirection(deg){
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(deg/45) % 8];
  };

  conditions[1].innerHTML = `
    <div class="condition3">
      <div class="condition3-header">
        <img class="condition-img" src="img/chanceOfRain.png" alt="">
        <p class="conditin3-text">Air Direction</p>
      </div>
      <p class="condition3-value">${windDirection(deg)}</p>
    </div>
    <div class="condition4">
      <div class="condition4-header">
        <img class="condition-img" src="img/uv.png" alt="">
        <p class="conditin4-text">Pressure Hpa</p>
      </div>
      <p class="condition4-value">${pressure}</p>
    </div>
  `;
  
}

//FOR HOURLY WEATHER DATA 🌤️

async function getHourlyWeatherData(city){
  const hrsApiUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`;

  const response = await fetch(hrsApiUrl);

  if(!response.ok){
    throw new Error(`can't fetch hourly data!`);
  }
  return await response.json();
}

function displayHourlyData(hourlyData){
  //console.log(hourlyData.list);
  const options = {
    //weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    //month: "short",
    //day: "numeric"
  };

  const options2 = {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    //month: "short",
    //day: "numeric"
  };

  const {timezone} = hourlyData.city;
  
  const forcastTimeElements = document.querySelectorAll('.forcast-time');

  const forcastDayElements = document.querySelectorAll('.day-forcast');


  for(let i=0 ; i < forcastTimeElements.length ; i++){
    const {dt}=hourlyData.list[i];
    const {temp} = hourlyData.list[i].main;
    const [{icon}] = hourlyData.list[i].weather;

    const hourlyIconUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`; 

    const cityLocalDate = new Date((dt+timezone)*1000);
    const hourlyCityDate = cityLocalDate.toLocaleString("en-US",options);

    forcastTimeElements[i].innerHTML = `
      <p class="time">${hourlyCityDate}</p>
        <div class="icon-forcast">
          <img src="${hourlyIconUrl}" alt="">
        </div>
      <div class="temp-forcast">${(temp).toFixed(0)}°C</div>
    `;
  };


  for(let i=0 ; i< forcastDayElements.length; i++){
    const {dt}=hourlyData.list[i];
    const {temp_min,temp_max} = hourlyData.list[i].main;
    const [{description,icon}] = hourlyData.list[i].weather;

    const cityLocalDate2 = new Date((dt+timezone)*1000);
    const hourlyCityDate2 = cityLocalDate2.toLocaleString("en-US",options2);
    const sub1 = hourlyCityDate2.substring(0,4);
    const sub2 = hourlyCityDate2.slice(-8);

    const hourlyIconUrl2 = `https://openweathermap.org/img/wn/${icon}@4x.png`;

    forcastDayElements[i].innerHTML=`
      <p class="day">${sub1+" "+sub2}</p>
      <div class="icon-forcast-day">
        <img class="img-days" src="${hourlyIconUrl2}" alt=""><span class="day-stat">${description}</span>
      </div>
      <div class="temp-forcast-day">${temp_max.toFixed(1)}<span class="day-min-temp">/${temp_min.toFixed(1)}</span>
      </div>
    `;

    // console.log(`day:${sub1+" "+sub2},Temp:${temp_max}/${temp_min}`);
    //console.log(typeof(hourlyCityDate2));
  }
 
};

function displayError(message){
  const errorMsg = document.createElement('p');
  errorMsg.classList.add('errorStyle');
  errorMsg.textContent = message;

  const cityNowDiv = document.querySelector('.cityNow');
  cityNowDiv.innerHTML = ``;
  cityNowDiv.appendChild(errorMsg);
};

function getWeatherCurrentCity(){
  if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      //console.log(`Latitude: ${lat}, Longitude: ${lon}`);

      const cityurl = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`;

      try{
        const response = await fetch(cityurl);
        const citydata = await response.json();

        //console.log(citydata);

        if(citydata.length > 0){
          const city = citydata[0].name;
          const weatherData = await getWeatherCityData(city);
          displayWeatherCityData(weatherData);
          const hourlyWeatherData = await getHourlyWeatherData(city);
          displayHourlyData(hourlyWeatherData);
        }else{
          console.log("City not found")
        }
      }catch(error){
        console.error("Error fetching city:", error)
      }
    }
  );
  } else {
    console.log("Geolocation is not supported by this browser.");
  }
}

getWeatherCurrentCity();

/*
"Invalid API key. Please see https://openweathermap.org/faq#error401 for more info."
i have  to subscribe to the One Call API 3.0 (Free) plan.


async function getSevenDaysWeather(city){
  const ApiUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;

  const response = await fetch(ApiUrl);

  if(!response.ok){
    throw new Error(`we can't fetch seven days weather data`);
  }
  return response.json();
}

async function displaySevenDaysData(geoData){
  console.log(geoData);
  // const {lat,lon} = sevenData.coord;
  // console.log(lat);
  // console.log(lon);
  
  // const sevenApiUrl = `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,alerts&units=metric&appid=${apiKey}`;

  // const sevenWeatherRes = await fetch(sevenApiUrl);
  // const sevenWeatherData = await sevenWeatherRes.json();

  // console.log(sevenWeatherData);

  if(geoData.length === 0){
    return displayError('City Not Found!');
  }

  const {lat,lon} = geoData[0];

  console.log(lat);
  console.log(lon);

  const weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,alerts&units=metric&appid=${apiKey}`);

  const weatherData = await weatherRes.json();

  console.log(weatherData);
}
*/
