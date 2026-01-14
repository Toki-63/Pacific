import React from 'react'
import ComHeader from '../ComHeader'
import ServiceCard from './ServiceCard'
import home from "../assets/home.png"
import life from "../assets/life.png"
import car from "../assets/car.png"

const OurServices = () => {
  return (
    <div className='mt-31.25'>
      <div className='container'>
        <ComHeader
        header="OUR SERVICES"
        heading="Insurance made simple for you"
        paragraph="We work with several leading insurance companies to secure insurance coverages tailored to meet your needs."
        />
        <div className='flex justify-between '>

        <div className='mt-38.75 hover:transform hover:-translate-y-30 transition-transform duration-300 '>

        <ServiceCard
        ImgSrc={home}
        heading="Home insurance"
        para="Home insurance is a type of insurance policy that provides cover for your home."
        />
        </div>
        <div className='mt-38.75 hover:transform hover:-translate-y-30 transition-transform duration-300'>

        <ServiceCard
        ImgSrc={life}
        heading="Life Insurance"
        para="Helping you bridge gaps in your health care coverage during times of transition"
        />
        </div>
        <div className='mt-38.75 hover:transform hover:-translate-y-30 transition-transform duration-300'>

        <ServiceCard
        ImgSrc={car}
        heading="Car Insurance"
        para="Car insurance is a type of insurance policy that provides cover for your car."
        />
        </div>
        </div>
      </div>
    </div>
  )
}

export default OurServices
