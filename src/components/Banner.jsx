import React, { useEffect, useRef } from 'react';
import avator from './avator.png';
import Typed from 'typed.js';


const Banner = () => {
  const typedRef = useRef(null);
  const typedInstance = useRef(null);

  useEffect(() => {
    if (typedRef.current) {
      const options = {
        strings: [
          'MERN Stack Developer',
          'Machine Learning Engineer',
          'Full Stack Developer',
          'React.js Specialist',
          'Node.js Developer',
          'Python Developer'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 1000,
        loop: true,
        showCursor: false
      };

      typedInstance.current = new Typed(typedRef.current, options);
    }

    return () => {
      if (typedInstance.current) {
        typedInstance.current.destroy();
      }
    };
  }, []);

  return (
    <>
      <div className='flex flex-col lg:flex-row gap-8 lg:gap-16 items-center lg:items-start'>
        {/* Text Section */}
        <div className='text-white font-medium mt-8 lg:mt-56 ml-4 lg:ml-14 w-full lg:w-1/2 px-4 lg:px-0 text-center lg:text-left order-2 lg:order-1'>
          <h1 className='text-3xl sm:text-4xl lg:text-4xl'>Hi</h1>
          <p className='text-3xl sm:text-4xl lg:text-4xl mt-2'>I am Rafia Habib</p>
          
          {/* Typed Text Container */}
          <div className='h-20 sm:h-24 lg:h-32 flex items-center justify-center lg:justify-start mt-6 lg:mt-12'>
            <span 
              ref={typedRef} 
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-blue-950 font-bold inline-block"
            />
          </div>
        </div>
        <div className='w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2 mt-4 lg:mt-0'>
          <img 
            className='h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] 2xl:h-[900px] w-auto object-contain'
            src={avator} 
            alt="Rafia Habib" 
          />
        </div>
      </div>
    </>
  );
};

export default Banner;