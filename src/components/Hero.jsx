import bike from '../assets/Glossy Black Naked Sport Motorcycle Cutout.png'
import Navbare from './Navbare.jsx'

function Hero() {
  return (
    <div  className=" relative overflow-hidden  min-h-[550px] sm:min-h-[650px] flex flex-col items-center "  >
        <div  className="md:h-[720px] h-[990px] md:w-[1600px] w-[900px] bg-gradient-to-r from-blue-500 to-black absolute bg-blue-500 rounded-full transform rotate-6 -top-40 ">
          </div>
        <Navbare data-aos="fade-up"/>
        <section id="Home" data-aos="fade-up" data-aos-delay="300" className="flex flex-col md:flex-row items-center justify-between text-center md:text-left w-full gap-8 px-4 sm:px-8 md:px-16 lg:px-24 pb-4 md:pd-32 mb:pb-24 mt-24 z-10">
          <div className="flex-1 mt-10 md:mt-0">
          <h1 className=" text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"> Xstream-125 </h1>
           <p className=" text-lg text-gray-300">Experience the thrill of riding with our latest model.</p> 
           </div>
           <div className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0">
            <img src={bike} alt="Hero Image" className="w-full max-w-xs md:max-w-sm" />
           </div>

        </section>
    </div>
  )
}

export default Hero