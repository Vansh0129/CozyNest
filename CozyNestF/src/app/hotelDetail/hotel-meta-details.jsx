import Icon from '@/components/ui/icon'
import React from 'react'

function HotelMeta({Hotel,hotelInfo}) {
    const hotelDetail=Hotel.hotel;
    const info={...hotelInfo};
    
  return (
    
    <>
    <section className='space-y-4'>
        <div className='flex space-y-4'>
            <div className='flex-1 space-y-1'>
                <h1 className='text-2xl font-bold'>{hotelDetail.name}</h1>
                <p className='text-muted-foreground'>{hotelDetail.contactInfo.address}, {hotelDetail.city}</p>
            </div>
            <div className=''>
                <div className='flex gap-2 items-center justify-center bg-brand px-2 py-1 rounded-t-sm text-white'>
                    <span className='text-base font-bold '>4.8</span>
                    < Icon icon='star' size='14' className=' flex fill-white  '/>
                </div>
                <div className='bg-secondary rounded-b-sm px-2 py-1 flex item-center justify-center'>
                    <span className='text-xs'>663 Rating</span>
                </div>
            </div>


        </div>
        <div className='flex items-center gap-1.5 px-1.5 py-1 rounded bg-gray-100 w-fit font-semibold'>
            <Icon size ='14 ' className ='text-xs'icon='gem'/>
            <span>Company
                -Serviced</span>
        </div>
        <div className='flex items-center gap-2 px-2'>
            <Icon icon='curve' className='-mt-4 stroke-gray-400'/>
            <p className='capitalize'>5.0 check-in rating &gt; Delightful experience</p>
        </div>
        <div className='text-orange-500  bg-orange-50 rounded-sm border flex gap-1 p-2'>
             <Icon icon='heart' className ='fill-orange-100'size='16'/>
               <p className='text-sm font-medium capitalize '>
                Located less than 5km from medanta hosptial !
               </p>

        </div>
    </section>
    <section className='space-y-4 my-8'>
        <h2 className='text-xl font-bold'>
            Amenities
        </h2>
        <ul className='flex flex-wrap gap-2'>
            {hotelDetail.amenities.map((amin,index) =>(
                <li key={index} className='flex gap-2 items-center min-w-{180px}'>
                    <Icon icon='check' size='18' className='text-shadow-green-500' />
                    <span className='text-sm font-medium text-muted-foreground'>{amin}</span>
                </li>
            ))}
        </ul>
    </section>
    <section className='space-y-4 my-8'>
        <h2 className='text-xl font-bold '>About this Property</h2>
        <p className='text-sm leading-relaxed tracking-wide text-muted-foreground'>{info.description}</p>
    </section>
    </>
  )
}

export default HotelMeta