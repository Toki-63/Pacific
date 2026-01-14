import React from 'react'
import Flex from './Flex'
import Logo from "../assets/Logo.png"
import Button from './Button'

const Navbar = () => {
  return (
    <>
      <nav className='mt-12.5'>
        <div className='container'>
          <Flex>
            <div>
              <img src={Logo} alt="" />
            </div>
            <div>
              <ul className='flex items-center gap-10 text-para'>
                <li>Home</li>
                <li>Pages</li>
                <li>Services</li>
                <li>Portfolio</li>
                <li>Blog</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <Button>
                Call Now
              </Button>
            </div>
          </Flex>
        </div>
      </nav>
    </>
  )
}

export default Navbar
