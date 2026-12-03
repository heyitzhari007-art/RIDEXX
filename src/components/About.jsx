import React from 'react'
import bike from '../assets/about-bike.png'

function About() {
  return (
    <div className=" relative overflow-hidden  min-h-[550px] sm:min-h-[650px] flex flex-col items-center "  >
        <section id="About" data-aos="fade-up" data-aos-delay="300" className="flex flex-col md:flex-row items-center justify-between text-center md:text-left w-full gap-8 px-4 sm:px-8 md:px-16 lg:px-24 py-16 mt-24 z-10">
            <div className="flex-1 mt-10 md:mt-0">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-4">About Us</h2>
              <p className="text-lg text-black-300">Learn more about our company and what we stand for.</p>
              </div>
              <div className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0">
                <img src={bike} alt="About Image" className="w-full max-w-sm md:max-w-md" />

              </div>
        </section>

    </div>
  )
}

export default About