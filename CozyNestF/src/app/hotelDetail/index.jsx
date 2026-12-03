import React from 'react'
import PropertyViewCarosel from './property-view-carosel'
import HotelMeta from './hotel-meta-details'
import HotelRoom from './hotel-room-picker'
import HotelPolicy from './hotel-policy'
import HotelCheckoutCard from './hotel-checkout-card'
import { HOTEL_DATA, HOTEL_INFO } from './hotel-details-dummy-data'

function index() {
   
    const hotelDetail=HOTEL_DATA;
    const hotelInfo=HOTEL_INFO;
  return (
    <div className='container mt-6 mb-12'>
        <PropertyViewCarosel images={hotelDetail.hotel.photos}/>
        <div className='flex gap-6 mt-6'>
            <div className='flex-1 space-y-8'>
                <HotelMeta Hotel={hotelDetail} hotelInfo={hotelInfo} />
                <HotelRoom rooms={hotelDetail.rooms}/>

                <HotelPolicy hotelPolicy={hotelInfo.hotelPolicy}/>
            </div>
             <aside className='w-{340px} shrink-0 p-4 border border-border shadow-md rounded-xl sticky top-6 h-min'>

                <HotelCheckoutCard rooms={hotelDetail.rooms} cancellationPolicy={hotelInfo.cancellationPolicy}/>

            </aside>
           

        </div>

    </div>
  )
}

export default index