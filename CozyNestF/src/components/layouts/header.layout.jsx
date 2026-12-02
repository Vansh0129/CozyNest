import React from 'react'
import  { Button } from "@/components/ui/button" //higher order component
import {SERVICE_LIST } from '@/config/app.config.js'
import Icon from '../ui/icon.jsx'

function header() {
    return (
        <header className='bg-brand py-2'>
            <div className='container flex justify-between items-center'>

                <div id="logo-wrapper">
                    <a href="#" aria-label="">
                    <img width={144} height={24} src="/assets/booking.com.svg" alt="logo of booking.com" />
                    </a>
                </div>

                <div id="auth" className='flex gap-2 justify-center items-center'>
                    <Button className='bg-white cursor-pointer border-primary text-primary rounded-sm hover:bg-white/95'> Register </Button>
                    <Button className='bg-white cursor-pointer border-primary text-primary rounded-sm hover:bg-white/95' > Login </Button>
                </div>
                

                
            </div>
            <div className="container flex gap-1 overflow-x-auto scroll-auto">
    {SERVICE_LIST.map(item => (
        <Button 
            key={item.title}
            className={`bg-transparent shadow-none font-normal rounded-full hover:bg-white/10 cursor-pointer flex items-center justify-between gap-2 px-6 h-11 ${
                item.active ? 'border border-white bg-white/10' : 'border-0'
            }`}
        >
            <Icon icon={item.icon} />
            {item.title}
        </Button>
    ))}
</div>
        </header>
    )
}

export default header //https://g522m4ms-5173.inc1.devtunnels.ms/