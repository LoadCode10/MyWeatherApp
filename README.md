Weather App 🌤️

A responsive web application that displays current weather and hourly forecast for any city using the OpenWeatherMap API. It also supports geolocation to get the weather for the user’s current location.

Table of Contents

Features

Technologies

Installation

Usage

API

File Structure

Features

Get current weather for any city.

Display temperature, humidity, feels like, wind speed, wind direction, and pressure.

Show hourly forecast with temperature and weather icons.

Supports geolocation to detect the user’s city automatically.

Error handling for invalid city names or API issues.

Technologies

HTML5 / CSS3 – Layout and styling

JavaScript (ES6) – DOM manipulation, async/await

OpenWeatherMap API – Fetch weather and forecast data

Browser Geolocation API – Get current location

Installation

Clone the repository:

git clone https://github.com/yourusername/weather-app.git


Open index.html in your browser.

Add your OpenWeatherMap API key in the script.js file:

const apiKey = "YOUR_API_KEY_HERE";

Usage

Enter a city name in the input field and click Search.

The app fetches the current weather and hourly forecast for that city.

If the input is empty, the app will try to fetch weather for your current location using geolocation.

Weather details are displayed in the cityNow section, including icons and additional information.

API

The app uses OpenWeatherMap API:

Current Weather API:
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}

Hourly Forecast API:
https://api.openweathermap.org/data/2.5/forecast?q={city}&units=metric&appid={API_KEY}

Geolocation API:
https://api.openweathermap.org/geo/1.0/reverse?lat={lat}&lon={lon}&limit=1&appid={API_KEY}

Note: For a 7-day forecast, OpenWeatherMap One Call API 3.0 subscription is required.

File Structure
weather-app/
├── index.html          # Main HTML file
├── style.css           # Styles for the app
├── script.js           # JavaScript for API requests and DOM updates
├── img/                # Icons for weather conditions and extra info
│   ├── thermostat.png
│   ├── wind.png
│   ├── chanceOfRain.png
│   └── uv.png
└── README.md           # Project documentation
