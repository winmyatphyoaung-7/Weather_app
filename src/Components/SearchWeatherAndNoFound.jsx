import React from 'react'
import SearchCity from '../assets/message/search-city.png'
import NoFoundImg from '../assets/message/not-found.png'

const SearchWeatherAndNoFound = ({noFound}) => {
    return (
        <>
            <div  className='w-full bg-white/20 backdrop-blur-lg border border-white/20 p-4 rounded-md'>

                <div className='flex flex-col items-center'>
                    <div className='flex justify-center'>
                    <img className='w-80 ' src={noFound ? NoFoundImg : SearchCity } alt="Search City" />
                    
                </div>
                <div className='mt-4'>
                    <p className='text-white ml-4'>{noFound ? '都市が見つかりませんでした。もう一度試してください。' : '都市名を入力してください'}</p>
                </div>
                </div>

            </div>
        </>
    )
}

export default  SearchWeatherAndNoFound