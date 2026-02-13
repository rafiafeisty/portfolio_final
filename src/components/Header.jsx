import React from 'react'
const Header = () => {
  return (
    <>
     <div className='fixed top-0 w-full bg-black/10 backdrop-blur-sm h-32 z-10 text-white'>
     <div className='p-4 flex gap-16 items-center font-bold justify-center text-white text-xl w-full mt-8'>
      <a href='#about' className='hover:text-blue-950'>About</a>
      <a href='#projects' className='hover:text-blue-950'>Projects</a>
      <a href="#contact" className='hover:text-blue-950'>Contact</a>
     </div>
     </div> 
    </>
  )
}

export default Header