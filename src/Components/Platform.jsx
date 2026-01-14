import React from 'react'
import smile from "../assets/smile.png"
import quote from "../assets/quote.png"
import right from "../assets/right.png"

const Platform = () => {
  return (
    <div className='mt-32.5 mb-32.5 relative'>
      <div className='container w-292.5 h-146.75 ' style={{ backgroundImage: `url(${smile})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat'}}>
        <div className='w-111.75 shadow bg-white rounded-2xl absolute top-11.25 left-102.5'>
         <div className='w-89 px-9 py-12 '>
          <img src={quote} alt="" />
          <p className='text-[25px] font-semibold leading-10 mt-5 mb-7.5'>This platform is one of the best companies I have dealt with in Indonesia. They’re always happy to help, and i wouldn’t hesitate to recommend them.</p>
          <h6 className='text-5'>Daniel Anderson</h6>
           <div className='flex mt-2.5 items-center gap-2'>
            <img src={right} alt="" />
            <p>Verified customer</p>
           </div>
         </div>
        </div>
      </div>
    </div>
  )
}

export default Platform
