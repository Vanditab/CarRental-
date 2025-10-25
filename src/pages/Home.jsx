// src/pages/Home.jsx

import React from 'react'
import FeaturedSection from '../components/FeaturedSection'
import Hero from '../components/Hero'
import Banner from '../components/Banner'
import Testimonial from '../components/Testimonial'
import Newsletter from '../components/Newsletter'

const Home = () => {
  return (
    <div>
      <Hero />
      <FeaturedSection />
      <Banner />
      <Testimonial />
      <Newsletter />
    
    </div>
  )
}

export default Home