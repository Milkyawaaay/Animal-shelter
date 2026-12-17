import { useEffect, useState } from 'react';
import axios from 'axios';

function Weather() {
    // Здесь хранится текущая погода. null означает, что данные ещё не получены.
    const [weather, setWeather] = useState(null);

    // После загрузки компонента обращаемся к внешнему сервису Open-Meteo.
    useEffect(() => {
        axios.get('https://api.open-meteo.com/v1/forecast', {
            params: {
                latitude: 56.3442, // Широта Дмитрова.
                longitude: 37.5204, // Долгота Дмитрова.
                current: 'temperature_2m,wind_speed_10m', // Какие текущие показатели получить.
                wind_speed_unit: 'ms' // Просим скорость ветра в метрах в секунду.
            }
        })
        .then(response => setWeather(response.data.current)) // Сохраняем текущие погодные данные.
        .catch(error => console.log(error)); // Ошибку запроса выводим в консоль.
    }, []);

    return (
        <section className="weather">
            <h2>Погода в Дмитрове</h2>

            <div className="weather-card">
                {weather ? (
                    <>
                        <div className="weather-item">
                            <span>🌡️</span>
                            <div>
                                <small>Температура</small>
                                <h3>{weather.temperature_2m} °C</h3>
                            </div>
                        </div>

                        <div className="weather-item">
                            <span>💨</span>
                            <div>
                                <small>Скорость ветра</small>
                                <h3>{weather.wind_speed_10m} м/с</h3>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        {/* Этот текст виден, пока API не вернул данные. */}
                        <p>Загрузка погоды...</p>
                    </>
                )}
            </div>

            <p className="weather-note">
                Актуальная погода для прогулок с питомцами 🐾
            </p>
        </section>
    );
}

export default Weather;
