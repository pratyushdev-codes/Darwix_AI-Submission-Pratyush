"use client"

import { createContext, useState, useContext, useEffect } from "react"

const CodeContext = createContext()

export function CodeProvider({ children }) {
  const [code, setCode] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisCallback, setAnalysisCallback] = useState(null)
  const defaultCode = `// Upload or Paste your Code here
function example() {
  console.log("Hello, World!");
}`

  // Improved updateCode function that ensures state update
  const updateCode = (newCode) => {
    if (newCode && typeof newCode === 'string' && newCode.trim() !== '') {
      console.log("Updating code:", newCode.substring(0, 50) + "..."); // Log for debugging
      setCode(newCode);
    } else {
      console.warn("Invalid code update attempted");
    }
  };

  // Function to trigger code analysis
  const triggerCodeAnalysis = async () => {
    if (!code || code.trim() === "" || code === defaultCode) {
      return "Please paste your code in the editor first, then I'll help you analyze it!";
    }

    setIsAnalyzing(true);
    
    try {
      const url = "http://localhost:8000/analyze";
      const payload = {
        code_snippet: code,
        query: "Please analyze this code and provide feedback on its structure, potential improvements, and best practices."
      };
      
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
      const result = data.analysis || "No analysis received.";
      
      // Call the callback if it exists
      if (analysisCallback) {
        analysisCallback(result);
      }
      
      return result;
    } catch (error) {
      console.error("Error making code analysis request:", error);
      const errorMessage = "Error processing code analysis. Please make sure the backend server is running on localhost:8000.";
      
      // Call the callback with error message
      if (analysisCallback) {
        analysisCallback(errorMessage);
      }
      
      return errorMessage;
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Function to set the analysis callback
  const setAnalysisHandler = (callback) => {
    setAnalysisCallback(() => callback);
  };

  return (
    <CodeContext.Provider value={{ 
      code, 
      setCode, 
      updateCode, 
      defaultCode,
      triggerCodeAnalysis,
      isAnalyzing,
      setAnalysisHandler
    }}>
      {children}
    </CodeContext.Provider>
  )
}

export function useCode() {
  const context = useContext(CodeContext);
  if (!context) {
    throw new Error("useCode must be used within a CodeProvider");
  }
  return context;
}