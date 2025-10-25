import React from 'react'
import Title from './Title'
import { dummyCarData, assets } from '../assets/assets' 
import CarCard from './CarCard'
import { useNavigate } from 'react-router-dom'

const FeaturedSection = () => {

    const navigate = useNavigate()
  return (
    // Saare typos (lg:pc-24) fix kar diye hain
    <div className='flex flex-col items-center py-24 px-6 md:px-16
    lg:px-24 xl:px-32'>
        <div>
            <Title title='Featured Vehicles' subTitle='Explore our selection of 
            premium vehicles available for your next adventure.'/>
        </div>

      {/* Saare typos (sm:grid-col-2, mt-18) fix kar diye hain */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16'>
        {
          // ===== YEH RAHA FIX: 6 ko 4 kar diya hai =====
          dummyCarData.slice(0,4).map((car)=>(
            <div key={car._id}>
              <CarCard car={car}/>
            </div>
          ))
        }
      </div>
    
      <button  onClick={()=>{
          navigate('/cars'); scrollTo(0,0)
      }}
      // Typo 'mt-18' fix kar diya hai
      className='flex items-center justify-center gap-2 px-6 py-2 border
      border-borderColor hover:bg-gray-50 rounded-md mt-16 cursor-pointer'> 
          Explore all cars
          
          <img src={assets.arrow_icon} alt="arrow" className='h-4 w-4'/>
      </button>
</div>
  )
}

export default FeaturedSection