# Weather Shower Application

A beautiful, functional weather application that displays real-time weather information for any city in the world with smooth animations and a responsive design.

## Features

- Real-time weather data for any city
- Beautiful, responsive UI with weather-based background themes
- Smooth animations and transitions
- Detailed weather information (temperature, humidity, wind speed, pressure, visibility)
- Error handling for invalid city names
- Loading states during data fetching

## Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Python Flask
- **API**: OpenWeatherMap API

## Setup Instructions

### Prerequisites

- Python 3.6 or higher
- pip (Python package installer)

### Installation

1. Clone or download this repository

2. Install the required Python packages:
   ```bash
   pip install -r requirements.txt
   ```

3. Get your free OpenWeatherMap API key:
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Navigate to the API keys section
   - Copy your API key

4. Configure the API key:
   - Open the `.env` file
   - Replace `your_api_key_here` with your actual API key:
     ```
     OPENWEATHER_API_KEY=your_actual_api_key_here
     ```

### Running the Application

1. Start the Flask server:
   ```bash
   python app.py
   ```

2. Open your web browser and navigate to:
   ```
   http://localhost:5000
   ```

3. Enter any city name in the search box to get its current weather information.

## Project Structure

```
weather-shower/
│
├── app.py              # Flask backend application
├── index.html          # Main HTML file
├── requirements.txt    # Python dependencies
├── .env               # Environment variables (API key)
├── README.md          # This file
│
├── static/
│   ├── style.css       # CSS styling
│   └── script.js       # JavaScript functionality
│
└── templates/          # (Not used in this implementation)
```

## Customization

You can customize the application by modifying:

- **HTML** (`index.html`): Structure and content
- **CSS** (`static/style.css`): Styling and animations
- **JavaScript** (`static/script.js`): Client-side functionality
- **Python** (`app.py`): Backend logic and API integration

## API Reference

This application uses the [OpenWeatherMap Current Weather API](https://openweathermap.org/current).

## Browser Support

This application works best on modern browsers that support:
- CSS3 animations and transitions
- Flexbox and Grid layouts
- Fetch API
- ES6 JavaScript features

## Troubleshooting

- **City not found**: Make sure you're entering a valid city name (e.g., "London", "New York", "Tokyo")
- **API key errors**: Verify your API key is correctly set in the `.env` file
- **Connection issues**: Check your internet connection and firewall settings

## License

This project is open source and available under the MIT License.