import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'

const ProductItem = ({id, image, name, price}) => {

  const {currency} = useContext(ShopContext)

  return (
    <Link className='text-gray-700' to={`/product/${id}`}>
      <div className='overflow-hidden group'>
        <img 
          src={image[0]} alt="" 
          className='group-hover:scale-110 transition-transform duration-700' />
      </div>
      <p className='pt-3 pb-1 text-sm'>{name}</p>
      <p className='text-sm font-medium'>{currency}{price}</p>
    </Link>
  )
}

export default ProductItem