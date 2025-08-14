import React, { useState } from 'react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import { AudioLines, Pause, Play } from 'lucide-react';
import { useCode } from '../hooks/CodeContext';

const LoadingMessage = () => (
  <div className="flex items-start space-x-4">
    <div className="w-8 h-8 rounded-full flex-shrink-0">
      <img
        className="w-8 h-8 rounded-full opacity-60"
        src="./AIAvatar.png"
        alt="AI Avatar"
      />
    </div>
    <div className="flex-1 space-y-2">
      <div className="flex items-center space-x-2">
        <div className="h-4 w-20 bg-gray-700 rounded animate-pulse"></div>
      </div>
      <div className="space-y-2">
        <div className="h-4 w-3/4 bg-gray-700 rounded animate-pulse"></div>
        <div className="h-4 w-1/2 bg-gray-700 rounded animate-pulse"></div>
      </div>
    </div>
  </div>
);

const CodeChat = () => {
  const { code, setAnalysisHandler } = useCode();
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your AI coding assistant. Paste your code in the editor and click 'Analyze Code' to get started, or ask me specific questions about your code!", isUser: false }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [utterance, setUtterance] = useState(null);

  // Set up the analysis handler when component mounts
  React.useEffect(() => {
    setAnalysisHandler((analysisResult) => {
      setMessages(prev => [...prev, { text: analysisResult, isUser: false }]);
    });
  }, [setAnalysisHandler]);

  // Function to call empathetic code review API
  const sendEmpatheticReview = async (message) => {
    const url = "http://localhost:8000/analyze";
    
    const payload = {
      code_snippet: code || "",
      query: message
    };
    
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json", 
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`);
      }
      const data = await response.json();
      console.log("Code analysis response:", data);
      return data.analysis || "No analysis received.";
    } catch (error) {
      console.error("Error making code analysis request:", error);
      return "Error processing code analysis. Please make sure the backend server is running on localhost:8000.";
    }
  };

  const handleSendMessage = async (message) => {
    setMessages(prev => [...prev, { text: message, isUser: true }]);
    setIsLoading(true);

    try {
      let responseText;
      
      // Check if code exists in the editor
      if (!code || code.trim() === "" || code === "// Upload or Paste your Code here\nfunction example() {\n  console.log(\"Hello, World!\");\n}") {
        responseText = "Please paste your code in the editor first, then I'll help you analyze it!";
      } else {
        // Use empathetic code review API for all queries
        responseText = await sendEmpatheticReview(message);
      }

      setMessages(prev => [...prev, { text: responseText, isUser: false }]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          text: "Sorry, I encountered an error processing your request.",
          isUser: false
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeak = (text) => {
    window.speechSynthesis.cancel();
    const newUtterance = new SpeechSynthesisUtterance(text);
    newUtterance.rate = 1;

    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice =>
      voice.name.toLowerCase().includes("female") || voice.lang.includes("en")
    );
    if (femaleVoice) newUtterance.voice = femaleVoice;

    newUtterance.onstart = () => setIsPlaying(true);
    newUtterance.onend = () => setIsPlaying(false);

    setUtterance(newUtterance);
    window.speechSynthesis.speak(newUtterance);
  };

  const handlePauseResume = () => {
    if (isPlaying) {
      window.speechSynthesis.pause();
    } else if (utterance) {
      window.speechSynthesis.resume();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex flex-col h-full border-gray-800/50">
      {/* Header Controls */}
      <div className="flex flex-row justify-center items-center gap-5 p-3 border-b border-gray-700 w-full">
        <div className="flex items-center px-4 py-2 bg-gray-900/80 border border-blue-900 rounded-full backdrop-blur-sm">
          <span className="text-gray-300 text-sm">Code Editor Connected</span>
        </div>
      </div>

      <div className="flex flex-row gap-1 p-1 pt-3">
        <button
          className="flex items-center gap-1 px-4 py-1.5 bg-blue-900/50 border border-gray-700/50 rounded-full backdrop-blur-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#D9D9D9">
            <path d="M80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H240L80-80Zm126-240h594v-480H160v525l46-45Zm-46 0v-480 480Z" />
          </svg>
          <span className="text-gray-300">Talk to Code</span>
        </button>

        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-1 px-4 py-1.5 bg-gray-900/80 border border-gray-700/50 rounded-full backdrop-blur-sm hover:bg-gray-800/80 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#D9D9D9"
            className="scale-90"
          >
            <path d="M440-280h80v-160h160v-80H520v-160h-80v160H280v80h160v160Zm40 200q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
          </svg>
          <span className="text-gray-300">New</span>
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-invisible">
        {messages.map((message, index) => (
          <ChatMessage
            key={index}
            message={message.text}
            isUser={message.isUser}
          />
        ))}
        {isLoading && <LoadingMessage />}
      </div>

      {/* Input Area */}
      <div className="p-2 w-full">
        <div className="flex flex-row gap-1 items-center w-full">
          <div className="flex-grow">
            <ChatInput onSendMessage={handleSendMessage} />
          </div>

          <div className="flex gap-2 flex-shrink-0 border p-2 border-gray-700 rounded-full">
            <button
              onClick={() => handleSpeak(messages[messages.length - 1]?.text)}
              disabled={isPlaying}
              className="p-1 hover:bg-gray-900 rounded-lg"
            >
              <AudioLines size={20} />
            </button>
            <button
              onClick={handlePauseResume}
              className="p-1 hover:bg-gray-800 rounded-lg"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeChat;