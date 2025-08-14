import React, { useState } from 'react';
import { Download, Copy, Trash2 } from 'lucide-react';
import { useCode } from '../hooks/CodeContext';

const EditorToolbar = () => {
  const [selectedButton, setSelectedButton] = useState('Code');
  const { code, setCode, defaultCode } = useCode();

  const getButtonClasses = (button) => {
    const isActive = selectedButton === button;
    return `flex items-center gap-2 px-3 rounded-xl transition-colors duration-200 ${
      isActive ? 'bg-[#0F1A23] text-[#2995E5]' : 'hover:bg-gray-800/50 text-gray-300'
    }`;
  };

  const handleDownload = () => {
    const blob = new Blob([code || ""], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'code.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code || "");
      setSelectedButton('Copy');
      // Reset selection after a short delay
      setTimeout(() => setSelectedButton('Code'), 1000);
    } catch (err) {
      console.error('Failed to copy code: ', err);
    }
  };

  const handleClear = () => {
    setCode(defaultCode);
  };

  return (
    <div className="flex items-center justify-between px-4 py-3 glass-container bg-[#171717] border-b border-gray-800/50">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 py-1.5 px-3 bg-[#0A0A0A] rounded-full">
          <button
            className={getButtonClasses('Code')}
            onClick={() => setSelectedButton('Code')}
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="24px" fill="currentColor">
              <path d="M600-40q-33 0-56.5-23.5T520-120q0-23 11-41t29-29v-221q-18-11-29-28.5T520-480q0-33 23.5-56.5T600-560q33 0 56.5 23.5T680-480q0 23-11 40.5T640-411v115l160-53v-62q-18-11-29-28.5T760-480q0-33 23.5-56.5T840-560q33 0 56.5 23.5T920-480q0 23-11 40.5T880-411v119l-240 80v22q18 11 29 29t11 41q0 33-23.5 56.5T600-40ZM160-160v-560 560Zm0 0q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h240l80 80h320q33 0 56.5 23.5T880-640H447l-80-80H160v480h280v80H160Z" />
            </svg>
            <span>Code</span>
          </button>
          <button
            className={getButtonClasses('Download')}
            onClick={() => {
              setSelectedButton('Download');
              handleDownload();
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="24px" fill="#D9D9D9">
              <path d="M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z"/>
            </svg>
            <span>Download</span>
          </button>
          <button
            className={getButtonClasses('Copy')}
            onClick={handleCopy}
          >
            <Copy className="w-4 h-4" />
            <span>Copy</span>
          </button>
        </div>


      </div>

      <button
        onClick={handleClear}
        className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-gray-800/50 transition-colors duration-200 text-red-400 hover:text-red-300"
      >
        <Trash2 className="w-4 h-4" />
        <span>Clear</span>
      </button>
    </div>
  );
};

export default EditorToolbar;