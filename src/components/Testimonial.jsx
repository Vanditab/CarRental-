import React from 'react'
// assets se star_icon ki zaroorat nahi hai, hum SVG use karenge
import { testimonialData } from '../assets/assets' 

// --- Star Icon (SVG) ---
// Humne yeh naya component banaya hai
const StarIcon = ({ filled }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="20" 
    height="20" 
    viewBox="0 0 24 24" 
    // Agar 'filled' hai toh yellow, nahi toh gray
    fill={filled ? "#FBBF24" : "#D1D5DB"} 
    stroke={filled ? "#FBBF24" : "#D1D5DB"}
    strokeWidth="1" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

// --- Star Rating Component ---
// Yeh component rating ke hisaab se stars dikhayega
const StarRating = ({ rating }) => {
  return (
    <div className="flex gap-0.5 mb-4"> {/* Gap kam kar diya */}
      {[...Array(5)].map((_, index) => (
        <StarIcon key={index} filled={index < rating} />
      ))}
    </div>
  );
};


const Testimonials = () => {
  return (
    <div className='py-16 px-6 md:px-16 lg:px-24 xl:px-32 bg-white'>
      {/* --- HEADING --- */}
      <div className='text-center mb-12'>
        <h2 className='text-3xl md:text-4xl font-semibold text-gray-800'>
          What Our Customers Say
        </h2>
        <p className='text-gray-600 mt-2 max-w-2xl mx-auto'>
          Discover why discerning travelers choose CarRental for their luxury accommodations around the world.
        </p>
      </div>

      {/* --- TESTIMONIAL CARDS (Grid) --- */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
        {testimonialData.map((item) => (
          <div 
            key={item.id} 
            className='bg-light p-6 rounded-lg shadow-sm border border-borderColor flex flex-col'
          >
            {/* --- Card Header: Image + Name/Location --- */}
            <div className='flex items-center gap-4 mb-4'>
              <img 
                src={item.image} 
                alt={item.name} 
                className='w-12 h-12 rounded-full object-cover bg-gray-200' // Added bg-gray-200 for placeholder
              />
              <div>
                <h4 className='font-semibold text-gray-800'>{item.name}</h4>
                <p className='text-sm text-gray-500'>{item.location}</p>
              </div>
            </div>

            {/* --- Rating (FIXED) --- */}
            {/* Yahaan humne naya StarRating component use kiya hai */}
            <StarRating rating={item.rating} />

            {/* --- Testimonial Text --- */}
            <p className='text-gray-600 text-base leading-relaxed'>
              "{item.text}"
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials

