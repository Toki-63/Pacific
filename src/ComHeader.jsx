import React from 'react'

const ComHeader = ({header,heading,paragraph}) => {
  return (
    <div className='mx-auto text-center w-186.5'>
      <h5 className='border-b border-b-black border-dashed w-65.5 text-prime mx-auto pb-5'>{header}</h5>
      <h2 className='text-head text-[40px] pb-5 pt-7.5'>{heading}</h2>
      <p className='text-para w-150.5 mx-auto'>{paragraph}</p>
    </div>
  )
}

export default ComHeader
