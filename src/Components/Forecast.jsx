import React from 'react'
import ClearIcon from '../assets/weather/clear.svg'
import CloudsIcon from '../assets/weather/clouds.svg'
import DrizzleIcon from '../assets/weather/drizzle.svg'
import RainIcon from '../assets/weather/rain.svg'
import SnowIcon from '../assets/weather/snow.svg'
import TunderstormIcon from '../assets/weather/thunderstorm.svg'
import AtmosphereIcon from '../assets/weather/atmosphere.svg'



const Forecast = ({ data, translateWeather }) => {
    // console.log(data);
    const getFormattedDateParts = (timestamp) => {
        const date = new Date(timestamp * 1000); // စက္ကန့်ကို မီလီစက္ကန့် ပြောင်းခြင်း

        return {
            weekday: date.toLocaleDateString('en-US', { weekday: 'short' }), // ဥပမာ - Wed
            day: date.toLocaleDateString('en-US', { day: '2-digit' }),       // ဥပမာ - 08
            month: date.toLocaleDateString('en-US', { month: 'short' })      // ဥပမာ - Jul
        };
    };
    const getWeatherIcon = (status) => {
        // console.log('Weather status:', typeof status, status); // Weather ID ကို console.log မှာ ပြပါမယ်
        status = status.toString(); // Weather ID ကို string အဖြစ် ပြောင်းပေးခြင်း
        switch (true) {
            case status <= "232":
                return TunderstormIcon;
            case status <= "321":
                return DrizzleIcon;
            case status <= "531":
                return RainIcon;
            case status <= "622":
                return SnowIcon;
            case status <= "781":
                return AtmosphereIcon;
            case status === "800":
                return ClearIcon;
            case status <= "804":
                return CloudsIcon;
            default:
                return CloudsIcon;
        }
    };
    return (
        <div className='w-full bg-white/20 backdrop-blur-lg border border-white/20 p-4 rounded-md'>
            <h1 className='text-white font-bold '>４日間の天気予報</h1>

            <div className='flex justify-around gap-4 mt-4'>
                {data.forecast.slice(1, 5).map((item, index) => {
                    const iconSrc = getWeatherIcon(item.weather[0].id); // Weather ID ကို သုံးပြီး icon ကို ရွေးချယ်ခြင်း 

                    // forecast ထဲက dt ကို getFormattedDateParts ထဲ ထည့်ပေးခြင်း
                    const dateParts = getFormattedDateParts(item.dt);

                    return (
                        <div key={index} className='bg-white/20 border border-white/20 p-4 rounded-md w-1/4'>
                            {/* ဒီမှာ Date ကို ပြပါမယ် */}
                            <h1 className='text-white/90 font-bold text-2xl text-center mb-1'>
                                {dateParts.weekday} {dateParts.day} {dateParts.month}
                            </h1>
                            <div className='flex justify-between items-center mb-2'>
                                {/* မိုးလေဝသ အခြေအနေ (ဥပမာ - Rain, Clouds) */}
                                <h6 className='text-white/90 font-medium'>
                                    {translateWeather(item.weather && item.weather[0] ? item.weather[0].main : 'Unknown')}
                                </h6>
                                {/* အပူချိန် (သင့် Data ပုံစံအရ item.main.temp ဖြစ်နိုင်ပါတယ်) */}
                                <h6 className='text-white/90 font-medium'>
                                    {item.main && item.main.temp ? Math.round(item.main.temp) : '--'}°C
                                </h6>
                            </div>
                            <div className='flex justify-center'>
                                <img src={iconSrc} alt="Weather Icon" />
                            </div>
                        </div>
                    );
                })}

            </div>
        </div>
    )
}

export default Forecast