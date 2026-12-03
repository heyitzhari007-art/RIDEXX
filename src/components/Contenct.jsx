import React from 'react'

function Contact() {
  return (
    <footer className="w-full  relative overflow-hidden  min-h-[550px] sm:min-h-[650px] flex flex-col items-center "  >
        <div className="absolute left-1/2 top-40 z-0 h-[990px] w-[900px] -translate-x-1/2 rotate-6 bg-gradient-to-r from-blue-500 to-black md:h-[720px] md:w-[1600px]">

        </div>
        <div id="Contact" data-aos="fade-down" data-aos-delay="300" className=" relative flex flex-col items-center justify-center text-center w-full gap-8 px-4 sm:px-8 md:px-16 lg:px-24 py-16 mt-24 z-10">
        <form className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-shadow duration-300 w-full max-w-md">
                    <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                            Name
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="name" type="text" placeholder="Your name"/>
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="email" placeholder="Your email"/>
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="message">
                            Message
                        </label>
                        <textarea className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="message" rows="4" placeholder="Your message"></textarea>
                    </div>
                    <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
                        Send Message
                    </button>
                </form>
            </div>
        

    </footer>
  )
}

export default Contact