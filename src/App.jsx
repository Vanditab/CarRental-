import React, { useState } from 'react';

// 'useLocation' ki zaroorat nahi hai kyunki owner routes nahi hain
import { Routes, Route } from 'react-router-dom';

// Aapke user-facing pages
import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import Cars from './pages/Cars';
import MyBookings from './pages/MyBookings';

// Aapke common components
import Navbar from './components/Navbar';
import Footer from './components/footer'; 

// Owner waale saare imports yahaan se hata diye hain

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  
  // 'isOwnerPath' waala logic hata diya hai
  
  return (
    <>
      {/* Navbar ab har page par dikhega */}
      <Navbar setShowLogin={setShowLogin} />

      <Routes>
      
        <Route path='/' element={<Home />} />
        <Route path='/car-details/:id' element={<CarDetails />} />
        <Route path='/cars' element={<Cars />} />
        <Route path='/my-bookings' element={<MyBookings />} />

        {/* Owner waala poora route block yahaan se hata diya hai */}
        
      </Routes>
      
      {/* Footer ab har page par dikhega */}
      <Footer />
    </>
  );
};

export default App;

