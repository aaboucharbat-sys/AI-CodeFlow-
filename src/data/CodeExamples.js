export const codeExamples = {
  "app.jsx": `
    import { useState } from 'react'
    import Navbar from './components/Navbar'
    import Hero from './components/Hero'
    import Features from './components/Features'
    import Pricing from './components/Pricing'
    import Test from './components/Test'
    import Footer from './components/Footer'
    
    function App() {
    
    
      return (
        <div className='min-h-screen bg-slate-950 text-white overflow-hidden'>  
        <Navbar />
        <Hero />
        <Features />
        <Pricing />
        <Test />
        <Footer />
        </div>
      )
    }
    
    export default App
    
    `,
  "Hero.jsx": `
   import { ChevronDown } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { codeExamples } from "../data/CodeExamples";
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState("app.jsx");

  useEffect(() => {
    let frame;
    function handleMouseMove(e) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      });
    }
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-18 md:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background: "radial-gradient(600px circle at {mousePosition.x}px {mousePosition.y}px, rgba(59,130,246,0.15), transparent 40%)",
        }}
      />
      <div className="absolute w-40 h-40 top-20 left-0 rounded-full bg-cyan-200/20 blur-3xl animate-pulse"></div>
      <div className="absolute w-40 h-40 bottom-0 right-0 rounded-full bg-cyan-200/20 blur-3xl animate-pulse delay-1000"></div>
      <div className="relative w-full flex justify-center md:justify-end">
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl flex justify-center items-center   ">
          <div className="bg-gradient-to-br from-gray-900/20 to-gray-800/20 rounded-lg overflow-hidden h-[280px] w-[400px] sm:w-[450px] md:w-[500px]">
            <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                </div>
                <span className="text-sm text-gray-300">CodeFlow AI</span>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
            <div className="p-4 h-full flex flex-col">
              <div className="flex space-x-2 mb-4 overflow-x-auto no-scrollbar">
                {["app.jsx", "Hero.jsx", "Navbar.jsx"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={px-3 py-2 text-sm rounded-t-lg border transition 
                      activeTab === tab
                        ? "bg-blue-500/30 text-white border-blue-400/20"
                        : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="flex-1 rounded-lg overflow-auto no-scrollbar">
                <SyntaxHighlighter
                  language="javascript"
                  style={vscDarkPlus}
                  customStyle={{
                    margin: 0,
                    padding: "1rem",
                    background: "transparent",
                    fontSize: "13px",
                    lineHeight: "1.4",
                    border: "1px solid #3c3c3c",
                    maxHeight : "3000px" , 
                    overflow : "hidden"
                  }}
                >
                  {codeExamples[activeTab]}
                </SyntaxHighlighter>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

    
    `,
  "Navbar.jsx": `
    import React, { useState } from "react";
import { Menu } from "lucide-react";
import { X } from "lucide-react";

function Navbar() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm  ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        <div className="flex justify-between items-center h-14 sm:h-16 lg:h-20 ">
          <div className="flex items-center space-x-1 group cursor-pointer ">
            <div>
              <img
                src="/logo.png"
                alt="codeFlow"
                className="w-6 h-6 sm:w-8 sm:h-8 lg:h-10 lg:w-10 "
              />
            </div>
            <span className="text-lg  sm:text-xl lg:text-2xl font-medium">
              <span className="text-white">code</span>
              <span className="text-blue-500">flow</span>
            </span>
          </div>
          {/*navlinks*/}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8 ">
            <a
              href="#features"
              className="text-gray-300 hover:text-white text-sm lg:text-base   "
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-gray-300 hover:text-white text-sm lg:text-base   "
            >
              Pricing
            </a>
            <a
              href="#test"
              className="text-gray-300 hover:text-white text-sm lg:text-base     "
            >
              testemonials
            </a>
          </div>
          <button
            onClick={() => setMobileMenuIsOpen((e) => !e)}
            className="md:hidden p-2 text-gray-300 hover:text-white  "
          >
            {mobileMenuIsOpen ? (
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            ) : (
              <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
            )}
          </button>
        </div>
      </div>
      {mobileMenuIsOpen && (
        <div className=" md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800  slide-in-from-top animate-in    ">
          <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4 " >
            <a
              href="#features"
              className="block text-gray-300 hover:text-white text-sm lg:text-base   "
              onClick={()=>setMobileMenuIsOpen((e)=>!e)}
            >
              Features
            </a>
            <a
              href="#pricing"
              className="block text-gray-300 hover:text-white text-sm lg:text-base   "
               onClick={()=>setMobileMenuIsOpen((e)=>!e)}
            >
              Pricing
            </a>
            <a
              href="#test"
              className="block text-gray-300 hover:text-white text-sm lg:text-base     "
               onClick={()=>setMobileMenuIsOpen((e)=>!e)}
            >
              testemonials
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

    
    `,
};

export const folatingCards = {
   "app.jsx" : {
   "bg-color": "bg-blue-500/20" , 
    "icon-color" : "text-blue-400" , 
    "text-color" : "text-blue-200" , 
   "content-color" : "text-blue-300" , 
    "icon" : "👻" , 
    "title" : "smart completion " , 
    "content" : "Ai-powered code suggestions in real-time "
   } ,  "Hero.jsx" : {
    "bg-color": "bg-green-500/20" , 
    "icon-color" : "text-green-400" , 
    "text-color" : "text-green-200" , 
    "content-color" : "text-green-300" , 
    "icon": "✔" , 
    "title" : "auto animation " , 
   "content" : "Ai-powered code suggestions in real-time "
   } ,  "Navbar.jsx" : {
   "bg-color": "bg-red-500/20" , 
    "icon-color" : "text-red-400" , 
    "text-color" : "text-red-200" , 
    "content-color" : "text-red-300" , 
   "icon" : "🪐" , 
   "title" : " modern design " , 
    "content" : "Ai-powered code suggestions in real-time "
   } , 
  
}
