import React from 'react'
import { assets } from '../assets/assets' 

// --- SVG Icons (Taaki crash na ho) ---
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)
const ChevronDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
)
// --- End SVG Icons ---

const Hero = () => {
  return (
    <div className='h-screen flex flex-col items-center
    justify-center gap-14 bg-light text-center px-4'>
      
      <h1 className='text-4xl md:text-5xl font-semibold'>Luxury cars on Rent </h1>

      <form className='bg-white rounded-lg px-4 py-4 w-full max-w-3xl shadow-lg
                    flex flex-col md:flex-row items-center gap-4'>
        
        {/* --- 1. PICKUP LOCATION (Fixed) --- */}
        <div className='flex flex-col text-left w-full md:w-auto md:flex-1 md:border-r border-gray-300 md:pr-4'> 
          <label htmlFor="location" className='text-sm font-semibold text-gray-500'>
            Pickup Location
          </label>
          <div className='relative w-full'>
            <select 
              id="location" 
              className='bg-transparent border-none outline-none text-lg font-semibold text-gray-800 -mt-1 w-full appearance-none pr-6'
            >
              <option value="">Please select location</option>
              <option value="nashik">Nashik</option>
              <option value="mumbai">Mumbai</option>
              <option value="delhi">Delhi</option>
              <option value="bangalore">Bangalore</option>
              <option value="pune">Pune</option>
            </select>
            <div className='absolute inset-y-0 right-0 flex items-center px-1 pointer-events-none'>
              <ChevronDownIcon />
            </div>
          </div>
        </div>
        
        {/* --- 2. PICK-UP DATE --- */}
        <div className='flex flex-col text-left w-full md:w-auto md:flex-1 md:border-r border-gray-300 md:pr-4'> 
          <label htmlFor="pickup-date" className='text-sm font-semibold text-gray-500'>
            Pick-up Date
          </label>
          <input 
            type="date" 
            id="pickup-date"
            className='bg-transparent border-none outline-none text-lg font-semibold text-gray-800 -mt-1 w-full'
            defaultValue="2023-10-26" // Aapke screenshot se date
          />
        </div>

        {/* --- 3. RETURN DATE --- */}
        <div className='flex flex-col text-left w-full md:w-auto md:flex-1'> 
          <label htmlFor="return-date" className='text-sm font-semibold text-gray-500'>
            Return Date
          </label>
          <input 
            type="date" 
            id="return-date"
            className='bg-transparent border-none outline-none text-lg font-semibold text-gray-800 -mt-1 w-full'
            defaultValue="2023-10-28" // Aapke screenshot se date
          />
        </div>

        {/* --- 4. SEARCH BUTTON --- */}
        <button 
          type="submit" 
          className='flex items-center justify-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg w-full md:w-auto'
        >
          <SearchIcon />
          Search
        </button>
      </form>
      
      <img src={assets.main_car} alt="car" className='max-h-72'/>
    </div>
  )
}

export default Hero
