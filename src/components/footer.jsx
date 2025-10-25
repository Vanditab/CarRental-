import React from 'react'
// import { assets } from '../assets/assets' // Iski zaroorat nahi hai
import { Link } from 'react-router-dom' // Links ke liye

// --- Social Media SVG Icons (Placeholders) ---
const FacebookIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
  </svg>
)
const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.148 3.227-1.669 4.771-4.919 4.919-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.646-.07-4.85s.012-3.584.07-4.85c.148-3.227 1.669 4.771 4.919 4.919 1.266-.058 1.646.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.059 1.689.073 4.948.073s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.44-.645 1.44-1.44-.645-1.44-1.44-1.44z" />
  </svg>
)
const TwitterIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
  </svg>
)
const GmailIcon = () => ( // Placeholder for Gmail
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z" />
  </svg>
)
// --- End Icons ---


const Footer = () => {
  return (
    // Main wrapper
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-20 text-sm text-gray-500 border-t border-borderColor'>
      
      {/* Top Section: Logo, Links, etc. */}
      <div className='flex flex-wrap justify-between items-start gap-8 py-10'>
        
        {/* 1. Logo & Socials Section */}
        <div className='max-w-xs'>
          
          {/* ===== LOGO FIX: <img> tag ki jagah Text use kiya ===== */}
          <Link to="/" className="flex items-center gap-2 mb-4">
            <span className="font-bold text-2xl text-gray-800">Car Rental</span>
          </Link>
          {/* ======================================================= */}

          <p className='max-w-80 mt-3'>
            Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.
          </p>
          {/* Social Icons */}
          <div className='flex items-center gap-3 mt-4'>
            <a href="#" className='text-gray-600 hover:text-primary'><FacebookIcon /></a>
            <a href="#" className='text-gray-600 hover:text-primary'><InstagramIcon /></a>
            <a href="#" className='text-gray-600 hover:text-primary'><TwitterIcon /></a>
            <a href="#" className='text-gray-600 hover:text-primary'><GmailIcon /></a>
          </div>
        </div>

        {/* 2. Quick Links Section */}
        <div>
          <h2 className='text-base font-medium text-gray-800 uppercase'>Quick Links</h2>
          <ul className='mt-3 flex flex-col gap-1.5'>
            <li><Link to="/" className='hover:text-primary'>Home</Link></li>
            <li><Link to="/cars" className='hover:text-primary'>Browse Cars</Link></li>
            <li><a href="#" className='hover:text-primary'>List Your Car</a></li>
            <li><a href="#" className='hover:text-primary'>About Us</a></li>
          </ul>
        </div>

        {/* 3. Support Section */}
        <div>
          <h2 className='text-base font-medium text-gray-800 uppercase'>Support</h2>
          <ul className='mt-3 flex flex-col gap-1.5'>
            <li><a href="#" className='hover:text-primary'>Help Center</a></li>
            <li><a href="#" className='hover:text-primary'>Safety Information</a></li>
            <li><a href="#" className="hover:text-primary">Cancellation Options</a></li>
            <li><a href="#" className="hover:text-primary">Contact Us</a></li> 
          </ul>
        </div>

        {/* 4. Contact Section */}
        <div>
          <h2 className='text-base font-medium text-gray-800 uppercase'>Contact</h2>
          <ul className='mt-3 flex flex-col gap-1.5'>
            <li>1234 Luxury Drive</li>
            <li>San Francisco, CA 94107</li>
            <li>+1 (123) 456-7890</li>
            <li>info@example.com</li>
          </ul>
        </div>

      </div>

      {/* Bottom Section: Copyright */}
      <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5 border-t border-borderColor'>
        <p>&copy; {new Date().getFullYear()} Brand. All rights reserved.</p>
        <ul className='flex items-center gap-4'>
          <li><a href="#" className='hover:text-primary'>Privacy</a></li>
          <li><span className="text-gray-300">|</span></li>
          <li><a href="#" className='hover:text-primary'>Terms</a></li>
          <li><span className="text-gray-300">|</span></li>
          <li><a href="#" className='hover:text-primary'>Cookies</a></li>
        </ul>
      </div>

    </div>
  )
}

export default Footer

