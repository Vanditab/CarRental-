import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { assets, menuLinks } from '../assets/assets' // assets import kiya

// --- SVG Icons ---
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
)
const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
)
const SearchSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
)
// --- End SVG Icons ---

const Navbar = ({ setShowLogin }) => {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    // ===== Main Navbar Container =====
    <div
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all ${
        location.pathname === '/' ? 'bg-light' : 'bg-white'
      }`}
    >
      {/* --- Left Side: Logo (FIXED) --- */}
      <Link to="/" className="flex items-center gap-2">
        {/* FIX: <img> tag ko waapas uncomment kar diya hai taaki logo dikhe */}
        <img src={assets.logo} alt="Car Rental Logo" className="h-8 w-auto" />
        <span className="font-bold text-xl text-gray-800">Car Rental</span>
      </Link>

      {/* --- Right Side (Desktop) --- */}
      {/* ... existing code ... */}
      <div className="hidden md:flex items-center gap-6"> {/* Main gap for desktop items */}
        {/* Links */}
        <div className="flex items-center gap-6"> {/* Gap between links */}
          {menuLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="hover:text-primary text-base" // text-base for consistency
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Search Bar */}
        <div className="flex items-center text-sm gap-2 border border-borderColor px-3 py-1.5 rounded-full"> {/* Added py-1.5 */}
          <input
            type="text"
            className="w-full bg-transparent outline-none placeholder-gray-500" // Removed py-1.5 from here
            placeholder="Search products"
          />
          <SearchSVG className="text-gray-500" /> {/* Adjusted size implicitely */}
        </div>

        {/* Login/Dashboard Buttons */}
        <div className="flex items-center gap-4"> {/* Gap between buttons */}
          <button
            onClick={() => navigate('/')} // Assuming Dashboard goes to home for now
            className="cursor-pointer hover:text-primary"
          >
            Dashboard
          </button>
          <button
            onClick={() => setShowLogin(true)}
            className="cursor-pointer px-6 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg text-sm" // Adjusted padding/text size
          >
            Login
          </button>
        </div>
      </div>

      {/* --- Mobile Menu Button --- */}
      {/* ... existing code ... */}
      <button className="h-6 w-6 cursor-pointer md:hidden" onClick={() => setOpen(!open)}>
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* --- Mobile Menu Panel --- */}
      {/* ... existing code ... */}
      <div
        className={`fixed top-0 right-0 h-screen w-34 max-w-xs bg-white shadow-lg p-6
                    flex flex-col gap-6 // Increased gap for mobile
                    transition-transform duration-300 z-50 ${
                      open ? 'translate-x-0' : 'translate-x-full'
                    } md:hidden`} // Hide completely on md and above
      >
        {/* Mobile close button */}
        <button
          onClick={() => setOpen(false)}
          className="self-start mb-4"
        >
          <CloseIcon />
        </button>

        {/* Mobile Links */}
        {menuLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="hover:text-primary text-lg" // Larger text for mobile
            onClick={() => setOpen(false)}
          >
            {link.name}
          </Link>
        ))}

        {/* Mobile Search Bar (Optional, can add later) */}
        {/* <div className="..."> ... </div> */}

        {/* Mobile Login/Dashboard Buttons */}
        <div className="flex flex-col items-start gap-4 mt-auto"> {/* Pushed to bottom */}
          <button
            onClick={() => { navigate('/'); setOpen(false); }}
            className="cursor-pointer text-lg" // Larger text
          >
            Dashboard
          </button>
          <button
            onClick={() => { setShowLogin(true); setOpen(false); }}
            className="cursor-pointer px-6 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg w-full text-center" // Full width button
          >
            Login
          </button>
        </div>
      </div>
    </div> // End Main Navbar Container
  )
}

export default Navbar

