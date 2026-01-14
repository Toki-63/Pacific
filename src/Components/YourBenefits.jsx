import React from 'react'
import ComHeader from '../ComHeader'
import ServiceCard from './ServiceCard'
import unbiased from "../assets/unbiased.png"
import hand from "../assets/hand.png"
import protect from "../assets/protect.png"
import available from "../assets/available.png"
import thumbsUp from "../assets/thumbsUp.png"



const YourBenefits = () => {
  return (
    <div>
      <div className="container">
        <ComHeader
        header="YOUR BENEFITS"
        heading="We’re Your Right Insurance Advocate"
        paragraph="We work with several leading insurance companies to secure insurance coverages tailored to meet your needs."
        />
        <div className='flex justify-between '>

        <div className='mt-38.75 '>

        <ServiceCard
        ImgSrc={unbiased}
        heading="We’re unbiased"
        para="Our online tools help you decide what product is best for you. We’re here to insurance plan you choose."
        />
        </div>
        <div className='mt-38.75 '>

        <ServiceCard
        ImgSrc={hand}
        heading="We have the best prices"
        para="Our insurance plans offers are the same everywhere. We just make them easier for you to find."
        />
        </div>
        <div className='mt-38.75'>

        <ServiceCard
        ImgSrc={protect}
        heading="We’re your insurance advocate"
        para="We will deal with the insurance companies for you, even after you’ve bought your plan."
        />
        </div>
        </div>
          <div className='flex mt-7.5 justify-center gap-7.5'>
         <div className=''>

        <ServiceCard
        ImgSrc={available}
        heading="We’re availabe 24/7"
        para="We have your back 24/7 between our online chat function, email and telephone support."
        />
        </div>
        <div className=''>

        <ServiceCard
        ImgSrc={thumbsUp}
        heading="We make insurance simple"
        para="We’re commited to making applying for insurance as simple as can be for our customers."
        />
        </div>
          </div>
      </div>
    </div>
  )
}

export default YourBenefits
