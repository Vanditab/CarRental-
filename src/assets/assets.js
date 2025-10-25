// --- IMAGE IMPORTS (Aapke folder se asli file names) ---
import main_car_image from './main_car.png';
import car_img1 from './car_image1.png';
import car_img2 from './car_image2.png';
import car_img3 from './car_image3.png';
import car_img4 from './car_image4.png';
import testimonial_img1 from './testimonial_image_1.png';
import testimonial_img2 from './testimonial_image_2.png';
import banner_car_img from './banner_car_image.png';
// import logo_image from './logo.png'; // <-- FIX: Is line ko hata diya/comment kar diya

// --- ICONS (Placeholder URLs) ---
const logo = 'https://placehold.co/150x40/000000/FFFFFF?text=CarRental' // <-- FIX: Logo ka placeholder vapas daal diya
const menu_icon = 'https://placehold.co/24x24/000000/FFFFFF?text=☰'
const search_icon = 'https://placehold.co/20x20/808080/ffffff?text=S'
const close_icon = 'https://placehold.co/24x24/FF0000/FFFFFF?text=X'
const users_icon = 'https://placehold.co/20x20/808080/FFFFFF?text=U'
const car_icon = 'https://placehold.co/20x20/808080/FFFFFF?text=C'
const location_icon = 'https://placehold.co/20x20/808080/FFFFFF?text=L'
const fuel_icon = 'https://placehold.co/20x20/808080/FFFFFF?text=F'
const arrow_icon = 'https://placehold.co/20x20/000000/FFFFFF?text=->'
const transmission_icon = 'https://placehold.co/20x20/808080/FFFFFF?text=T'
const star_icon = 'https://placehold.co/16x16/fbbf24/fbbf24?text=+' // Yellow Star Placeholder
const check_icon = 'https://placehold.co/20x20/22c55e/FFFFFF?text=✓' // Green Check Placeholder
const tick_icon = 'https://placehold.co/20x20/22c55e/FFFFFF?text=✓' // Green Tick Placeholder
const how_it_works_location_icon = 'https://placehold.co/32x32/3b82f6/FFFFFF?text=L' // Blue Location Placeholder
const how_it_works_date_icon = 'https://placehold.co/32x32/3b82f6/FFFFFF?text=D' // Blue Date Placeholder
const how_it_works_book_icon = 'https://placehold.co/32x32/3b82f6/FFFFFF?text=B' // Blue Book Placeholder

export const cityList = ['Nashik', 'Mumbai', 'Delhi', 'Bangalore', 'Pune']

export const assets = {
    // --- Asli Images ---
    main_car: main_car_image,
    car_image1: car_img1,
    car_image2: car_img2,
    car_image3: car_img3,
    car_image4: car_img4,
    testimonial_image_1: testimonial_img1,
    testimonial_image_2: testimonial_img2,
    banner_car_image: banner_car_img,
    // logo: logo_image, // <-- FIX: Yahaan se import wala hata diya
    
    // --- Icon Placeholders ---
    logo: logo, // <-- FIX: Yahaan par placeholder (const logo) daal diya
    menu_icon,
    search_icon,
    close_icon,
    users_icon,
    car_icon,
    location_icon,
    fuel_icon,
    arrow_icon,
    transmission_icon,
    star_icon, 
    check_icon, 
    tick_icon, 
    how_it_works_location_icon, 
    how_it_works_date_icon, 
    how_it_works_book_icon, 
}

export const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Cars", path: "/cars" },
    { name: "My Bookings", path: "/my-bookings" },
]

export const dummyCarData = [
    {
        "_id": "1", brand: "BMW", model: "X5", image: assets.car_image1, year: 2006, category: "SUV",
        seating_capacity: 4, fuel_type: "Hybrid", transmission: "Semi-Automatic", pricePerDay: 300,
        location: "Nashik", isAvailable: true,
    },
     {
        "_id": "2", brand: "Toyota", model: "Corolla", image: assets.car_image2, year: 2021, category: "Sedan",
        seating_capacity: 4, fuel_type: "Diesel", transmission: "Manual", pricePerDay: 130,
        location: "Mumbai", isAvailable: true,
    },
    {
        "_id": "3", brand: "Jeep ", model: "Wrangler", image: assets.car_image3, year: 2023, category: "SUV",
        seating_capacity: 4, fuel_type: "Hybrid", transmission: "Automatic", pricePerDay: 200,
        location: "Pune", isAvailable: true,
    },
    {
        "_id": "4", brand: "Ford", model: "Neo 6", image: assets.car_image4, year: 2022, category: "Sedan",
        seating_capacity: 2, fuel_type: "Diesel", transmission: "Semi-Automatic", pricePerDay: 209,
        location: "Delhi", isAvailable: true,
    },
     {
        "_id": "5", brand: "Mahindra", model: "XUV700", image: assets.car_image4,
        year: 2023, category: "SUV", seating_capacity: 7, fuel_type: "Diesel", transmission: "Automatic",
        pricePerDay: 70, location: "Bangalore", isAvailable: true,
    },
    {
        "_id": "6", brand: "Honda", model: "City", image: assets.car_image2,
        year: 2023, category: "Sedan", seating_capacity: 5, fuel_type: "Petrol", transmission: "Automatic",
        pricePerDay: 40, location: "Delhi", isAvailable: true,
    }
];

export const testimonialData = [
  {
    id: 1,
    name: "Vandita Belani",
    location: "Ashoka Marg, Nashik",
    rating: 5,
    image: assets.testimonial_image_1, // Asli image
    text: "I've rented cars from various companies, but the experience with CarRental was exceptional. The booking process was smooth, and the car was in pristine condition. Highly recommend!",
  },
  {
    id: 2,
    name: "Tanisha Dembla ",
    location: "Chembur, Mumbai",
    rating: 4,
    image: assets.testimonial_image_2, // Asli image
    text: "Experience with CarRental was amazing. The car was delivered right to my door, and the customer service was fantastic! Will definitely use them again for my next trip.",
  },
  {
    id: 3,
    name: "Ishika Dumbre",
    location: "Dombivali, Mumbai",
    rating: 5,
    image: assets.testimonial_image_1, // Asli image (re-using)
    text: "CarRental made my trip so much better. The car was clean, reliable, and exactly what I needed. Fair prices too! This is my go-to for car rentals.",
  },
];

// ===== YEH NAYA DATA ADD KIYA GAYA HAI =====
export const dummyBookingData = [
  {
    _id: "b1",
    carName: "BMW X5", // dummyCarData se match kiya
    carSubtitle: "2006 • SUV", // dummyCarData se match kiya
    carImage: assets.car_image1, // assets object se image li
    status: "Confirmed",
    pickupDate: "1/01/2026",
    returnDate: "1/15/2026",
    pickupLocation: "Airport Terminal 1",
    returnLocation: "Downtown Office",
    totalPrice: 475,
    bookedOnDate: "1/01/2025"
  },
  {
    _id: "b2",
    carName: "Honda City", // dummyCarData se match kiya
    carSubtitle: "2023 • Sedan", // dummyCarData se match kiya
    carImage: assets.car_image2, // assets object se image li
    status: "Confirmed",
    pickupDate: "2/10/2026",
    returnDate: "2/15/2026",
    pickupLocation: "Mumbai",
    returnLocation: "Pune",
    totalPrice: 350,
    bookedOnDate: "1/15/2025"
  },
  {
    _id: "b3",
    carName: "Jeep Wrangler", // dummyCarData se match kiya
    carSubtitle: "2023 • SUV", // dummyCarData se match kiya
    carImage: assets.car_image3, // assets object se image li
    status: "Pending",
    pickupDate: "3/01/2026",
    returnDate: "3/03/2026",
    pickupLocation: "Bangalore",
    returnLocation: "Bangalore",
    totalPrice: 150,
    bookedOnDate: "1/20/2025"
  }
];
// ==========================================

