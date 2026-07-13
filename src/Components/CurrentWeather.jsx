import React from 'react'
import ClearIcon from '../assets/weather/clear.svg'
import CloudsIcon from '../assets/weather/clouds.svg'
import DrizzleIcon from '../assets/weather/drizzle.svg'
import RainIcon from '../assets/weather/rain.svg'
import SnowIcon from '../assets/weather/snow.svg'
import TunderstormIcon from '../assets/weather/thunderstorm.svg'
import AtmosphereIcon from '../assets/weather/atmosphere.svg'

const CurrentWeather = ({ data , translateWeather }) => {
    // console.log('CurrentWeather data:', data);

    const formatDate = (timestamp) => {
        if (!timestamp) return "";

        // OpenWeather timestamp ကို JS Date Object ပြောင်းခြင်း
        const date = new Date(timestamp * 1000);


        // နည်းလမ်း (ခ) တကယ်လို့ ဂျပန်လို "7月8日" ပုံစံမျိုး ပြချင်ရင်
        return date.toLocaleDateString('ja-JP', { month: 'long', day: 'numeric' });
    };

    const getWeatherIcon = (status) => {
            // console.log('Weather status:', typeof status, status); // Weather ID ကို console.log မှာ ပြပါမယ်
            switch (true) {
                case status <= 232:
                    return TunderstormIcon;
                case status <= 321:
                    return DrizzleIcon;
                case status <= 531:
                    return RainIcon;
                case status <= 622:
                    return SnowIcon;
                case status <= 781:
                    return AtmosphereIcon;
                case status === 800:
                    return ClearIcon;
                case status <= 804:
                    return CloudsIcon;
                default:
                    return CloudsIcon;
            }
        };

    const iconSrc = getWeatherIcon(data?.weather[0]?.id); // Weather ID ကို သုံးပြီး icon ကို ရွေးချယ်ခြင်း
    return (
        <div className='w-full bg-white/20 backdrop-blur-lg border border-white/20 p-4 rounded-md'>
            <div className='flex items-center justify-between gap-4'>
                <div className='w-1/2'>
                    <div className='mb-8'>
                        <div>
                            <h2 className='text-white text-3xl font-bold'>{data?.name}</h2>
                        </div>
                        <div className='mb-8'>
                            <small className=' text-white text-lg'>{data?.weather[0]?.description}</small>
                        </div>
                        <div>
                            <p className='text-white font-bold text-2xl'> {formatDate(data?.dt)}</p>
                        </div>
                    </div>

                    <div className='flex items-center gap-4'>
                        <div className='mr-4'>
                            <h1 className='text-white text-7xl font-bold'>{Math.round(data?.main.temp)}°C</h1>
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-white text-lg'>{translateWeather(data?.weather[0]?.main)}</span>
                            <span className='text-white text-lg'>体感温度 {Math.round(data?.main.feels_like)}°C</span>
                        </div>
                    </div>
                </div>
                <div className='flex-1 w-1/2'>

                    <div>
                        <div className='bg-white/20 border border-white/20 p-2 rounded-md flex justify-center'>
                            <img className='w-24 h-24' src={iconSrc} alt="" />
                        </div>
                        {/* humidity */}
                        <div className='flex items-center justify-between w-full bg-white/20  border border-white/20 p-2 rounded-md mt-4'>
                            <div className='font-bold text-white/80'>湿度</div>
                            <div className='font-bold text-white/90'>{data?.main.humidity}%</div>
                        </div>

                        <div className='flex items-center justify-between w-full bg-white/20  border border-white/20 p-2 rounded-md mt-4'>
                            <div className='font-bold text-white/80'>風速</div>
                            <div className='font-bold text-white/90'>{data?.wind.speed} m/s</div>
                        </div>

                        <div className='flex items-center justify-between w-full bg-white/20  border border-white/20 p-2 rounded-md mt-4'>
                            <div className='font-bold text-white/80'>気圧</div>
                            <div className='font-bold text-white/90'>{data?.main.pressure} hPa</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CurrentWeather