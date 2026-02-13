import React, { useRef, useEffect } from 'react';
import { FaHtml5, FaCss3Alt, FaBootstrap, FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { SiMongodb, SiExpress, SiTailwindcss } from "react-icons/si";
import { LiaNodeJs } from "react-icons/lia";
import { AiOutlineDotNet } from "react-icons/ai";

const Expertise = () => {
  const sliderRef = useRef(null);

  const techStack = [
    { icon: <FaHtml5 />, name: 'HTML5', color: 'text-orange-500' },
    { icon: <FaCss3Alt />, name: 'CSS3', color: 'text-blue-500' },
    { icon: <IoLogoJavascript />, name: 'JavaScript', color: 'text-yellow-400' },
    { icon: <FaReact />, name: 'React.js', color: 'text-cyan-400' },
    { icon: <SiTailwindcss />, name: 'Tailwind', color: 'text-teal-400' },
    { icon: <FaBootstrap />, name: 'Bootstrap', color: 'text-purple-500' },
    { icon: <LiaNodeJs />, name: 'Node.js', color: 'text-green-500' },
    { icon: <SiExpress />, name: 'Express.js', color: 'text-gray-300' },
    { icon: <SiMongodb />, name: 'MongoDB', color: 'text-green-600' },
    { icon: <AiOutlineDotNet />, name: '.NET', color: 'text-purple-600' },
  ];

  // Duplicate for seamless loop
  const allTech = [...techStack, ...techStack];

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let animationId;
    let position = 0;
    const speed = 0.5;

    const animate = () => {
      position -= speed;
      if (position <= -slider.scrollWidth / 2) {
        position = 0;
      }
      slider.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="py-12 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
          My <span className="text-blue-950">Expertise</span>
        </h1>
        
        <div className="relative overflow-hidden">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent z-10"></div>
          
          {/* Slider track */}
          <div 
            ref={sliderRef}
            className="flex gap-8 py-4"
            style={{ width: 'max-content' }}
          >
            {allTech.map((tech, index) => (
              <div 
                key={index}
                className="group flex-shrink-0"
              >
                <div className="flex flex-col items-center justify-center p-5 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 w-32 h-32 transition-all duration-300 hover:bg-gray-800/80 hover:border-blue-500/50 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10">
                  <div className={`text-5xl ${tech.color} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                    {tech.icon}
                  </div>
                  <span className="text-white font-semibold text-sm">{tech.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Manual navigation dots (optional) */}
        <div className="flex justify-center gap-2 mt-8">
          {techStack.map((_, index) => (
            <div 
              key={index}
              className="w-2 h-2 rounded-full bg-gray-600 hover:bg-blue-950 cursor-pointer transition-colors"
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Expertise;