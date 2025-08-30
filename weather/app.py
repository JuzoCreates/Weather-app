from flask import Flask, send_from_directory, jsonify, request
import requests
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)

API_KEY = os.getenv('OPENWEATHER_API_KEY')
BASE_URL = 'http://api.openweathermap.org/data/2.5/weather'
GEO_URL = 'http://api.openweathermap.org/geo/1.0/direct'

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/weather')
def get_weather():
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    city = request.args.get('city')
    if lat and lon:
        params = {'lat': lat, 'lon': lon, 'appid': API_KEY, 'units': 'metric'}
    elif city:
        params = {'q': city, 'appid': API_KEY, 'units': 'metric'}
    else:
        return jsonify({'error': 'City or coordinates required'}), 400
    try:
        response = requests.get(BASE_URL, params=params)
        if response.status_code == 200:
            data = response.json()
            return jsonify(data)
        elif response.status_code == 404:
            return jsonify({'error': 'City not found'}), 404
        else:
            return jsonify({'error': 'Failed to fetch weather data'}), response.status_code
    except requests.exceptions.RequestException:
        return jsonify({'error': 'Network error occurred'}), 500
    except Exception:
        return jsonify({'error': 'An unexpected error occurred'}), 500

# City suggestions endpoint
@app.route('/suggest')
def suggest():
    query = request.args.get('q', '')
    if not query:
        return jsonify([])
    params = {'q': query, 'limit': 5, 'appid': API_KEY}
    try:
        response = requests.get(GEO_URL, params=params)
        if response.status_code == 200:
            cities = response.json()
            suggestions = [
                {
                    'display': f"{c['name']}, {c.get('country', '')}" + (f", {c.get('state', '')}" if c.get('state') else ""),
                    'lat': c['lat'],
                    'lon': c['lon']
                }
                for c in cities
            ]
            return jsonify(suggestions)
        return jsonify([])
    except Exception:
        return jsonify([])

@app.route('/static/<path:filename>')
def static_files(filename):
    return send_from_directory('static', filename)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)