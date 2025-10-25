import React from 'react'
// ===== YEH IMPORT FIX KIYA GAYA HAI (.js hata diya hai) =====
import { dummyBookingData, assets } from '../assets/assets' 

// --- Icons (Ab assets se aa rahe hain) ---
const LocationIcon = () => (
    <img src={assets.location_icon} alt="Location" className='w-4 h-4' />
)
const CalendarIcon = () => (
    // Calendar icon ke liye hum ek simple SVG use kar lete hain,
    // kyunki woh assets mein nahi tha.
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
)
// --- End Icons ---


const MyBookings = () => {
    // Currency abhi hardcode kar rahe hain
    const currency = '₹' 

    return (
        <div className='bg-light min-h-screen px-6 md:px-16 lg:px-24 xl:px-32 py-10'>
            
            {/* Header */}
            <div className='mb-8'>
                <h1 className='text-4xl font-bold text-gray-900 mb-2'>
                    My Bookings
                </h1>
                <p className='text-lg text-gray-600'>
                    View and manage your car bookings
                </p>
            </div>

            {/* Bookings List (Ab assets.js se data le raha hai) */}
            <div className='flex flex-col gap-6'>
                {dummyBookingData.length > 0 ? (
                    dummyBookingData.map((booking) => (
                        <div key={booking._id} className='bg-white p-4 rounded-lg shadow-sm border border-borderColor flex flex-wrap md:flex-nowrap items-center gap-4'>
                            
                            {/* 1. Image */}
                            <img 
                                src={booking.carImage} 
                                alt={booking.carName}
                                className='w-full h-40 md:w-36 md:h-24 object-cover rounded-md flex-shrink-0'
                            />

                            {/* 2. Car Details */}
                            <div className='w-full md:w-auto md:flex-1'>
                                <h3 className='text-lg font-bold text-gray-900'>{booking.carName}</h3>
                                <p className='text-sm text-gray-500'>{booking.carSubtitle}</p>
                            </div>

                            {/* 3. Booking Info */}
                            <div className='w-full md:w-auto md:flex-1 text-sm text-gray-700 space-y-2'>
                                <div className='flex items-center gap-2'>
                                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                        {booking.status}
                                    </span>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <CalendarIcon />
                                    <span>{booking.pickupDate} - {booking.returnDate}</span>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <LocationIcon />
                                    <span>{booking.pickupLocation} to {booking.returnLocation}</span>
                                </div>
                            </div>

                            {/* 4. Price */}
                            <div className='w-full md:w-auto text-left md:text-right'>
                                <p className='text-gray-500 text-sm'>Total Price</p>
                                <p className='text-2xl font-bold text-gray-900'>
                                    {currency}{booking.totalPrice}
                                </p>
                                <p className='text-xs text-gray-400'>Booked on {booking.bookedOnDate}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className='text-center text-gray-500'>You have no bookings.</p>
                )}
            </div>
        </div>
    )
}

export default MyBookings

