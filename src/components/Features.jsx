import React from "react";
import SyntaxHighlighter from "react-syntax-highlighter/dist/esm/default-highlight";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";

const features = [
  {
    title: "Ai Code Completion ",
    description:
      "Intelegent code suggestions powered by advanced Ai , Now you can complete your code by just one cilck in our wrbsite , This website has one of the best logics modern design .",
    code: `import React from 'react'
    
    function Pricing() {
      return (
        <div>
          
        </div>
      )
    }
    
    export default Pricing
    `,
    imagePosition: "left",
  },
  {
    title: "Automated testing ",
    description:
      "Intelegent code suggestions powered by advanced Ai , Now you can complete your code by just one cilck in our wrbsite , This website has one of the best logics modern design .",
    code: `import React from 'react'
    
    function Pricing() {
      return (
        <div>
          
        </div>
      )
    }
    
    export default Pricing
    `,
    imagePosition: "right",
  },
  {
    title: "Smart dubgging",
    description:
      "Intelegent code suggestions powered by advanced Ai , Now you can complete your code by just one cilck in our wrbsite , This website has one of the best logics modern design .",
    code: `<div class="debug-container">
  <div class="code-editor">
    <pre id="codeBlock">
function add(a, b) {
  return a + b
}

console.log(add(5))
    </pre>
  </div>

  <div class="ai-panel">
    <h3>🧠 Smart Debugging</h3>
    <p id="status">Analyzing code...</p>
    <ul id="issues"></ul>
    <button onclick="fixCode()">Auto Fix</button>
  </div>
</div>

<style>
.debug-container {
  display: flex;
  gap: 20px;
  background: #0f172a;
  padding: 20px;
  border-radius: 12px;
  color: white;
  font-family: monospace;
}

.code-editor {
  flex: 2;
  background: #020617;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #1e293b;
}

.ai-panel {
  flex: 1;
  background: #111827;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #1e293b;
}

.ai-panel h3 {
  color: #38bdf8;
}

button {
  margin-top: 10px;
  padding: 8px 12px;
  background: #38bdf8;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: black;
  font-weight: bold;
}

button:hover {
  background: #0ea5e9;
}
</style>

<script>
const issues = [
  "❌ Missing argument in function call (add)",
  "⚠️ Missing semicolon",
];

const issueList = document.getElementById("issues");
const status = document.getElementById("status");

setTimeout(() => {
  status.textContent = "Issues detected:";
  issues.forEach(issue => {
    let li = document.createElement("li");
    li.textContent = issue;
    issueList.appendChild(li);
  });
}, 1500);

function fixCode() {
  const fixedCode = f"unction add(a, b) {
  return a + b;
}

console.log(add(5, 3));";

  document.getElementById("codeBlock").textContent = fixedCode;
  status.textContent = "✅ Code fixed successfully!";
  issueList.innerHTML = "";

</script>`,
    imagePosition: "left",
  },
];
function Features() {
  return (
    <section
      id="features"
      className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative "
    >
      <div className="max-w-6xl mx-auto ">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 ">
          <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 ">
            <span className="bg-linear-to-b from-white to-gray-300 bg-clip-text text-transparent ">
              Your Complete Developement
            </span>
            <br />
            <span className="bg-linear-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent ">
              Workflow
            </span>
          </h2>
        </div>
        <div className="space-y-16 sm:space-y-20 lg:space-y-32  ">
          {features.map((feature, key) => (
            <div
              key={key}
              className={`flex flex-col lg:grow items-center gap-8 sm:gap-12 ${feature.imagePosition === "right" ? "lg:flex-row-reverse" : "lg:flex-row "}`}
            >
              {/*code section  */}
              <div className="flex-1 w-full ">
                <div className="relative group ">
                  <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl overflow-hidden group-hover:bg-white/20 group-hover:scale-103 duration-300 hover:border-blue-400  ">
                    {/* IDE interface  */}
                    <div className="bg-gray-950 rounded-lg p-3 sm:p-4 font-mono text-xs sm:text-sm ">
                      <div className="flex items-center space-x-1 sm:space-x-2 mb-3 sm:mb-4 ">
                        <div className="flex space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full" />
                          <div className="w-3 h-3 bg-green-500 rounded-full" />
                          <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                        </div>
                        <span className="text-gray-400 ml-2 sm:ml-4 text-xs sm:text-sm ">
                          {feature.title}
                        </span>
                      </div>

                      <div>
                        <SyntaxHighlighter
                          language="javascript"
                          style={nightOwl}
                          customStyle={{
                            margin: 0,
                            padding: "1rem",
                            fontSize: "16px",
                            background: "rgba(59, 130, 246, 0.1)",
                            borderRadius: "8px",
                            lineHeight: "1",
                            border: "1px solid #3c3c3c",
                            maxHeight: "100px",
                            overflow: "hidden",
                          }}
                          wrapLines={true}
                        >
                          {feature.code}
                        </SyntaxHighlighter>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* text section */}
              <div className="flex-1 w-full ">
                <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left ">
                  <h3 className="text-4xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6  text-white  ">{feature.title}</h3>
                  <p className="text-gray-300 text-base text-xl sm:text-lg leading-relaxed ">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
