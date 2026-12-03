
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious
} from '@/components/ui/carousel'

import React from 'react'

function PropertyViewCarosel({ images }) {
    return (
        <section>
            <Carousel className='overflow-hidden rounded-lg'
            opts={{
                breakpoint:{
                    '(min-width:1024px)':{slidesToScroll:2}
                }
            }       //imp
                
            }
            >
                <CarouselContent className='-ml-0.5'>
                    {images.map((imag, index) => (
                        <CarouselItem
                            className='lg:basis-1/2 pl-0.5'
                            key={index}
                        >
                            <img
                                className='h-96 w-full object-cover'
                                src={imag}
                                alt={`Image Index: ${index}`}
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>

                <CarouselPrevious className='left-1 shadow-lg' />
                <CarouselNext className='right-1 shadow-lg' />
            </Carousel>
        </section>
    )
}

export default PropertyViewCarosel
