import './App.css'
import CurrentWeather from './Components/CurrentWeather'
import Input from './Components/Input'
import Forecast from './Components/Forecast'
import { api, api_key } from './api/api'
import { useEffect, useState } from 'react'
import axios from 'axios'
import SearchWeatherAndNoFound from './Components/SearchWeatherAndNoFound'

function App() {
  const [userInput, setUserInput] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [noFound, setNoFound] = useState(false);
  const fetchWeather = async (city) => {
    try {
      // အဆင့် ၁: ဂျပန်လို မြို့နာမည်ကို Lat/Lon ပြောင်းပေးမယ့် Geocoding API ခေါ်ခြင်း
      // (အပေါ်က baseURL က '.../2.5/weather' ဖြစ်နေရင် ဒီအတွက် သီးသန့် axios အပြည့်အစုံ ရေးပေးရပါမယ်)
      const geoResponse = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
        params: {
          q: city.trim(),
          limit: 1,
          appid: api_key
        }
      });

      // မြို့ကို ရှာမတွေ့ရင် Error ပြမယ်
      if (geoResponse.data.length === 0) {
        throw new Error('City not found');
      }

      // ရလာတဲ့ coordinates တွေကို ယူမယ်
      const { lat, lon } = geoResponse.data[0];

      // အဆင့် ၂: Lat/Lon ကို သုံးပြီး တကယ့် Weather Data ကို လှမ်းခေါ်ခြင်း
      const response = await api.get('/weather', {
        params: {
          lat: lat,
          lon: lon,
          appid: api_key,
          units: 'metric',
          lang: 'ja' // ရလဒ်စာသားတွေကို ဂျပန်လို ပြန်ပေးဖို့
        }
      });

      const forecastResponse = await api.get('/forecast', {
        params: {
          lat: lat,
          lon: lon,
          appid: api_key,
          units: 'metric',
          lang: 'ja' // ရလဒ်စာသားတွေကို ဂျပန်လို ပြန်ပေးဖို့
        }
      });

      const dailyData = forecastResponse.data.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );

      // console.log('Weather data:', response.data);
      // console.log('Forecast data:', forecastResponse.data);
      return { ...response.data, forecast: dailyData };
    } catch (error) {
      console.error('Error fetching weather data:', error);
      throw error;
    }
  }

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (userInput.trim() === '') {
      return;
    }
    try {
      const weatherData = await fetchWeather(userInput);
      weatherData && setWeatherData(weatherData);
      setUserInput('');
      setNoFound(false);
    } catch (error) {
      setNoFound(true);
      weatherData && setWeatherData(null);
    }
  }

  const translateWeather = (mainWeather) => {

    const weatherInJapanese = {
      "Clear": "晴れ",
      "Clouds": "曇り",
      "Rain": "雨",
      "Drizzle": "霧雨",
      "Thunderstorm": "雷雨",
      "Snow": "雪",
      "Mist": "靄 (もや)",
      "Smoke": "煙",
      "Haze": "霞 (かすみ)",
      "Dust": "ほこり",
      "Fog": "霧",
      "Sand": "砂",
      "Ash": "火山灰",
      "Squall": "スコール",
      "Tornado": "竜巻"
    };

    // 該当する日本語があればそれを表示し、なければ元の英語を表示する
    return weatherInJapanese[mainWeather] || mainWeather;
  };
  return (
    <>
      <div className="max-w-full min-h-screen bg-linear-to-br from-sky-400 via-blue-500 to-indigo-700 px-55 py-8 flex flex-col items-center  gap-8
      ">
        <h1 className='text-white text-4xl font-bold'>天気予報</h1>

        <Input value={userInput} onChange={(e) => setUserInput(e.target.value)} onSubmit={handleSearchSubmit} />


        {
          weatherData == null ?

            <SearchWeatherAndNoFound noFound={noFound} />
            :
            <>
              <CurrentWeather data={weatherData} translateWeather={translateWeather} />
              <Forecast data={weatherData} translateWeather={translateWeather} />
            </>
        }
      </div>
    </>
  )

}

export default App
