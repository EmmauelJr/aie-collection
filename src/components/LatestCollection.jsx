import React, { useContext, useEffect, useState } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem';

const LatestCollection = () => {

  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
      setLatestProducts(products.slice(0,10));
  }, [])

  return (
    <div className='my-15'>
      <div className='text-center py-8 text-4xl md:text-5xl'>
        <Title text1={'LATEST'} text2={'COLLECTIONS'}/>
        <p className='text-sm md:text-base w-1/2 m-auto mt-4'>
          Discover our newest arrivals, featuring a perfect blend of 
          Senegalese tradition
          and Turkish elegance. Fresh styles, premium quality, 
          and standout pieces designed for every occasion.
        </p>
      </div>

      {/* Rendering Products */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 
      lg:grid-cols-5 gap-4 gap-y-6'>
        {
          latestProducts.map((item, idx) => (
            <ProductItem 
              key={idx} 
              id={item._id} 
              image={item.image} 
              name={item.name} 
              price={item.price}  
            />
          ))
        }
      </div>
    </div>
  )
}

export default LatestCollection