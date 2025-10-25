import React from 'react'
import { assets } from '../assets/assets' // assets import karein

// Example SVG Icon
const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
)

const Banner = () => {
  return (
    <div className='bg-white py-16 px-6 md:px-16 lg:px-24 xl:px-32'>
      <div className='flex flex-col md:flex-row items-center justify-between gap-12 bg-gray-100 p-8 md:p-12 rounded-lg'>
        
        {/* --- Left Side: Text Content --- */}
        <div className='flex-1 space-y-4 max-w-lg'>
          <h2 className='text-3xl font-semibold text-gray-800'>
            Do You Own a Luxury Car?
          </h2>
          <p className='text-gray-600'>
            Sell your car in 3 easy steps
          </p>
          <ul className='space-y-2 pt-2'>
            <li className='flex items-center gap-2'>
              <CheckIcon />
              <span className='text-gray-700'>Submit your car details</span>
            </li>
            <li className='flex items-center gap-2'>
              <CheckIcon />
              <span className='text-gray-700'>Get an instant offer</span>
            </li>
            <li className='flex items-center gap-2'>
              <CheckIcon />
              <span className='text-gray-700'>Get paid</span>
            </li>
          </ul>
          <button className='mt-4 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary-dull transition-all'>
            Get Started
          </button>
        </div>

        {/* --- Right Side: Image --- */}
        <div className='flex-1 flex justify-center md:justify-end'>
          {/* FIX: Yahaan text ki jagah 'img' tag ka istemaal karein */}
          <img 
            src={assets.banner_car_image} 
            alt="Luxury Car" 
            className='max-w-xs md:max-w-md w-full'
          />
        </div>
      </div>
    </div>
  )
}

export default Banner
