import React, { useState } from 'react';
import CodeChat from '../components/CodeChat';
import CodeEditor from '../components/CodeEditor';
import { Terminal, ShieldAlert } from 'lucide-react';
import logo from '../../public/images/supermemoryailogo.svg';
import backgroundImage from '../../public/images/3.jpg';

function TalktoCode() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-screen bg-cover bg-no-repeat hidden lg:block">
      <div className="flex flex-col lg:flex-row h-screen text-gray-100 p-4 lg:p-8 gap-3">
        {/* Left Section - Chat */}
        <div className="w-1/3 flex flex-col gap-4 h-full relative">
          <div className="relative">
            <p
              className="text-4xl px-3 shadow-lg flex items-center"
              style={{
                background: "linear-gradient(to bottom, #6b7280, #a2a2a2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Code Analysis <ShieldAlert className="w-6 h-6 text-gray-400 ml-2" />
            </p>
            {isHovered && (
              <div className="absolute left-0 top-full mt-2 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg z-50 w-[300px]">
                <p>Paste your code in the editor and ask questions about it!</p>
              </div>
            )}
          </div>

          {/* Chat Section */}
          <div className="h-full rounded-2xl overflow-hidden shadow-xl backdrop-blur-sm bg-black border border-gray-700/50">
            <div className="h-full flex flex-col">
              <div className="bg-gradient-to-b from-black to-gray-900 border-gray-800/50 opacity-85 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
                <CodeChat />
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Code & Header */}
        <div className="flex-1 bg-cover bg-center flex flex-col space-y-6 rounded-3xl p-3" style={{ backgroundImage: `url(${backgroundImage})` }}>
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-6xl font-light text-transparent bg-gradient-to-r from-[#3398DB] via-[#DDE6E8] to-[#DDE6E8] bg-clip-text">
              Chat with Your Codebase.
            </h1>
            <p className="text-gray-300 text-base lg:text-lg">
              Deeply integrated, context-aware AI assistance.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-4">
                {/* Talk to Code Badge */}
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-900/80 border border-gray-700/50 rounded-full backdrop-blur-sm">
                  <img src={logo} alt="Logo" className="h-5" />
                  <span className="text-gray-300">/</span>
                  <Terminal size={18} className="text-blue-400" />
                  <span className="text-gray-300">Talk to Code</span>
                </div>

                {/* Date Badge */}
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-900/80 border border-gray-700/50 rounded-full backdrop-blur-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="24px"
                    viewBox="0 -960 960 960"
                    width="24px"
                    fill="#D9D9D9"
                  >
                    <path d="M580-240q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z" />
                  </svg>
                  <span className="text-gray-300">
                    {new Date().toLocaleString('en-GB', { day: 'numeric', month: 'long' })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Code Editor */}
          <CodeEditor />
        </div>
      </div>
    </div>
  );
}

export default TalktoCode;