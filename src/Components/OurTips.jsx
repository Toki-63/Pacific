import React from 'react'
import ComHeader from '../ComHeader'
import three from "../assets/three.png"
import three1 from "../assets/three1.png"
import three2 from "../assets/three2.png"

const OurTips = () => {
  return (
    <div className='mt-12'>
      <div className="container">
        <ComHeader
        header="OUR TIPS FOR YOU"
        heading="Reinventing Your Protection"
        paragraph="We share common trends, strategies ideas, opinion, short & log stories from the team behind company"
        />
        <div className='flex justify-between mt-12 mb-32.5'>
            <img src={three} alt="" />
            <div>
                <img src={three1} alt="" />
                <div className="text-center w-77 mx-auto mt-5">
                    <h3 className='text-[25px] font-semibold leading-10'>How to prevent and protect your family from Carbon monoxide</h3>
                    <p className='leading-6.5 mt-2.5'>We share common trends, strategies ideas, opinion, short & log stories from the team behind company.</p>
                </div>
            </div>
            <img src={three2} alt="" />
        </div>
      </div>
    </div>
  )
}

export default OurTips
