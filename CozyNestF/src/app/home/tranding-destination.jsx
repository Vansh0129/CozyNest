import React from 'react'
import { TRENDING_DESTINATIONS } from '@/config/app.config.js'

function trandingDestination() {
  return (
    <div className='container my-16'>
      <div className='mb-3 space-y-1'>
        <h2 className='text-2xl font-bold'>
          Treanding Desination
        </h2>
        <p className='text-base text-muted-foreground'>
          Most popular choices for travellers from  India
        </p>
      </div>
      <div className='grid grid-cols-6 gap-4'>
        {TRENDING_DESTINATIONS.map((destination, index) => (
          <div key={index} className={`h-270px rounded-lg overflow-hidden relative ${destination.className}`}>

            <img className='object-cover rounded-lg size-full ' src={`/assets/` + destination.image} alt="null" />

            <div className='absolute from-70% to 100% inset-0 size-full bg-linear-to-t from-transparent to-blue-800/60'>
              <div className='p-3'>
                <h3>
                  {destination.title}
                </h3>
              </div>
            </div>

          </div>
        ))}

      </div>


    </div>
  )
}

export default trandingDestination