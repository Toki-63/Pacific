import React from 'react'
import Flex from './Flex'
import Button from './Button'
import banner from "../assets/banner.png"

const Banner = () => {
  return (
    <div className='relative'>
      <div className='container'>
        <Flex className="items-center">
            <div className='mt-32.5'>
                <h1 className='w-170 text-7xl font-bold leading-22.5 text-head'>We Are Ready To Make Your New Life Happier.</h1>
                <p className='pt-7.5 pb-10 text-para w-156.75 text-xl'>We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.</p>
                <Button>Get a consultation</Button>
            </div>
            <div><img src={banner} alt="banner" className='absolute top-11 right-0' /></div>
        </Flex>
      </div>
    </div>
  )
}

export default Banner
