import React from 'react'
import { FaHeart } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-t from-gray-900 to-black pt-12 pb-8">
      <div className="container mx-auto px-4">
        <center>
          <div className='h-[1px] bg-gradient-to-r from-transparent via-slate-400 to-transparent w-[90%] max-w-4xl'></div>
        </center>
        
        <div className='mt-8 text-gray-300 text-center text-sm md:text-base'>
          <p className="flex items-center justify-center gap-2 flex-wrap">
            Copyright © {currentYear} | 
            <span className="font-semibold text-white">Portfolio</span>
          </p>
          <p className="mt-3 text-xs text-gray-400">
            Built with React, Tailwind CSS & Vite
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer