import HeaderLayout from '@/components/layouts/header.layout'
import FooterLayout from '@/components/layouts/footer.layout'
import React from 'react'
import HeroSection from './hero-section'
import TrandingDestination from './tranding-destination'

function Home() {
  return (
    <div>
        <HeaderLayout/>
        <HeroSection/>
        <TrandingDestination/>
        <hr />
        <FooterLayout/>
    </div>
  )
}

export default Home