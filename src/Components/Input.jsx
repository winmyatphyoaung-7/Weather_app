import React from 'react'
import '../App.css'

const Input = ({ value, onChange , onSubmit }) => {
    return (
        <>
            <form onSubmit={onSubmit} className='w-full bg-white/20 backdrop-blur-lg border border-white/20 p-4 rounded-md'>
                
                    <div className='flex justify-between'>
                        <input
                            type="text"
                            placeholder='都市名を入力してください'
                            className='w-full bg-white/20 placeholder:text-white/70 p-2 rounded-md text-gray-700 border border-white/30 focus:ring-2 focus:ring-white focus:outline-none'
                            value={value}
                            onChange={onChange} onKeyDown={(e) => e.key == "Enter" && onSubmit(e)} />
                        <button type="submit" className='w-50  bg-white text-sky-600 hover:bg-sky-100 font-bold py-2 px-4 rounded'>検索</button>
                    </div>
                    <p className='text-white mt-4'>ヒント：「東京」、「ヤンゴン」、「バンコク」などを入力してみてください。</p>
                
            </form>
        </>
    )
}

export default Input