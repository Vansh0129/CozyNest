import React from 'react'
import { FOOTER_SECTION, SOCIAL_LINKS } from '@/config/app.config.js'
import { Section } from 'lucide-react'
import Icon from '../ui/icon'
import dayjs from 'dayjs'

function Footer() {
  return (
    <div className='bg-secondary'>
      <footer className='container '>
        <div className='grid grid-cols-[repeat(auto-fill,_minmax(190px,1fr))] py-4 gap-6'>
          {FOOTER_SECTION.map((sec, index) => (
            <div key={index} className='' flex flex-col gap-3>
              <h3 className='text-sm font-bold'>{sec.title} </h3>
              <ul className='flex flex-col gap-1'>
                {sec.links.map((link, i) => (

                  <li key={i}>
                    <a href={link.href} className='text-sm hover:underline'>{link.text}</a>

                  </li>

                ))}
              </ul>
            </div>
          ))}

        </div>



      </footer>
      <div className='bg-brand '>
        <div className='flex flex-col flex-wrap items-center justify-center gap-4 mx-auto p-4 sm:flex-row sm:justify-between  max-w-7xl'>
          <div className='flex items-center justify-center gap-4'>
            {SOCIAL_LINKS.map((social, index) => (
              <a href={social.href} key={index} className='text-slate-100 hover:text-slate-300 transition-colors'>
                <Icon icon={social.icon} size="18"/>

              </a>
            ))}

          </div>
          
        </div>
        <div>
            <p className='text-sm text-white text-center'>
              Copyright &copy; {dayjs().year()} Booking.com
            </p>
          </div>

      </div>


    </div>
  )
}

export default Footer