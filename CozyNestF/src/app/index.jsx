import React from 'react'
import Home from './home/index.jsx'
import HotelDetail from './hotelDetail/index.jsx'
import { Hotel } from 'lucide-react'
import HeaderLayout from '@/components/layouts/header.layout'
import FooterLayout from '@/components/layouts/footer.layout'

function index() {
  return (
    <div>
      <HeaderLayout/>
        <HotelDetail/>
      <FooterLayout />
        
        {/* <Home/> */}
    </div>
  )
}

export default index