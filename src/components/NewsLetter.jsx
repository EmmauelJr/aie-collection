import React from 'react'

const NewsLetter = () => {

    const handleSubmit = (event) => {
        event.preventDefault();
    }

    return (
        <div className='text-center mt-15'>

            {/* DESCRIPTION */}
            <p className='text-2xl font-medium text-gray-800'>
            Subscribe Now & Get 20% Off
            </p>
            <p className='text-gray-400 mt-3'>
                Stay updated with the latest news, exclusive offers, product updates, 
                and helpful tips delivered straight to your inbox.
            </p>

            {/* FORM */}
            <form
                onSubmit={handleSubmit}
                className='w-full sm:w-1/2 items-center flex mx-auto gap-3 my-6 border pl-3 rounded-full '>
                <input 
                    type="email"
                    placeholder='Enter your email'
                    required 
                    className='w-full sm:flex-1 outline-none '
                />
                <button
                    type='submit'
                    className='bg-black text-white text-xs px-10 py-4 rounded-e-full'
                >
                    SUBSCRIBE
                </button>
            </form>
        </div>
    )
}

export default NewsLetter
