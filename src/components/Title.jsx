import React from 'react'

const Title = ({text1, text2}) => {
  return (
    <div className='inline-flex gap-2 items-center mb-3'>
      <h2 className='text-gray-500 leading-tight font-bold'>
        {text1}
        {" "}
        <span className='text-mauve-800 font-normal font-display'>
          {text2}
        </span>
      </h2>
    </div>
  )
}

export default Title