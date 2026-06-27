// ==============================
// SELECT HTML ELEMENTS
// ==============================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");

const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const feelsLike = document.getElementById("feelsLike");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");

const body = document.body;

// ==============================
// API KEY
// ==============================

const apiKey = "4e829b31a9e4d3cf1ce041e5b0b7769d";

// ==============================
// SEARCH BUTTON
// ==============================

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if(city === ""){

        alert("Please enter a city name!");

        return;
    }

    getWeather(city);

});

// ==============================
// ENTER KEY SUPPORT
// ==============================

cityInput.addEventListener("keypress",(event)=>{

    if(event.key==="Enter"){

        searchBtn.click();

    }

});

// ==============================
// GET WEATHER FUNCTION
// ==============================

async function getWeather(city){

    loading.classList.remove("hidden");

    errorMessage.classList.add("hidden");

    searchBtn.disabled=true;

    searchBtn.innerHTML="Loading...";

    try{

        const url=
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response=await fetch(url);

        if(!response.ok){

            throw new Error("City not found");

        }

        const data=await response.json();

        displayWeather(data);

    }

    catch(error){

        errorMessage.classList.remove("hidden");

        errorMessage.innerHTML=
        `<i class="fa-solid fa-circle-exclamation"></i> ${error.message}`;

    }

    finally{

        loading.classList.add("hidden");

        searchBtn.disabled=false;

        searchBtn.innerHTML=`<i class="fa-solid fa-magnifying-glass"></i> Search`;

    }

}

// ==============================
// DISPLAY WEATHER
// ==============================

function displayWeather(data){

    cityName.innerHTML=`📍 ${data.name}, ${data.sys.country}`;

    temperature.innerHTML=Math.round(data.main.temp);

    condition.innerHTML=data.weather[0].description;

    feelsLike.innerHTML=Math.round(data.main.feels_like);

    humidity.innerHTML=data.main.humidity+" %";

    wind.innerHTML=data.wind.speed+" m/s";

    pressure.innerHTML=data.main.pressure+" hPa";

    visibility.innerHTML=(data.visibility/1000).toFixed(1)+" km";

    weatherIcon.src=
`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    weatherIcon.alt=data.weather[0].description;

    sunrise.innerHTML=convertTime(data.sys.sunrise);

    sunset.innerHTML=convertTime(data.sys.sunset);

    changeBackground(data.weather[0].main);

}

// ==============================
// TIME CONVERTER
// ==============================

function convertTime(time){

    const date=new Date(time*1000);

    return date.toLocaleTimeString([],{

        hour:"2-digit",

        minute:"2-digit"

    });

}

// ==============================
// CHANGE BACKGROUND
// ==============================

function changeBackground(weather){

    body.className="";

    switch(weather){

        case "Clear":

            body.classList.add("sunny");

            break;

        case "Clouds":

            body.classList.add("cloudy");

            break;

        case "Rain":

        case "Drizzle":

        case "Thunderstorm":

            body.classList.add("rainy");

            break;

        case "Snow":

            body.classList.add("snow");

            break;

        default:

            body.classList.add("night");

    }

}