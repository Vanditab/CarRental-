// src/components/Loader.jsx

import React from 'react'

const Loader = () => {
  return (
    <div className='flex flex-col items-center gap-4'>
        {/* Yeh aapka original spinner hai */}
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className='text-lg text-gray-600'>Loading Car Details...</p>
    </div>
  )
}

export default Loader