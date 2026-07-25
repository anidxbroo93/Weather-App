 /* ==========================================
   WEATHER APP PRO V3.0
   PART 1 - FOUNDATION
========================================== */

// ==========================
// API KEY
// ==========================

const apiKey = "535f48621b857a59ddbc43216b8e47dc";

// ==========================
// DOM ELEMENTS
// ==========================

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");

const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const feelsLike = document.getElementById("feelsLike");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const forecastContainer = document.getElementById("forecastContainer");

const locationBtn = document.getElementById("locationBtn");
const themeBtn = document.getElementById("themeBtn");

const recentSearches = document.getElementById("recentSearches");

// ==========================
// SEARCH EVENTS
// ==========================

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {

        alert("Please enter a city name.");
        cityInput.focus();
        return;

    }

    getWeather(city);

});

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});

// ==========================
// LOADING
// ==========================

function showLoading() {

    searchBtn.disabled = true;
    searchBtn.innerText = "Loading...";

    cityName.innerText = "Loading...";
    temperature.innerText = "--°C";
    description.innerText = "Please wait...";

}

function hideLoading() {

    searchBtn.disabled = false;
    searchBtn.innerText = "Search";

}

// ==========================
// WEATHER FUNCTION
// ==========================

function getWeather(city){

    showLoading();

    const weatherURL =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    fetch(weatherURL)

    .then(response => response.json())

    .then(data => {

        hideLoading();

        if(data.cod != 200){

            alert("City Not Found!");

            return;

        }

        updateCurrentWeather(data);

        loadForecast(forecastURL);

        saveRecentSearch(city);

    })

    .catch(error=>{

        console.error(error);

        hideLoading();

        alert("Unable to fetch weather.");

    });

}

/* ==========================================
   WEATHER APP PRO V3.0
   PART 2 - CURRENT WEATHER UI
========================================== */

function updateCurrentWeather(data){

    // ==========================
    // City
    // ==========================

    cityName.innerText = data.name;

    // ==========================
    // Temperature
    // ==========================

    temperature.innerText =
    Math.round(data.main.temp) + "°C";

    // ==========================
    // Description
    // ==========================

    description.innerText =
    data.weather[0].description;

    // ==========================
    // Humidity
    // ==========================

    humidity.innerText =
    "💧 Humidity : " +
    data.main.humidity + "%";

    // ==========================
    // Wind
    // ==========================

    wind.innerText =
    "💨 Wind : " +
    data.wind.speed + " m/s";

    // ==========================
    // Feels Like
    // ==========================

    feelsLike.innerText =
    "🌡 Feels Like : " +
    Math.round(data.main.feels_like) +
    "°C";

    // ==========================
    // Pressure
    // ==========================

    pressure.innerText =
    "📈 Pressure : " +
    data.main.pressure +
    " hPa";

    // ==========================
    // Visibility
    // ==========================

    visibility.innerText =
    "👀 Visibility : " +
    (data.visibility / 1000) +
    " km";

    // ==========================
    // Weather Icon
    // ==========================

    weatherIcon.src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    weatherIcon.alt =
    data.weather[0].description;

    // ==========================
    // Sunrise
    // ==========================

    const sunriseTime =
    new Date(data.sys.sunrise * 1000);

    sunrise.innerText =
    "🌅 Sunrise : " +
    sunriseTime.toLocaleTimeString([],{
        hour:"2-digit",
        minute:"2-digit"
    });

    // ==========================
    // Sunset
    // ==========================

    const sunsetTime =
    new Date(data.sys.sunset * 1000);

    sunset.innerText =
    "🌇 Sunset : " +
    sunsetTime.toLocaleTimeString([],{
        hour:"2-digit",
        minute:"2-digit"
    });

    // ==========================
    // Dynamic Background
    // ==========================

    const weather =
    data.weather[0].main;

    if(weather==="Clear"){

        document.body.style.background =
        "linear-gradient(135deg,#FFD54F,#FF9800)";

    }

    else if(weather==="Clouds"){

        document.body.style.background =
        "linear-gradient(135deg,#90A4AE,#546E7A)";

    }

    else if(weather==="Rain"){

        document.body.style.background =
        "linear-gradient(135deg,#42A5F5,#1565C0)";

    }

    else if(weather==="Drizzle"){

        document.body.style.background =
        "linear-gradient(135deg,#4FC3F7,#0288D1)";

    }

    else if(weather==="Thunderstorm"){

        document.body.style.background =
        "linear-gradient(135deg,#303030,#000000)";

    }

    else if(weather==="Snow"){

        document.body.style.background =
        "linear-gradient(135deg,#ECEFF1,#CFD8DC)";

    }

    else if(weather==="Mist"){

        document.body.style.background =
        "linear-gradient(135deg,#B0BEC5,#78909C)";

    }

    else if(weather==="Fog"){

        document.body.style.background =
        "linear-gradient(135deg,#B0BEC5,#607D8B)";

    }

    else{

        document.body.style.background =
        "linear-gradient(135deg,#4facfe,#00f2fe)";

    }

}

/* ==========================================
   WEATHER APP PRO V3.0
   PART 3 - FORECAST + GPS
========================================== */

// ==========================
// 5 DAY FORECAST
// ==========================

function loadForecast(forecastURL){

    fetch(forecastURL)

    .then(response => response.json())

    .then(data => {

        forecastContainer.innerHTML = "";

        for(let i = 0; i < data.list.length; i += 8){

            const day = data.list[i];

            const date = new Date(day.dt_txt);

            const dayName =
            date.toLocaleDateString("en-US",{
                weekday:"short"
            });

            forecastContainer.innerHTML += `

            <div class="forecast-card">

                <h3>${dayName}</h3>

                <img
                src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png"
                alt="${day.weather[0].description}">

                <h2>${Math.round(day.main.temp)}°C</h2>

                <p>${day.weather[0].main}</p>

            </div>

            `;

        }

    })

    .catch(error=>{

        console.log(error);

    });

}

// ==========================
// GPS BUTTON
// ==========================

locationBtn.addEventListener("click", getCurrentLocation);

// ==========================
// CURRENT LOCATION
// ==========================

function getCurrentLocation(){

    if(!navigator.geolocation){

        alert("Geolocation is not supported.");

        return;

    }

    searchBtn.disabled = true;
    searchBtn.innerText = "Getting Location...";

    navigator.geolocation.getCurrentPosition(

        function(position){

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            getWeatherByCoords(lat, lon);

        },

        function(error){

            hideLoading();

            console.log(error);

            alert("Location Permission Denied.");

        }

    );

}

// ==========================
// WEATHER BY COORDINATES
// ==========================

function getWeatherByCoords(lat, lon){

    const url =
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    fetch(url)

    .then(response => response.json())

    .then(data => {

        hideLoading();

        updateCurrentWeather(data);

        cityInput.value = data.name;

        const forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        loadForecast(forecastURL);

    })

    .catch(error=>{

        console.log(error);

        hideLoading();

        alert("Unable to fetch current location weather.");

    });

}

/* ==========================================
   WEATHER APP PRO V3.0
   PART 3 - FORECAST + GPS
========================================== */

// ==========================
// 5 DAY FORECAST
// ==========================

function loadForecast(forecastURL){

    fetch(forecastURL)

    .then(response => response.json())

    .then(data => {

        forecastContainer.innerHTML = "";

        for(let i = 0; i < data.list.length; i += 8){

            const day = data.list[i];

            const date = new Date(day.dt_txt);

            const dayName =
            date.toLocaleDateString("en-US",{
                weekday:"short"
            });

            forecastContainer.innerHTML += `

            <div class="forecast-card">

                <h3>${dayName}</h3>

                <img
                src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png"
                alt="${day.weather[0].description}">

                <h2>${Math.round(day.main.temp)}°C</h2>

                <p>${day.weather[0].main}</p>

            </div>

            `;

        }

    })

    .catch(error=>{

        console.log(error);

    });

}

// ==========================
// GPS BUTTON
// ==========================

locationBtn.addEventListener("click", getCurrentLocation);

// ==========================
// CURRENT LOCATION
// ==========================

function getCurrentLocation(){

    if(!navigator.geolocation){

        alert("Geolocation is not supported.");

        return;

    }

    searchBtn.disabled = true;
    searchBtn.innerText = "Getting Location...";

    navigator.geolocation.getCurrentPosition(

        function(position){

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            getWeatherByCoords(lat, lon);

        },

        function(error){

            hideLoading();

            console.log(error);

            alert("Location Permission Denied.");

        }

    );

}

// ==========================
// WEATHER BY COORDINATES
// ==========================

function getWeatherByCoords(lat, lon){

    const url =
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    fetch(url)

    .then(response => response.json())

    .then(data => {

        hideLoading();

        updateCurrentWeather(data);

        cityInput.value = data.name;

        const forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        loadForecast(forecastURL);

    })

    .catch(error=>{

        console.log(error);

        hideLoading();

        alert("Unable to fetch current location weather.");

    });

}

// ==========================
// SAVE RECENT SEARCH
// ==========================

function saveRecentSearch(city) {

    let searches = JSON.parse(localStorage.getItem("recentSearches")) || [];

    if (!searches.includes(city)) {
        searches.unshift(city);
    }

    if (searches.length > 5) {
        searches.pop();
    }

    localStorage.setItem(
        "recentSearches",
        JSON.stringify(searches)
    );

    showRecentSearches();

}

function showRecentSearches() {

    if (!recentSearches) return;

    let searches =
        JSON.parse(localStorage.getItem("recentSearches")) || [];

    recentSearches.innerHTML = "";

    searches.forEach(city => {

        let btn = document.createElement("button");

        btn.innerText = city;

        btn.onclick = function () {

            cityInput.value = city;

            getWeather(city);

        };

        recentSearches.appendChild(btn);

    });

}

showRecentSearches();