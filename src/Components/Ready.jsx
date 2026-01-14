import React from 'react'
import Button from './Button'

const Ready = () => {
  return (
    <div>
      <div className='py-[130px] px-[274px] bg-head'>
        <div className="container">
            <h2 className='text-[40px] font-bold leading-15 text-center w-[893px] mx-auto text-white'>Ready To Get Insured? Submit Your Request And Hear Back As Soon As Tomorrow.</h2>
            <div className='flex items-center justify-center gap-2 mt-5 '>
              <input className='bg-white w-[320px] h-[56px]' type="email" placeholder='    Your Email' />
              <div>
              <Button>Get started</Button>
              </div>
            </div>
            <p className='mt-7.5 text-center text-white w-[555px] mx-auto leading-7'>Get a response tomorrow if you submit by 9pm today. If we received after 9pm will get a reponse the following day.</p>
        </div> 
      </div>
    </div>
  )
}

export default Ready
