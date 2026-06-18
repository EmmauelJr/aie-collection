import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetter from '../components/NewsLetter'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t 
      border-gray-300'>
        <Title text1={'ABOUT'} text2={'US'}  />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img 
          className='w-full md:max-w-112.5'
          src={assets.about_img} 
          alt="" 
        />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>
            At AIE Collection is a modern fashion brand dedicated to delivering stylish, affordable, 
            and high-quality clothing for everyday confidence. We focus on creating unique designs 
            that blend comfort with trend, helping you express your personality through what you 
            wear.
          </p>
          <p>
            From casual wear to standout pieces, AIE Collection is built for individuals who value 
            simplicity, elegance, and originality. Our goal is to make fashion accessibility while 
            maintaining premium quality and a strong sense of style. At AIE Collection, we don't 
            just sell clothes - we help you define your identity. 
          </p>
          <b className='text-gray-800'>
            Our Mission
          </b>
          <p>
            At AIE Collection, our mission is to provide stylish, affordable, and high-quality 
            fashion that helps people express their individuality with confidence. We aim to 
            combine comfort, creativity, and modern trends to deliver clothing that fits every 
            lifestyle.
          </p>
          <p>
            We are committed to building a brand that inspires self-expression, promotes originality,
            and makes great fashion accessible to everyone.
          </p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border border-gray-200 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>
            Quality Assurance:
          </b>
          <p className='text-gray-600'>
            We meticulously select and vet each product to ensure it meets our stringent quality standards.
          </p>
        </div>

        <div className='border border-gray-200 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>
            Convenience:
          </b>
          <p className='text-gray-600'>
            With our user-friendly interface and hassle-free ordering process, shopping has never been easier.
          </p>
        </div>

        <div className='border border-gray-200 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>
            Exceptional Customer Service:
          </b>
          <p className='text-gray-600'>
            Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.
          </p>
        </div>
      </div>

      <NewsLetter />
      
    </div>
  )
}

export default About