function Navbare() {

const Navbarlinks=[
    {id:1, name:"Home", link:"#Home"},
    {id:2, name:"About", link:"#About"},
    {id:3, name:"Feature", link:"#Feature"},
    {id:4, name:"Contact", link:"#Contact"},
]

  return (
    <header data-aos="fade-up" data-aos-delay="300" className="absolute top-0 flex justify-center body-font z-20 ">
        <div className="mx-auto flex flex-wrap p-5 flex-col md:flex-row item-center justify-center">
            <a href="#Home" className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
                <span className="mr-7 text-3xl font-bold   ">Ridexx</span>
            </a>
            <nav className=" md:ml-auto md:mr-auto font-medium flex flex-wrap items-center text-base text-gray-300 justify-center ">
                {Navbarlinks.map((link) => (
                    <a key={link.id} href={link.link} className="hover:text-white px-3 py-2 mr-7 ">
                        {link.name}
                    </a>
                ))}
            </nav>
        
        </div>

    </header>
    
  )
}

export default Navbare