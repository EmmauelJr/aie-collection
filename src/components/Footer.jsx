import React from 'react'

const Footer = () => {
    return (
        <div className=''>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            
                {/* LOGO */}
                <div className=''>
                    <a href="/" className='text-xl font-medium italic tracking-tight 
                    text-black mb-5 w-32'>
                    AIE COLLECTION<span className='text-gray-300'>.</span>
                    </a>
                    <p className='w-full text-gray-600 mt-5 md:w-2/3'>
                        Discover timeless style and modern fashion with AIE Collection. 
                        We bring bold designs, quality craftsmanship, and trend-driven pieces that help
                        you express your individuality with confidence.
                    </p>
                </div>

                {/* LINKS */}
                <div className=''>
                    <p className='text-xl font-medium mb-5'>
                        COMPANY
                    </p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Privacy</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                <div className=''>
                    <p className='text-xl font-medium mb-5'>
                        GET IN TOUCH
                    </p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>+2348053225923</li>
                        <li>aiecollection@gmail.com</li>
                    </ul>
                </div>
            </div>
            
            <div>
                <hr className='text-gray-300' />
                <p className='py-5 text-sm text-center'>
                    Copyright © {new Date().getFullYear()} AIE Collection. All rights reserved.
                </p>
            </div>
        </div>
    )
}

export default Footer
