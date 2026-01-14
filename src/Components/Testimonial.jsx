import React from 'react'
import ComHeader from '../ComHeader'
import stars from "../assets/stars.png"
import Avatar1 from "../assets/Avatar1.png"
import right1 from "../assets/right1.png"

const Testimonial = () => {
  return (
    <div>
      <div className="container">
        <ComHeader
        header="TESTIMONIAL"
        heading="What Our Customer Have To Says"
        paragraph="We share common trends, strategies ideas, opinion, short & log stories from the team behind company"
        />
        <div className='flex justify-between mb-[130px]'>
        <div className='mt-12'>
            <div className='w-[369px] shadow rounded-[10px]'>
                <div className='px-14 py-13'>
                    <img src={stars} alt="" />
                    <p className='leading-8 mt-5 mb-7.5'>I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality.</p>
                    <div className='flex items-center gap-4'>
                        <img src={Avatar1} alt="" />
                        <div>
                            <h5>Viola Manisa</h5>
                            <div className='flex items-center gap-2'>
                                <img src={right1} alt="" />
                                <p className='text-sm'>Verified customer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className='mt-12'>
            <div className='w-[369px] shadow rounded-[10px]'>
                <div className='px-14 py-13'>
                    <img src={stars} alt="" />
                    <p className='leading-8 mt-5 mb-7.5'>I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality.</p>
                    <div className='flex items-center gap-4'>
                        <img src={Avatar1} alt="" />
                        <div>
                            <h5>Viola Manisa</h5>
                            <div className='flex items-center gap-2'>
                                <img src={right1} alt="" />
                                <p className='text-sm'>Verified customer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className='mt-12'>
            <div className='w-[369px] shadow rounded-[10px]'>
                <div className='px-14 py-13'>
                    <img src={stars} alt="" />
                    <p className='leading-8 mt-5 mb-7.5'>I received great customer service from the specialists who helped me. I would recommend to anyone who wants quality.</p>
                    <div className='flex items-center gap-4'>
                        <img src={Avatar1} alt="" />
                        <div>
                            <h5>Viola Manisa</h5>
                            <div className='flex items-center gap-2'>
                                <img src={right1} alt="" />
                                <p className='text-sm'>Verified customer</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Testimonial
