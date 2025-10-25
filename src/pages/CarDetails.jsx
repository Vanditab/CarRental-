// src/pages/CarDetails.jsx

import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { assets, dummyCarData } from '../assets/assets' 
import Loader from '../components/Loader' // <--- YEH LINE FIX HO GAYI HAI

// --- Icons (Placeholders) ---
// Back Icon
const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline>
  </svg>
)
// Fuel Icon
const FuelIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="3" y1="22" x2="21" y2="22"></line><path d="M4 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"></path><path d="M14 22V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v18"></path><path d="M14 14h.01"></path><path d="M18 18h.01"></path><path d="M6 18h.01"></path><path d="M10 10h.01"></path>
    </svg>
)
// Transmission Icon
const TransmissionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 11h14v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V11Z"></path><path d="M5 11V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6"></path><path d="M12 11V5"></path><path d="M12 11v10"></path><path d="M9 11v10"></path><path d="M15 11v10"></path><path d="M12 5V3"></path><path d="M12 3h-1a1 1 0 0 0-1 1v1"></path>
    </svg>
)
// Users Icon
const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
)
// Location Icon
const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>
    </svg>
)
// Check Icon
const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
)
// --- End Icons ---


const CarDetails = () => {
  const { carId } = useParams() 
  const navigate = useNavigate() 
  const [car, setCar] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const findCar = dummyCarData.find(item => item._id === carId)
    
    const timer = setTimeout(() => {
      setCar(findCar)
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [carId])


  // --- Loading State ---
  if (loading) {
    return (
      <div className='flex flex-col items-center justify-center min-h-screen bg-light px-6 py-8'>
        <button
          onClick={() => navigate(-1)} 
          className='flex items-center gap-2 text-gray-700 font-semibold absolute top-6 left-6 md:left-16 lg:left-24 xl:left-32'
        >
          <ArrowLeftIcon />
          Back to Cars
        </button>
        
        {/* Loading Spinner Component */}
        <Loader />
      </div>
    )
  }

  // --- Car Not Found State ---
  if (!car) {
    return (
        <div className='flex flex-col items-center justify-center min-h-screen bg-light px-6 py-8'>
            <button
                onClick={() => navigate(-1)}
                className='flex items-center gap-2 text-gray-700 font-semibold absolute top-6 left-6 md:left-16 lg:left-24 xl:left-32'
            >
                <ArrowLeftIcon />
                Back to Cars
            </button>
            <h1 className='text-2xl font-semibold text-red-600'>Car Not Found</h1>
            <p className='text-gray-500 mt-2'>Sorry, we couldn't find details for this car.</p>
        </div>
    )
  }

  // --- Car Details Page (Updated Layout) ---
  return (
    <div className='bg-light min-h-screen px-6 md:px-16 lg:px-24 xl:px-32 py-8'>
      
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)} 
        className='flex items-center gap-2 text-gray-700 font-semibold mb-6'
      >
        <ArrowLeftIcon />
        Back to all cars 
      </button>

      {/* Main Content Grid */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
        
        {/* --- LEFT: Image + Details + Desc + Features --- */}
        <div className='lg:col-span-2'>
          {/* Car Image */}
          <div className='w-full h-auto md:h-[480px] bg-gray-100 rounded-lg overflow-hidden mb-6 shadow-md'>
            <img 
              src={car.image} 
              alt={`${car.brand} ${car.model}`}
              className='w-full h-full object-cover'
            />
          </div>
          
          {/* Car Title & Subtitle */}
          <h1 className='text-3xl font-bold text-gray-900'>
            {car.brand} {car.model}
          </h1>
          <p className='text-lg text-gray-500 mb-6'>{car.year} &bull; {car.category}</p>

          {/* Specs */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 text-center'>
            <div className='bg-white p-4 rounded-lg border border-borderColor'>
              <UsersIcon className='mx-auto mb-2' />
              <span className='text-sm text-gray-700 font-medium'>{car.seating_capacity} Seats</span>
            </div>
            <div className='bg-white p-4 rounded-lg border border-borderColor'>
              <FuelIcon className='mx-auto mb-2' />
              <span className='text-sm text-gray-700 font-medium'>{car.fuel_type}</span>
            </div>
            <div className='bg-white p-4 rounded-lg border border-borderColor'>
              <TransmissionIcon className='mx-auto mb-2' />
              <span className='text-sm text-gray-700 font-medium'>{car.transmission}</span>
            </div>
            <div className='bg-white p-4 rounded-lg border border-borderColor'>
              <LocationIcon className='mx-auto mb-2' />
              <span className='text-sm text-gray-700 font-medium'>{car.location}</span>
            </div>
          </div>
          
          {/* Description */}
          <div className='bg-white p-6 rounded-lg shadow-sm border border-borderColor mb-8'>
            <h2 className='text-2xl font-semibold text-gray-800 mb-4'>
              Description
            </h2>
            <p className='text-gray-600 leading-relaxed'>
              Experience the thrill of driving the {car.brand} {car.model}, a perfect blend of style, performance, and comfort. 
              This {car.year} model comes with a {car.fuel_type} engine and a {car.transmission} transmission, ensuring a smooth ride. 
              With seating for {car.seating_capacity}, it's the ideal choice for family trips, business meetings, or a luxurious weekend getaway. 
              Rent it today from our {car.location} branch.
            </p>
          </div>

          {/* Features */}
          <div className='bg-white p-6 rounded-lg shadow-sm border border-borderColor'>
            <h2 className='text-2xl font-semibold text-gray-800 mb-5'>
              Features
            </h2>
            <div className='grid grid-cols-2 gap-x-6 gap-y-4'>
              <div className='flex items-center gap-3'>
                <CheckIcon />
                <span className='text-gray-700 font-medium'>Leather Seats</span>
              </div>
              <div className='flex items-center gap-3'>
                <CheckIcon />
                <span className='text-gray-700 font-medium'>Panoramic Sunroof</span>
              </div>
              <div className='flex items-center gap-3'>
                <CheckIcon />
                <span className='text-gray-700 font-medium'>Wireless Charging</span>
              </div>
              <div className='flex items-center gap-3'>
                <CheckIcon />
                <span className='text-gray-700 font-medium'>360 Camera</span>
              </div>
              <div className='flex items-center gap-3'>
                <CheckIcon />
                <span className='text-gray-700 font-medium'>Apple CarPlay</span>
              </div>
              <div className='flex items-center gap-3'>
                <CheckIcon />
                <span className='text-gray-700 font-medium'>Heated Seats</span>
              </div>
            </div>
          </div>

        </div>

        {/* --- RIGHT: Booking Form --- */}
        <div className='lg:col-span-1'>
          <div className='bg-white p-6 rounded-lg shadow-sm border border-borderColor sticky top-24'>
            
            {/* Price */}
            <div className='flex items-baseline justify-between mb-6'>
              <span className='text-3xl font-bold text-gray-900'>
                ₹{car.pricePerDay}
              </span>
              <span className='text-lg text-gray-600'>per day</span>
            </div>
            
            {/* Booking Form */}
            <div className='flex flex-col gap-4 mb-6'>
              <div>
                <label htmlFor="pickupDate" className='block text-sm font-medium text-gray-700 mb-1'>
                  Pickup Date
                </label>
                <input 
                  type="date" 
                  id="pickupDate"
                  className='w-full p-3 border border-borderColor rounded-lg focus:ring-primary focus:border-primary'
                />
              </div>
              <div>
                <label htmlFor="returnDate" className='block text-sm font-medium text-gray-700 mb-1'>
                  Return Date
                </label>
                <input 
                  type="date" 
                  id="returnDate"
                  className='w-full p-3 border border-borderColor rounded-lg focus:ring-primary focus:border-primary'
                />
              </div>
            </div>
            
            {/* Book Now Button */}
            <button className='w-full bg-primary text-white py-3 rounded-lg font-semibold text-lg hover:bg-primary-dull transition-all duration-300'>
              Book Now
            </button>
            
            {/* Small Text */}
            <p className='text-xs text-gray-500 text-center mt-4'>
              No credit card required to reserve
            </p>

          </div>
        </div>

      </div>
    </div>
  )
}

export default CarDetails