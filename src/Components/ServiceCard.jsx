import React from 'react'

const ServiceCard = ({ImgSrc,heading,para}) => {
  return (
    <div className='w-92.5 shadow'>
      <div className='w-91 px-11.25 py-10 mx-auto text-center'>
        <img src={ImgSrc} alt="" className='block mx-auto'/>
        <h2 className='mt-7.5 mb-5'>{heading}</h2>
        <p className='mb-2'>{para}</p>
        <a href="#">Learn more</a>
      </div>
    </div>
  )
}

export default ServiceCard
