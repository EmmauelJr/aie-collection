import React, { useContext, useState } from 'react'
import { navLinks } from '../assets/assets'
import { ChevronLeft, ChevronRight, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {

  const [visible, setVisible] = useState(false);

  const {setShowSearch, getCartCount} = useContext(ShopContext);

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
      <a href="/" className='text-xl font-medium italic tracking-tight 
        text-black'>
        AIE COLLECTION<span className='text-gray-400'>.</span>
      </a>

      {/* Desktop View */}
      <div className='hidden md:flex items-center gap-1'>
        <div className='px-2 py-1 flex items-center gap-1 sm:gap-3'>
          {navLinks.map((link, idx) => (
            <a 
              key={idx} 
              href={link.path} 
              className='px-4 py-2 text-sm group text-black'>
              {link.name}
              <div className='h-0.5 w-0 group-hover:w-full 
              transition-all duration-300 font-bold 
              bg-black' />
            </a>
          ))}
        </div>
      </div>

      {/* Icons */}
      <div onClick={() => setShowSearch(true)}
        className='flex items-center space-x-5'>
        <Search className='w-5 h-5 cursor-pointer 
          text-black' />

        <div className='group relative'>
          <Link to='/login'>
            <User className='w-5 h-5 cursor-pointer 
            text-black' />
          </Link>

          {/* DropDown */}
          <div className='absolute hidden group-hover:block right-0 pt-4'>
            <div className='flex flex-col gap-2 w-36 py-3 px-5 
            bg-slate-100 text-gray-500 rounded-2xl border'>
              <p className='cursor-pointer hover:text-black'>My Profile</p>
              <p className='cursor-pointer hover:text-black'>Orders</p>
              <p className='cursor-pointer hover:text-black'>Logout</p>
            </div>
          </div>
        </div>

        <Link to='/cart' className='relative'>
          <ShoppingBag className='w-5 h-5 cursor-pointer 
            text-black' />
          <p className='absolute -right-1.5 -bottom-1.5 w-4 text-center 
          leading-4 text-white bg-black aspect-square rounded-full 
          text-[8px]'>
            {getCartCount()}
          </p>
        </Link>

        <button onClick={() => setVisible(!visible)}
          className='md:hidden p-2 cursor-pointer'
        >
          <Menu
          className='w-5 h-5 cursor-pointer text-black' />
        </button>
      </div>

      {/* Mobile View */}
      <div className={`absolute top-0 right-0 bottom-0 overflow-hidden 
      bg-white transition-all
      ${visible ? 'w-full' : 'w-0'}`}>
        <div className='flex flex-col text-gray-600'>
          <div onClick={() => setVisible(false)}
            className='flex items-center gap-3 p-5 cursor-pointer'>
            <ChevronLeft className='h-6 w-6' />
            <p>BACK</p>
          </div>

          {navLinks.map((link, i) => (
            <a key={i} 
              href={link.path}
              className='py-2 pl-6 border'
              onClick={() => setVisible(false)}>
                {link.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Navbar
