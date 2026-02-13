import React from 'react'
import space from './assets/space.mp4'
import flower from './assets/flower.mp4'
import forever from './assets/forever.mp4'
import ticket from './assets/ticket.mp4'
import attendance from './assets/attendance.mp4'
import recommendation from './assets/recommendation.mp4'
import AQI from './assets/AQI.mp4'
import document from './assets/document.mp4'
import { FaReact, FaCss3Alt, FaHtml5, FaNodeJs, FaPython } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { 
  SiTailwindcss, 
  SiVite, 
  SiMongodb, 
  SiExpress, 
  SiJupyter, 
  SiScikitlearn, 
  SiPandas, 
  SiNumpy, 
  SiFlask 
} from "react-icons/si";
import { TbBrandCSharp, TbBrandFramerMotion } from "react-icons/tb";

const Projects = () => {
  // MERN Stack Tools
  const mernTools = [
    { icon: <FaHtml5 />, name: 'HTML5', color: 'text-orange-500' },
    { icon: <FaCss3Alt />, name: 'CSS3', color: 'text-blue-500' },
    { icon: <IoLogoJavascript />, name: 'JavaScript', color: 'text-yellow-400' },
    { icon: <FaReact />, name: 'React', color: 'text-cyan-400' },
    { icon: <FaNodeJs />, name: 'Node.js', color: 'text-green-600' },
    { icon: <SiExpress />, name: 'Express.js', color: 'text-gray-400' },
    { icon: <SiMongodb />, name: 'MongoDB', color: 'text-green-500' },
    { icon: <SiTailwindcss />, name: 'Tailwind', color: 'text-teal-400' },
  ];

  // Frontend Tools
  const frontendTools = [
    { icon: <FaHtml5 />, name: 'HTML5', color: 'text-orange-500' },
    { icon: <FaCss3Alt />, name: 'CSS3', color: 'text-blue-500' },
    { icon: <IoLogoJavascript />, name: 'JavaScript', color: 'text-yellow-400' },
    { icon: <FaReact />, name: 'React', color: 'text-cyan-400' },
    { icon: <SiTailwindcss />, name: 'Tailwind', color: 'text-teal-400' },
    { icon: <SiVite />, name: 'Vite', color: 'text-purple-400' },
    { icon: <TbBrandFramerMotion />, name: 'Framer Motion', color: 'text-pink-500' },
  ];

  // C# .NET Tools - Using TbBrandCSharp
  const csharpTools = [
    { icon: <TbBrandCSharp />, name: 'C#/.NET', color: 'text-purple-500' },
    { icon: <FaReact />, name: 'React', color: 'text-cyan-400' },
    { icon: <SiTailwindcss />, name: 'Tailwind', color: 'text-teal-400' },
    { icon: <IoLogoJavascript />, name: 'JavaScript', color: 'text-yellow-400' },
    { icon: <FaHtml5 />, name: 'HTML5', color: 'text-orange-500' },
    { icon: <FaCss3Alt />, name: 'CSS3', color: 'text-blue-500' },
  ];

  // Machine Learning Tools
  const mlTools = [
    { icon: <FaPython />, name: 'Python', color: 'text-blue-400' },
    { icon: <SiJupyter />, name: 'Jupyter', color: 'text-orange-600' },
    { icon: <SiPandas />, name: 'Pandas', color: 'text-blue-300' },
    { icon: <SiNumpy />, name: 'NumPy', color: 'text-blue-500' },
    { icon: <SiScikitlearn />, name: 'Scikit-learn', color: 'text-orange-500' },
    { icon: <SiFlask />, name: 'Flask', color: 'text-gray-400' },
  ];

  return (
    <>
      <div className="bg-black min-h-screen py-12 px-4">
        <div className='text-4xl md:text-5xl font-bold text-white mb-4 text-center'>
          <p>My <span className='text-blue-500'>Projects</span></p>
        </div>
        <div className="w-24 h-1 bg-blue-500 mx-auto mb-6 mt-4"></div>
        
        {/* Full Stack Projects */}
        <h1 className='ml-8 mt-16 text-4xl md:text-5xl font-extrabold text-white border-l-8 border-blue-500 pl-4'>Full Stack Projects</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-14 p-11'>
          {/* Forever - MERN Stack E-commerce */}
          <div className='border border-slate-700 rounded-xl text-white hover:border-blue-500/70 transition-all duration-300 bg-gradient-to-b from-gray-900 to-black shadow-xl hover:shadow-blue-500/10'>
            <video
              src={forever}
              className='w-full h-auto rounded-t-xl cursor-pointer'
              autoPlay
              muted
              loop
              playsInline
            />
            <div className='p-6 space-y-4'>
              <h1 className='text-2xl font-bold text-blue-400'>Forever - E-commerce Platform</h1>
              <p className='text-sm text-gray-300 leading-relaxed'>
                A full-stack MERN e-commerce solution featuring JWT authentication, role-based access control (Admin/Client), product management, shopping cart functionality, and secure payment processing. Implemented RESTful APIs, state management with React Context, and responsive UI with Tailwind CSS. Deployed with CI/CD pipeline on Vercel.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <p className='text-sm'>
                  <span className='text-gray-400'>Live Preview: </span>
                  <a className='text-blue-400 hover:text-blue-300 font-semibold transition-colors break-all' target='_blank' rel='noopener noreferrer' href="https://forever-frontend-three-fawn.vercel.app/">
                    forever-frontend-three-fawn.vercel.app
                  </a>
                </p>
              </div>
              <div>
                <h1 className='text-lg font-semibold mb-3 text-gray-200'>Tech Stack</h1>
                <div className='flex flex-wrap gap-3'>
                  {mernTools.map((tool, index) => (
                    <div key={index} className="group relative" title={tool.name}>
                      <div className={`text-2xl ${tool.color} p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/80 transition-all duration-300 hover:scale-110 border border-gray-700/50 hover:border-blue-500/50`}>
                        {tool.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Show - MERN Stack with Authentication */}
          <div className='border border-slate-700 rounded-xl text-white hover:border-blue-500/70 transition-all duration-300 bg-gradient-to-b from-gray-900 to-black shadow-xl hover:shadow-blue-500/10'>
            <video
              src={ticket}
              className="w-full rounded-t-xl cursor-pointer h-auto"
              autoPlay
              muted
              loop
              playsInline
            />
            <div className='p-6 space-y-4'>
              <h1 className='text-2xl font-bold text-blue-400'>QuickShow - Movie Ticket Booking</h1>
              <p className='text-sm text-gray-300 leading-relaxed'>
                A full-stack movie ticket booking platform with Clerk authentication and Stripe payment integration. Features include real-time seat selection, showtime management, booking history, and email confirmations. Built with React Router v6 for navigation, MongoDB for data persistence, and responsive design patterns for cross-device compatibility.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <p className='text-sm'>
                  <span className='text-gray-400'>Live Preview: </span>
                  <a className='text-blue-400 hover:text-blue-300 font-semibold transition-colors break-all' target='_blank' rel='noopener noreferrer' href="https://ticket-booking-frontend-puce.vercel.app/">
                    ticket-booking-frontend-puce.vercel.app
                  </a>
                </p>
              </div>
              <div>
                <h1 className='text-lg font-semibold mb-3 text-gray-200'>Tech Stack</h1>
                <div className='flex flex-wrap gap-3'>
                  {mernTools.map((tool, index) => (
                    <div key={index} className="group relative" title={tool.name}>
                      <div className={`text-2xl ${tool.color} p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/80 transition-all duration-300 hover:scale-110 border border-gray-700/50 hover:border-blue-500/50`}>
                        {tool.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Attendance LMS - C# .NET Project */}
          <div className='border border-slate-700 rounded-xl text-white hover:border-blue-500/70 transition-all duration-300 bg-gradient-to-b from-gray-900 to-black shadow-xl hover:shadow-blue-500/10'>
            <video
              src={attendance}
              className="w-full rounded-t-xl cursor-pointer h-auto"
              autoPlay
              muted
              loop
              playsInline
            />
            <div className='p-6 space-y-4'>
              <h1 className='text-2xl font-bold text-blue-400'>Attendance LMS - C# .NET Core</h1>
              <p className='text-sm text-gray-300 leading-relaxed'>
                Enterprise-level Learning Management System built with C# and .NET Core 6.0. Implements clean architecture with Repository pattern, Entity Framework Core for ORM, and SQL Server database. Features include employee attendance tracking, leave management, role-based authorization, and automated reporting. Frontend developed with React and Tailwind CSS for modern UI/UX.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <p className='text-sm'>
                  <span className='text-gray-400'>GitHub: </span>
                  <a className='text-blue-400 hover:text-blue-300 font-semibold transition-colors break-all' target='_blank' rel='noopener noreferrer' href="https://github.com/rafiafeisty/Attendance-Management/tree/main">
                    github.com/rafiafeisty/Attendance-Management
                  </a>
                </p>
              </div>
              <div>
                <h1 className='text-lg font-semibold mb-3 text-gray-200'>Tech Stack</h1>
                <div className='flex flex-wrap gap-3'>
                  {csharpTools.map((tool, index) => (
                    <div key={index} className="group relative" title={tool.name}>
                      <div className={`text-2xl ${tool.color} p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/80 transition-all duration-300 hover:scale-110 border border-gray-700/50 hover:border-blue-500/50`}>
                        {tool.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Front End Projects */}
        <h1 className='ml-8 mt-16 text-4xl md:text-5xl font-extrabold text-white border-l-8 border-green-500 pl-4'>Front End Projects</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-14 p-11'>
          {/* Space TCJ */}
          <div className='border border-slate-700 rounded-xl text-white hover:border-green-500/70 transition-all duration-300 bg-gradient-to-b from-gray-900 to-black shadow-xl hover:shadow-green-500/10'>
            <video
              src={space}
              className='w-full h-auto rounded-t-xl cursor-pointer'
              autoPlay
              muted
              loop
              playsInline
            />
            <div className='p-6 space-y-4'>
              <h1 className='text-2xl font-bold text-green-400'>Space TCJ - Interactive Space Education</h1>
              <p className='text-sm text-gray-300 leading-relaxed'>
                Interactive frontend application showcasing space exploration concepts through modern web technologies. Implemented complex animations using Framer Motion, custom hooks for data fetching, and responsive layouts with Tailwind CSS. Features include 3D planet rotations, parallax scrolling effects, and progressive web app capabilities for offline access.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <p className='text-sm'>
                  <span className='text-gray-400'>Live Preview: </span>
                  <a className='text-green-400 hover:text-green-300 font-semibold transition-colors break-all' target='_blank' rel='noopener noreferrer' href="https://tcj-space-frontend.vercel.app/">
                    tcj-space-frontend.vercel.app
                  </a>
                </p>
              </div>
              <div>
                <h1 className='text-lg font-semibold mb-3 text-gray-200'>Tech Stack</h1>
                <div className='flex flex-wrap gap-3'>
                  {frontendTools.map((tool, index) => (
                    <div key={index} className="group relative" title={tool.name}>
                      <div className={`text-2xl ${tool.color} p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/80 transition-all duration-300 hover:scale-110 border border-gray-700/50 hover:border-green-500/50`}>
                        {tool.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Petal Path */}
          <div className='border border-slate-700 rounded-xl text-white hover:border-green-500/70 transition-all duration-300 bg-gradient-to-b from-gray-900 to-black shadow-xl hover:shadow-green-500/10'>
            <video
              src={flower}
              className="w-full rounded-t-xl cursor-pointer h-auto"
              autoPlay
              muted
              loop
              playsInline
            />
            <div className='p-6 space-y-4'>
              <h1 className='text-2xl font-bold text-green-400'>Petal Path - Digital Flower Gallery</h1>
              <p className='text-sm text-gray-300 leading-relaxed'>
                A visually immersive digital gallery built with React and advanced CSS animations. Implements dynamic image lazy loading, custom scroll animations, and responsive grid layouts. Features include filterable gallery categories, smooth page transitions, and optimized asset delivery for performance scores of 95+ on Lighthouse.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <p className='text-sm'>
                  <span className='text-gray-400'>Live Preview: </span>
                  <a className='text-green-400 hover:text-green-300 font-semibold transition-colors break-all' target='_blank' rel='noopener noreferrer' href="https://flower-gallery-frontend.vercel.app/">
                    flower-gallery-frontend.vercel.app
                  </a>
                </p>
              </div>
              <div>
                <h1 className='text-lg font-semibold mb-3 text-gray-200'>Tech Stack</h1>
                <div className='flex flex-wrap gap-3'>
                  {frontendTools.map((tool, index) => (
                    <div key={index} className="group relative" title={tool.name}>
                      <div className={`text-2xl ${tool.color} p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/80 transition-all duration-300 hover:scale-110 border border-gray-700/50 hover:border-green-500/50`}>
                        {tool.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI/ML Projects */}
        <h1 className='ml-8 mt-16 text-4xl md:text-5xl font-extrabold text-white border-l-8 border-purple-500 pl-4'>AI/ML Projects</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-14 p-11'>
          {/* AQI Predictor */}
          <div className='border border-slate-700 rounded-xl text-white hover:border-purple-500/70 transition-all duration-300 bg-gradient-to-b from-gray-900 to-black shadow-xl hover:shadow-purple-500/10'>
            <video
              src={AQI}
              className='w-full h-auto rounded-t-xl cursor-pointer'
              autoPlay
              muted
              loop
              playsInline
            />
            <div className='p-6 space-y-4'>
              <h1 className='text-2xl font-bold text-purple-400'>AQI Predictor - Air Quality Forecasting</h1>
              <p className='text-sm text-gray-300 leading-relaxed'>
                Machine learning system for air quality index prediction using ensemble methods. Implemented comprehensive data preprocessing pipeline including outlier detection, feature scaling, and dimensionality reduction. Applied multiple regression algorithms (Random Forest, XGBoost, SVM) and classification models achieving 87% accuracy. Developed feature importance analysis to identify key pollutants affecting AQI. Deployed model using Flask REST API with real-time prediction capabilities.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <p className='text-sm'>
                  <span className='text-gray-400'>GitHub: </span>
                  <a className='text-purple-400 hover:text-purple-300 font-semibold transition-colors break-all' target='_blank' rel='noopener noreferrer' href="https://github.com/rafiafeisty/AQI_Predictor">
                    github.com/rafiafeisty/AQI_Predictor
                  </a>
                </p>
              </div>
              <div>
                <h1 className='text-lg font-semibold mb-3 text-gray-200'>Tech Stack</h1>
                <div className='flex flex-wrap gap-3'>
                  {mlTools.map((tool, index) => (
                    <div key={index} className="group relative" title={tool.name}>
                      <div className={`text-2xl ${tool.color} p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/80 transition-all duration-300 hover:scale-110 border border-gray-700/50 hover:border-purple-500/50`}>
                        {tool.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Intelligent Document Generator */}
          <div className='border border-slate-700 rounded-xl text-white hover:border-purple-500/70 transition-all duration-300 bg-gradient-to-b from-gray-900 to-black shadow-xl hover:shadow-purple-500/10'>
            <video
              src={document}
              className='w-full h-auto rounded-t-xl cursor-pointer'
              autoPlay
              muted
              loop
              playsInline
            />
            <div className='p-6 space-y-4'>
              <h1 className='text-2xl font-bold text-purple-400'>Intelligent Document Q&A System</h1>
              <p className='text-sm text-gray-300 leading-relaxed'>
                NLP-based document understanding system utilizing transformer architectures. Implements document embedding using Sentence-BERT for semantic search, FAISS vector database for efficient similarity computation, and custom text chunking strategies for optimal context retention. Achieves context-aware responses through cosine similarity matching and ranking algorithms. Supports multiple PDF processing with concurrent document indexing.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <p className='text-sm'>
                  <span className='text-gray-400'>GitHub: </span>
                  <a className='text-purple-400 hover:text-purple-300 font-semibold transition-colors break-all' target='_blank' rel='noopener noreferrer' href="https://github.com/rafiafeisty/Intelligent_Document_Answer_Generator">
                    github.com/rafiafeisty/Intelligent_Document_Answer_Generator
                  </a>
                </p>
              </div>
              <div>
                <h1 className='text-lg font-semibold mb-3 text-gray-200'>Tech Stack</h1>
                <div className='flex flex-wrap gap-3'>
                  {mlTools.map((tool, index) => (
                    <div key={index} className="group relative" title={tool.name}>
                      <div className={`text-2xl ${tool.color} p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/80 transition-all duration-300 hover:scale-110 border border-gray-700/50 hover:border-purple-500/50`}>
                        {tool.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Movie Recommendation System */}
          <div className='border border-slate-700 rounded-xl text-white hover:border-purple-500/70 transition-all duration-300 bg-gradient-to-b from-gray-900 to-black shadow-xl hover:shadow-purple-500/10'>
            <video
              src={recommendation}
              className='w-full h-auto rounded-t-xl cursor-pointer'
              autoPlay
              muted
              loop
              playsInline
            />
            <div className='p-6 space-y-4'>
              <h1 className='text-2xl font-bold text-purple-400'>Movie Recommendation Engine</h1>
              <p className='text-sm text-gray-300 leading-relaxed'>
                Content-based filtering recommendation system processing 40,000+ movie records. Engineered feature vectors from metadata including genres, cast, crew, keywords, and user ratings. Implemented TF-IDF vectorization and cosine similarity matrix computation for personalized recommendations. Achieved 92% relevance score in user testing. Optimized similarity computations using sparse matrix representations for improved performance.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <p className='text-sm'>
                  <span className='text-gray-400'>GitHub: </span>
                  <a className='text-purple-400 hover:text-purple-300 font-semibold transition-colors break-all' target='_blank' rel='noopener noreferrer' href="https://github.com/rafiafeisty/movie-recommendation/tree/main">
                    github.com/rafiafeisty/movie-recommendation
                  </a>
                </p>
              </div>
              <div>
                <h1 className='text-lg font-semibold mb-3 text-gray-200'>Tech Stack</h1>
                <div className='flex flex-wrap gap-3'>
                  {mlTools.map((tool, index) => (
                    <div key={index} className="group relative" title={tool.name}>
                      <div className={`text-2xl ${tool.color} p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/80 transition-all duration-300 hover:scale-110 border border-gray-700/50 hover:border-purple-500/50`}>
                        {tool.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Projects