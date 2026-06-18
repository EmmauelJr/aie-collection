import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {

    const {products} = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const bestProduct = products.filter((item)=>(item.bestseller));
        setBestSeller(bestProduct.slice(0,5))
    },[])

  return (
    <div className='my-15'>
      <div className='text-center py-8 text-4xl md:text-5xl'>
        <Title text1={'BEST'} text2={'SELLERS'} />
        <p className='text-sm md:text-base w-1/2 m-auto mt-4'>
          From elegant Senegalese designs to premium Turkish wear, these are 
          the looks our customers love most.
        </p>
      </div>

      {/* PR0DUCTS  */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 
      lg:grid-cols-5 gap-4 gap-y-6'>
        {
          bestSeller.map((item, index) => (
            <ProductItem 
              key={index} 
              id={item._id} 
              name={item.name} 
              image={item.image} 
              price={item.price} 
            />
          ))
        }
      </div>
    </div>
  )
}

export default BestSeller