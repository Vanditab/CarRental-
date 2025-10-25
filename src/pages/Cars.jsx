// src/pages/Cars.jsx

import React, { useState } from 'react'
import { dummyCarData } from '../assets/assets' // Apna data import karein
import CarCard from '../components/CarCard' // Naya CarCard component import karein

// --- Search & Filter Icons ---
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
)
const FilterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
    </svg>
)
// --- End Icons ---


const Cars = () => {
  // Abhi hum filtering nahi kar rahe, par state mein data rakhna achhi practice hai
  const [cars, setCars] = useState(dummyCarData)
  const [searchTerm, setSearchTerm] = useState("")

  // TODO: Yahaan aap search logic add kar sakte hain
  // const filteredCars = cars.filter(car => 
  //   car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //   car.model.toLowerCase().includes(searchTerm.toLowerCase())
  // );
  // Aur neeche .map mein 'cars' ki jagah 'filteredCars' use karein

  return (
    <div className='bg-light min-h-screen px-6 md:px-16 lg:px-24 xl:px-32 py-10'>
      
      {/* Header */}
      <div className='text-center mb-10'>
        <h1 className='text-4xl font-bold text-gray-900 mb-2'>
          Available Cars
        </h1>
        <p className='text-lg text-gray-600'>
          Browse our selection of premium vehicles available for your next adventure
        </p>
      </div>

      {/* Search Bar */}
      <div className='relative max-w-2xl mx-auto mb-8'>
        <div className='absolute left-4 top-1/2 -translate-y-1/2'>
            <SearchIcon />
        </div>
        <input 
          type="text"
          placeholder='Search by make, model, or features'
          className='w-full py-4 pl-12 pr-12 border border-borderColor rounded-lg shadow-sm focus:ring-primary focus:border-primary'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className='absolute right-4 top-1/2 -translate-y-1/2 text-primary'>
            <FilterIcon />
        </button>
      </div>

      {/* Result Count */}
      <div className='mb-6'>
        <p className='text-gray-700 font-semibold'>
          Showing {cars.length} Cars
        </p>
      </div>

      {/* Cars Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
        {cars.map((car) => (
          <CarCard key={car._id} car={car} />
        ))}
      </div>

    </div>
  )
}

export default Cars