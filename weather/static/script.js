// DOM Elements
const weatherForm = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const cityName = document.getElementById('city-name');
const dateTime = document.getElementById('date-time');
const temperature = document.getElementById('temperature');
const weatherIcon = document.getElementById('weather-icon');
const weatherDescription = document.getElementById('weather-description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const pressure = document.getElementById('pressure');
const visibility = document.getElementById('visibility');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');
const weatherCard = document.querySelector('.weather-card');

// Suggestion dropdown
let suggestionBox = document.createElement('ul');
suggestionBox.id = 'suggestion-box';
suggestionBox.style.position = 'absolute';
suggestionBox.style.background = '#fff';
suggestionBox.style.borderRadius = '10px';
suggestionBox.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
suggestionBox.style.listStyle = 'none';
suggestionBox.style.padding = '0';
suggestionBox.style.margin = '5px 0 0 0';
suggestionBox.style.zIndex = '1000';
suggestionBox.style.width = cityInput.offsetWidth + 'px';
suggestionBox.style.display = 'none';
cityInput.parentNode.appendChild(suggestionBox);

// Для хранения выбранных координат
let selectedCoords = null;

// Event Listeners
weatherForm.addEventListener('submit', getWeather);
cityInput.addEventListener('input', showSuggestions);
document.addEventListener('click', (e) => {
    if (e.target !== cityInput) suggestionBox.style.display = 'none';
});

async function showSuggestions() {
    const query = cityInput.value.trim();
    selectedCoords = null;
    if (!query) {
        suggestionBox.style.display = 'none';
        return;
    }
    try {
        const res = await fetch(`/suggest?q=${encodeURIComponent(query)}`);
        const suggestions = await res.json();
        suggestionBox.innerHTML = '';
        if (suggestions.length) {
            suggestions.forEach(cityObj => {
                const li = document.createElement('li');
                li.textContent = cityObj.display;
                li.style.padding = '10px 20px';
                li.style.cursor = 'pointer';
                li.style.transition = 'background 0.2s';
                li.addEventListener('mousedown', () => {
                    cityInput.value = cityObj.display;
                    selectedCoords = { lat: cityObj.lat, lon: cityObj.lon };
                    suggestionBox.style.display = 'none';
                });
                li.addEventListener('mouseover', () => {
                    li.style.background = '#f1f2f6';
                });
                li.addEventListener('mouseout', () => {
                    li.style.background = '';
                });
                suggestionBox.appendChild(li);
            });
            suggestionBox.style.display = 'block';
            suggestionBox.style.width = cityInput.offsetWidth + 'px';
            suggestionBox.style.left = cityInput.offsetLeft + 'px';
            suggestionBox.style.top = (cityInput.offsetTop + cityInput.offsetHeight) + 'px';
        } else {
            suggestionBox.style.display = 'none';
        }
    } catch {
        suggestionBox.style.display = 'none';
    }
}

// Get weather data
async function getWeather(e) {
    e.preventDefault();
    suggestionBox.style.display = 'none';
    showLoading();
    let url;
    if (selectedCoords) {
        url = `/weather?lat=${selectedCoords.lat}&lon=${selectedCoords.lon}`;
    } else {
        const city = cityInput.value.trim();
        if (!city) {
            showError('Please enter a city name');
            return;
        }
        url = `/weather?city=${encodeURIComponent(city)}`;
    }
    try {
        const response = await fetch(url);
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found. Please try again.');
            } else {
                throw new Error('Failed to fetch weather data. Please try again later.');
            }
        }
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        displayWeather(data);
    } catch (error) {
        showError(error.message);
    }
}

// Display weather data
function displayWeather(data) {
    hideLoading();
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    const date = new Date(data.dt * 1000);
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    dateTime.textContent = date.toLocaleDateString('en-US', options);
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    weatherDescription.textContent = data.weather[0].description;
    const iconCode = data.weather[0].icon;
    weatherIcon.className = 'fas';
    if (iconCode.includes('01')) {
        weatherIcon.classList.add('fa-sun', 'sunny');
        document.body.className = 'clear';
    } else if (iconCode.includes('09') || iconCode.includes('10')) {
        weatherIcon.classList.add('fa-cloud-rain', 'rainy');
        document.body.className = 'rain';
    } else if (iconCode.includes('11')) {
        weatherIcon.classList.add('fa-bolt', 'thunderstorm');
        document.body.className = 'thunderstorm';
    } else if (iconCode.includes('13')) {
        weatherIcon.classList.add('fa-snowflake', 'snowy');
        document.body.className = 'snow';
    } else if (iconCode.includes('50')) {
        weatherIcon.classList.add('fa-smog');
        document.body.className = 'clouds';
    } else {
        weatherIcon.classList.add('fa-cloud', 'cloudy');
        document.body.className = 'clouds';
    }
    weatherCard.style.transform = 'scale(0.98)';
    weatherCard.style.opacity = '0.8';
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} km/h`;
    pressure.textContent = `${data.main.pressure} hPa`;
    visibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
    setTimeout(() => {
        weatherCard.style.transform = 'scale(1)';
        weatherCard.style.opacity = '1';
    }, 50);
    weatherCard.classList.remove('hidden');
}

function showLoading() {
    loading.classList.add('show');
    weatherCard.classList.add('hidden');
    errorMessage.classList.remove('show');
}

function hideLoading() {
    loading.classList.remove('show');
}

function showError(message) {
    hideLoading();
    errorText.textContent = message;
    errorMessage.classList.add('show');
    weatherCard.classList.add('hidden');
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 5000);
}

window.addEventListener('DOMContentLoaded', () => {
    // cityInput.value = 'London';
    // getWeather(new Event('submit'));
});