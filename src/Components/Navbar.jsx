
import { useEffect, useState } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { RiMenu3Line } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";
import { useTranslation } from "react-i18next";

import logo from '../assets/tag.svg'


export default function Navbar() {

    const navLinks = [
  { nameKey: 'navbar.home', path: '/' },
  { nameKey: 'navbar.products', path: '/' },
  { nameKey: 'navbar.contact', path: '/' },
  { nameKey: 'navbar.about', path: '/' },
];


    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const { t , i18n } = useTranslation()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);



      const [isDark, setIsDark] = useState(false);


  function toggleDarkMode() {


    if( !isDark ){  // if now isn't dark mode (false), then allows dark mode
     
        document.documentElement.classList.add("dark")
        localStorage.setItem("darkMode" , "true"  )
        setIsDark(true)    

    } else{  // if now is dark mode (true), then disable it
    
        document.documentElement.classList.remove("dark")
        localStorage.setItem("darkMode" , "false"  )
        setIsDark(false)        
    
    }

  }


  useEffect( ()=> {

    const savedMode = localStorage.getItem("darkMode")

    if( savedMode === "true" ){

        document.documentElement.classList.add("dark")
        setIsDark(true)
    
    }else{
    
        document.documentElement.classList.remove("dark")
        setIsDark(false)
    
    }

  } , [] )


  useEffect( ()=> {

   const savedLang = localStorage.getItem("language")

    if( savedLang === "en" ){
        i18n.changeLanguage("en")
    }else if ( savedLang === "ar" ){
        i18n.changeLanguage("ar")
    }else{
        i18n.changeLanguage("en")
    }

  } , [] )


  return (
    <>


       <div className="overflow-y-scroll text-white">
    
      <nav
        className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 bg-[#2f4b7a] dark:bg-gray-700
        ${isScrolled ? "shadow-md backdrop-blur-lg py-2" : "py-3"}
        text-white dark:text-gray-300
      `}
      >
    
        {/* Logo */}
        <a
          href="https://www.linkedin.com/in/naqla-sehia-0b69a4362/"
          target="_blank"
          className="inline-flex items-center gap-1.5 no-underline px-2 py-1 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >

          <img src={logo} alt="logo" className="h-6 w-auto sm:h-7" />

          <span className="text-lg font-semibold mt-0.5 dark:text-white whitespace-nowrap">
            {t("navbar.logo")}
          </span>
    
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8 flex-1 justify-center max-w-4xl">
    
          {navLinks.map((link, i) => (

            <a
              key={i}
              href={link.path}
              className={`group flex flex-col gap-0.5 text-white dark:text-gray-300`}
            >
            
              {t(link.nameKey)}
            
              <div
                className={`h-0.5 w-0 group-hover:w-full transition-all duration-300 ${
                  isScrolled
                    ? "bg-gray-700 dark:bg-gray-400"
                    : "bg-white dark:bg-gray-300"
                }`}
              />
        
            </a>
          
          ))}
        
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
        
          <button
            onClick={toggleDarkMode}
            className="cursor-pointer text-white dark:text-yellow-300 hover:text-yellow-400 outline-none"
            aria-label="Toggle Dark Mode"
          >
        
            {isDark ? <MdDarkMode size={24} /> : <MdLightMode size={24} />}
        
          </button>

          <button
            className={`px-6 py-2.5 rounded-full ml-4 transition-all duration-500 dark:bg-gray-800
            ${
              isScrolled ? "text-white bg-gray-800" : "bg-white text-black dark:text-white" } whitespace-nowrap`} >
            
            {t("navbar.login")}
          
          </button>

          <div className="flex gap-2 ml-2">

            {/* Language Buttons */}
            <button
              onClick={() => {
                i18n.changeLanguage("en");
                localStorage.setItem("language", "en");
              }}
              className="cursor-pointer px-4 py-2 text-sm font-semibold text-white border border-white rounded-full hover:bg-white hover:text-black dark:text-gray-300 dark:border-gray-300 dark:hover:bg-gray-200 dark:hover:text-black transition-all duration-300 whitespace-nowrap"
            >
              EN
            </button>

            <button
              onClick={() => {
                i18n.changeLanguage("ar");
                localStorage.setItem("language", "ar");
              }}
              className="cursor-pointer px-4 py-2 text-sm font-semibold text-white border border-white rounded-full hover:bg-white hover:text-black dark:text-gray-300 dark:border-gray-300 dark:hover:bg-gray-200 dark:hover:text-black transition-all duration-300 whitespace-nowrap"
            >
              AR
            </button>
          
          </div>
        
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
        
          <div className="flex gap-2 ml-2">
        
            <button
              onClick={() => {
                i18n.changeLanguage("en");
                localStorage.setItem("language", "en");
              }}
              className="cursor-pointer px-4 py-2 text-sm font-semibold text-white border border-white rounded-full hover:bg-white hover:text-black transition-all duration-300 whitespace-nowrap"
            >
              EN
            </button>

            <button
              onClick={() => {
                i18n.changeLanguage("ar");
                localStorage.setItem("language", "ar");
              }}
              className="cursor-pointer px-4 py-2 text-sm font-semibold text-white border border-white rounded-full hover:bg-white hover:text-black transition-all duration-300 whitespace-nowrap"
            >
              AR
            </button>
        
          </div>

          <button
            onClick={toggleDarkMode}
            className="cursor-pointer text-white dark:text-yellow-300 hover:text-yellow-400 outline-none"
            aria-label="Toggle Dark Mode"
          >
        
            {isDark ? <MdDarkMode size={24} /> : <MdLightMode size={24} />}
        
          </button>

          <RiMenu3Line
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`h-6 w-6 cursor-pointer ${isScrolled ? "invert" : ""}`}
            aria-label="Toggle menu"
          />
        
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 left-0 w-full h-screen dark:bg-gray-800 dark:text-white bg-white text-base flex flex-col md:hidden items-center justify-center gap-6 font-medium text-gray-800 transition-transform duration-500 ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
        >
        
          <button
            className="absolute top-4 right-4 text-gray-800 dark:text-white"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
          >
        
            <IoMdClose className="h-6 w-6" />
        
          </button>

          {navLinks.map((link, i) => (
        
             <a
              key={i}
              href={link.path}
              onClick={() => setIsMenuOpen(false)}
              className="text-lg"
            >
             
              {t(link.nameKey)}
            
            </a>
          
          ))}

          <button className="bg-black text-white px-8 py-2.5 rounded-full transition-all duration-500 whitespace-nowrap">
          
            {t("navbar.login")}
          
          </button>
        
        </div>
      
      </nav>
    
    </div>



    </>
  )
}
