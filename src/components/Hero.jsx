import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row border border-gray-500'>

      {/* Hero LEFT SIDE */}
      <div className='w-full sm:w-1/2 flex items-center justify-center 
      py-18 sm:py-8'>
        <div className='text-border'>
          <div className='flex items-center gap-2'>
            <p className='w-8 md:w-11 h-0.5 bg-border' />
            <p className='font-medium text-sm md:text-base'>
              OUR BESTSELLERS
            </p>
          </div>
          <h1 className='text-3xl sm:py-3 lg:text-5xl leading-relaxed'>
            Latest Arrivals
          </h1>
          <div className='flex items-center gap-2'>
            <p className='font-semibold text-sm md:text-base'>
              SHOP NOW
            </p>
            <p className='   '>

            </p>
          </div>
        </div>
      </div>
      
      <img 
        className='h-150 w-150 sm:w-1/2 object-cover transition duration-500' 
        src={assets.hero_img} 
        alt="" 
      />
    </div>
  )
}

export default Hero
