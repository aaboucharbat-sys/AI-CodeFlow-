import React from "react";
import Features from "./Features";
import { Check, Plane, Star } from "lucide-react";
const plans = [
  {
    name: "starter",
    price: "29.99",
    description: "Perfect for indevdials and small teams ",
    Features: [
      "Up to 5 team members ",
      "10Gb storage ",
      "basic analysics ",
      "Email support",
      "Api access ",
      "Mobile app",
    ],
    mostPopular: false,
  },
  {
    name: "pro",
    price: "59.99",
    description: "Ideal for growing teams and businesses",
    Features: [
      "Up to 20 team members",
      "50Gb storage",
      "Advanced analytics",
      "Priority email support",
      "Api access",
      "Mobile app",
      "Custom integrations",
    ],
    mostPopular: true,
  },

  {
    name: "enterprise",
    price: "199.99",
    description: "Full-featured solution for global organizations",
    Features: [
      "Unlimited team members",
      "1Tb+ storage",
      "Advanced analytics and reporting",
      "24/7 premium support",
      "Api access",
      "Mobile app",
      "Custom integrations",
      "SLA uptime guarantee",
      "Onboarding & training",
    ],
    mostPopular: false,
  },
];
function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative "
    >
      <div className="max-w-7xl mx-auto ">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 ">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 ">
            <span className="bg-linear-to-b from-white via-gray-300 to-gray-400 bg-clip-text text-transparent ">
              Simple, <br /> Transparent
            </span>
            <br />
            <span className="bg-linear-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent ">
              Pricing Plans
            </span>
          </h2>
          <p className="text-xl px-6 sm:text-lg text-gray-400 text-base max-w-2xl mx-auto    ">
            Choose the perfect plan for your needs , All plans include a 14-day
            free trial
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-6 ">
          {plans.map((plan, key) => (
            <div
              key={key}
              className={`relative bg-slate-900/20 backdrop-blur-sm border rounded-xl sm:rounded-2xl p-6 sm:p-8  duration-300 overflow-visible group flex flex-col h-full  ${plan.mostPopular === true ? "border-blue-500 shadow-2xl shadow-blue-500/20 lg:scale-105" : "border-slate-800 hover:border-slate-700  group group-hover:scale-102"} justify-between  `}
            >
              <div className="absolute top-0 left-0  w-full h-full hover:bg-linear-to-br from-gray-300/50 via-slate-300/5 transform transition-colors duration-300 overflow-hidden rounded-2xl  "></div>

              {plan.mostPopular && (
                <div className="absolute -top-2 -top-3 left-1/2 transform -translate-x-1/2 z-10 group group-hover:scale-105   transform transition-all duration-300 ">
                  <div className="flex items-center space-x-1 px-3 sm:px-4 py-1 sm:py-1.5 bg-linear-to-b from-blue-500 to-cyan-300  rounded-full text-xs sm:text-sm font-semibold shadow-lg shadow-yellow-300/20">
                    <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-white  " />
                    <span>Most Popular </span>
                  </div>
                </div>
              )}
              <div className="text-center mb-6 sm:mb-8  ">
                <h3 className="text-xl sm:text-4xl font-bold mb-2  ">
                  {plan.name}
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm mb-3 sm:mb-4 ">
                  {plan.description}
                </p>
              </div>
              <div className="flex items-baseline justify-center mb-6 sm:mb-8  ">
                <span className="text-3xl  sm:text-4xl lg:text-5xl  font-bold bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent ">
                  ${plan.price}
                </span>
                <span className="text-gray-100 ml-1 sm:ml-2 text-sm sm:text-base ">
                  /month{" "}
                </span>
              </div>
              <ul className="space-y-3 sm:space-y-4 mb-6 flex-row ">
                {plan.Features.map((Feature, featurekey) => (
                  <li
                    key={featurekey}
                    className="flex items-start space-x-2 sm:space-x-3 "
                  >
                    <div className="shrink-0 w-4 h-4  sm:h-5 sm:w-5 rounded-full bg-blue-500/20  flex items-center justify-center mt-0.5 ">
                      <Check className="w-2.5 h-2.5 sm:h-3.5 sm:w-3.5 text-blue-500 " />
                    </div>
                    <span className="text-gray-300 text-sm sm:text-base ">
                      {Feature}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                className={`group w-full  group   sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/5 backdrop-blur-sm border border-white/10   rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-white/10  flex items-center justify-center space-x-2  
               ${plan.mostPopular ? "bg-linear-to-b from-blue-500 to-cyan-400 hover:scale-105" : ""}
               `}
              >
                <span> Get Started </span>
              </button>
            </div>
          ))}
        </div>
        <div className="mt-8 sm:mt-12 text-center ">
          <p className="text-gray-400 text-base text-xl ">
            Need a custom plan ?
            <a href="#" className="text-blue-400 hover:text-blue-300">
              Contact our sales team{" "}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
