import React from 'react'
import Logo1 from "../assets/Logo.png"
import google from "../assets/google.png"
import twitter from "../assets/twitter.png"
import insta from "../assets/insta.png"
import link from "../assets/link.png"

const Footer = () => {
  return (
    <div>
      <div className='py-[130px] px-[135px]'>
        <div className='container'>
            <div className='flex justify-between'>
               <div>
                <img src={Logo1} alt="" />
                <p className='w-[263px] mt-4 mb-8'>Build a modern and creative website with crealand</p>
                <div className='flex gap-2.5'>
                    <img src={google} alt="" />
                    <img src={twitter} alt="" />
                    <img src={insta} alt="" />
                    <img src={link} alt="" />
                </div>
               </div>   
                <div>
                    <h3 className='mb-7.5'>Product</h3>
                    <p>Landingpage</p>
                    <p className='mt-6 mb-6'>Features</p>
                    <p>Documentation</p>
                    <p className='mt-6 mb-6'>Referral Program</p>
                    <p>Pricing</p>
                </div> 
                <div>
                    <h3 className='mb-7.5'>Services</h3>
                    <p>Documentation</p>
                    <p className='mt-6 mb-6'>Design</p>
                    <p>Themes</p>
                    <p className='mt-6 mb-6'>Illustrations</p>
                    <p>UI Kit</p>
                </div> 
                <div>
                    <h3 className='mb-7.5'>Company</h3>
                    <p>About</p>
                    <p className='mt-6 mb-6'>Terms</p>
                    <p>Privacy Policy</p>
                    <p className='mt-6'>Careers</p>
                </div> 
                <div>
                    <h3 className='mb-7.5'>More</h3>
                    <p>Documentation</p>
                    <p className='mt-6 mb-6'>License</p>
                    <p>Changelog</p>
                </div> 

            </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
