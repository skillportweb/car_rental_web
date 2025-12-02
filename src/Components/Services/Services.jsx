// Services.jsx
import React from 'react'
import carIcon from "../../../public/assets/icon/carIcon.png"
import ServicesCards from './../../Pages/ServicesPages/ServicesCards';

export default function Services() {
  return (
    <div
      className="py-10 px-6 md:px-20"
      style={{
        background: "linear-gradient(to right, #F9E5C4 0%, #FFF7E9 50%, #F9E5C4 100%)"
      }}

    >

      <div className="text-center mb-14">


        <div className="flex justify-center items-center gap-3 mb-3">
          <img
            src={carIcon}
            alt="icon"
            className="w-15 h-15 object-contain"
          />
          <h3 className="text-yellow-500 font-semibold text-lg tracking-wide uppercase">
            WHAT WE’RE OFFERING
          </h3>
        </div>


        <h2 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-900 leading-tight uppercase">
          SERVICES WE’RE PROVIDING <br /> TO CUSTOMERS
        </h2>


      </div>


      <ServicesCards />
    </div>
  )
}
