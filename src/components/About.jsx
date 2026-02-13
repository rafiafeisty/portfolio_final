import React from 'react';
import { FaCode, FaBrain, FaLaptopCode, FaGraduationCap, FaUsers, FaRocket } from 'react-icons/fa';

const About = () => {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-blue-950">Me</span>
          </h1>
          <div className="w-24 h-1 bg-blue-950 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Passionate developer crafting digital solutions with cutting-edge technologies
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column - Main Content */}
          <div className="lg:w-2/3">
            {/* Main Bio Card */}
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-blue-950/50 transition-all duration-300 mb-8 shadow-xl hover:shadow-2xl hover:shadow-blue-950/10">
              <div className="flex items-start mb-6">
                <div className="bg-blue-500/20 p-3 rounded-xl mr-4">
                  <FaCode className="text-3xl text-blue-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Full Stack Developer</h2>
                  <p className="text-blue-300 font-medium">MERN Stack & ASP.NET Core Specialist</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="text-gray-300 text-lg leading-relaxed">
                  I am a passionate Full Stack Developer with hands-on experience in building projects using <span className="text-blue-400 font-semibold">MERN stack</span> and <span className="text-purple-400 font-semibold">ASP.Net Core</span> with Razor Pages. My journey in web development is driven by creating efficient, scalable, and user-friendly applications.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  In addition to web development, I have developed several <span className="text-green-400 font-semibold">Machine Learning projects</span> applying data-driven solutions to solve real-world problems. This intersection of web technologies and AI allows me to build intelligent applications.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  I completed an intensive internship focusing on <span className="text-yellow-400 font-semibold">Python programming</span> and <span className="text-cyan-400 font-semibold">Web Development with MERN stack</span>, gaining practical experience in collaborative development and agile methodologies.
                </p>
              </div>
            </div>

            {/* Skills Highlight Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10">
                <div className="flex items-center mb-4">
                  <div className="bg-green-500/20 p-2 rounded-lg mr-3">
                    <FaLaptopCode className="text-2xl text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Web Development</h3>
                </div>
                <p className="text-gray-300">
                  Building responsive, high-performance web applications using modern frameworks and best practices.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">React.js</span>
                  <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">Node.js</span>
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">.NET Core</span>
                </div>
              </div>

              <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-500/20 p-2 rounded-lg mr-3">
                    <FaBrain className="text-2xl text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Machine Learning</h3>
                </div>
                <p className="text-gray-300">
                  Developing intelligent solutions with Python, and data analysis to extract meaningful insights.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm">Python</span>
                  <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm">Pandas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Info Cards */}
          <div className="lg:w-1/3">
            {/* Profile Card */}
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-700 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-950 to-purple-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-2xl font-bold text-white">RH</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Rafia Habib</h3>
                  <p className="text-gray-400">Full Stack Developer</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center text-gray-300">
                  <FaGraduationCap className="text-blue-950 mr-3" />
                  <span>Bachelors in Computer Science</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <FaUsers className="text-green-400 mr-3" />
                  <span>Team Collaboration</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <FaRocket className="text-purple-400 mr-3" />
                  <span>Fast Learner & Adaptable</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default About;