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
              <span className="text-white">Code</span>
              <span className="text-blue-500">Flow</span>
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
        <div className=" md:hidden bg-slate-900/50 backdrop-blur-lg border-t border-slate-800  slide-in-from-top animate-in     ">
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
