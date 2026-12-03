import React from 'react'
import FeatureCards from './FeatureCards.jsx'

function Feature() {
    
  return (
    <div className="relative w-full min-h-[550px] sm:min-h-[650px]">
        <section id="Feature" data-aos="fade-up" data-aos-delay="300" className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr items-stretch gap-4 px-4 sm:px-8 md:px-16 lg:px-24 py-16 mt-24 z-10 ">
            {FeatureCards.map((feature) => (
                <div key={feature.id} className="h-full w-full min-w-0 bg-white p-6 rounded-lg shadow-md hover:scale-105 transition-transform duration-300">
                    <h2 className="mb-4 break-words text-xl sm:text-2xl font-bold text-black">{feature.title}</h2>
                    <ul className="list-disc list-inside text-left">
                        {feature.points.map((point, index) => (
                            <li key={index} className="mb-2 break-words text-gray-600">{point}</li>
                        ))}
                    </ul>
                </div>
            ))}

        </section>
        

    </div>
  )
}

export default Feature