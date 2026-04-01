import { ArrowRight, ChevronDown, Icon, Play, Sparkles } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { codeExamples, folatingCards } from "../data/CodeExamples";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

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
    <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-18 md:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden  mb-8 sm:mb-12">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59,130,246,0.15), transparent 40%)`,
        }}
      />
      {/* two glows */}
      <div className="absolute w-40 h-40 top-20 left-0 rounded-full bg-cyan-200/20 blur-3xl animate-pulse"></div>
      <div className="absolute w-40 h-40 bottom-0 right-0 rounded-full bg-cyan-200/20 blur-3xl animate-pulse delay-1000"></div>
      {/* the first section of the hero  */}
      <div className="max-w-7xl mx-auto text-center relative w-full ">
        <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 text-center  gap-6 lg:text-left  sm:gap-8 lg:gap-12 items-center relative   ">
          <div className="flex flex-col items-center lg:items-start  px-5">
            <div className="flex space-x-2  border border-white/20 bg-blue-500/10 rounded-full   px-3 sm:px-4 py-2 mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-1500 text-sm backdrop-blur-2xl shadow-2xl shadow-white/10   w-50 sm:w-60   ">
              <Sparkles className="w-4 h-4 text-blue-400 " />
              <span className="text-xs sm:text-sm text-blue-300 ">
                Introducing CodeFlow AI 2.0 
              </span>
            </div>
            <h1 className=" text-5xl  sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl  font-semibold mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-1500 delay-400 leading-tight  ">
              <span className=" block bg-linear-to-r from-white text-transparent  via-blue-100 to-cyan-200 bg-clip-text">
                Code Faster
              </span>
              <span className="block bg-linear-to-r from-blue-400  text-transparent  via-cyan-400 to-blue-400 bg-clip-text ">
                build better
              </span>
              <span className=" block bg-linear-to-r from-white text-transparent  via-blue-100 to-cyan-200 bg-clip-text ">
                With CodeFlow AI{" "}
              </span>
            </h1>
            <p className="text-md sm:text-base lg:text-lg  text-gray-400 animate-in slide-in-from-bottom duration-1500  delay-500 max-w-2xl mx-auto lg:mb-8 mb-4 sm:mb-6 leading-relaxed ">
              CodeFlow AI is a modern web-based tool that helps developers
              visualize, understand, and generate code more efficiently using
              AI. It typically allows you to turn code into clear flow diagrams.
            </p>
            <div className="flex flex-col sm:flex sm:flex-row  w-full -row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-2 sm:mb-12 animate-in slide-in-from-bottom duration-1500 delay-700">
              <button className="group w-full   sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-linear-to-b from-blue-600 to-blue-400 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:scale-102 flex items-center justify-center space-x-2 ">
                <span>Start Coding Free </span>
                <ArrowRight className="w-4 h-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="group w-full   sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/5 backdrop-blur-sm border border-white/10   rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-white/10  flex items-center justify-center space-x-2 ">
                <div className="p-2 bg-white/10 rounded-full group-hover:bg-white/20 duration-300 transition-colors ">
                  <Play className="w-4 h-4 sm:h-5 sm:w-5 fill-white " />
                </div>
                <span>Watch Demo </span>
              </button>
            </div>
          </div>
          <div className="relative w-full flex justify-center ">
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl flex justify-center items-center   ">
              <div className="bg-gradient-to-br from-gray-800/20 to-gray-800/60 rounded-lg overflow-hidden h-[280px] w-[400px] sm:w-[400px] md:w-[550px] sm:h-[350px] lg:h-[450px]">
                <div className="flex items-center justify-between px-4 py-3 bg-white/10 border-b border-white/10">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    </div>
                    <span className="text-sm text-gray-300">CodeFlow AI</span>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-400 cursor-pointer hover:text-white" />
                </div>
                <div className="p-4 h-full flex flex-col">
                  <div className="flex space-x-2 mb-4 overflow-x-auto no-scrollbar">
                    {["app.jsx", "Hero.jsx", "Navbar.jsx"].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-3 py-2 text-sm rounded-t-lg border transition ${
                          activeTab === tab
                            ? "bg-blue-500/30 text-white border-blue-400/20"
                            : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <div className="flex-1 rounded-lg overflow-auto no-scrollbar ">
                    <SyntaxHighlighter
                      language="javascript"
                      style={vscDarkPlus}
                      customStyle={{
                        margin: 0,
                        padding: "1rem",
                        fontSize: "13px",
                        background: "transparent",
                        borderRadius: "8px",
                        lineHeight: "1.4",
                        maxHeight: "3000px",
                        overflow: "hidden",
                      }}
                    >
                      {codeExamples[activeTab]}
                    </SyntaxHighlighter>
                  </div>
                </div>
              </div>
              {/* floating cards*/}
              <div
                className={`hidden lg:block absolute bottom-4 right-4 transform translate-x-8 translate-y-8 w-72 duration-300 ${folatingCards[activeTab]["bg-color"]} p-4 border border-white/20 shadow-2xl  rounded-lg  backdrop-blur-xl`}
              >
                <div className="flex items-center space-x-2 mb-2  ">
                  <div
                    className={`w-6 h-6 ${folatingCards[activeTab]["icon-color"]} flex items-center justify-center text-sm font-bold`}
                  >
                    {folatingCards[activeTab]["icon"]}{" "}
                  </div>
                  <span
                    className={`text-sm font-medium ${folatingCards[activeTab]["text-color"]}`}
                  >
                    {folatingCards[activeTab]["title"]}
                  </span>
                </div>
                <div
                  className={`text-xs font-light ${folatingCards[activeTab]["content-color"]} text-left `}
                >
                  {folatingCards[activeTab]["content"]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
