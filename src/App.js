// Summary of the project
// 1. User enters HTML/text → stored in inputText.
// 2. User clicks Check Accessibility → triggers checkAccessibility().
// 3. Function calls Google Gemini API with the text and accessibility prompt.
// 4. API responds → response saved in result.

import React, { useState } from "react";
// Import React and useState hook for managing component state

function App() {
  // State variables
  const [inputText, setInputText] = useState(""); // Stores the user’s input text/HTML
  const [result, setResult] = useState(""); // Stores the AI's response (accessibility feedback)
  const [loading, setLoading] = useState(false); // Tracks loading state during API call

  // Function to check accessibility using Google Gemini API
  const checkAccessibility = async () => {
    setLoading(true); // Show "loading" state while waiting for API response
    setResult(""); // Clear previous results

    // 1. Check if the Gemini API key is available in the environment variables
    if (!process.env.REACT_APP_GEMINI_API_KEY) {
      setResult(
        "⚠️ Error: Gemini API key is missing. Please add it to your .env file as REACT_APP_GEMINI_API_KEY and restart the app."
      );
      setLoading(false);
      return; // Exit early if API key is missing
    }

    try {
      // 2. Send request to Google Gemini API
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${process.env.REACT_APP_GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    // Prompt Gemini: check accessibility, suggest alt text, simplify language
                    text: `Check this content for accessibility issues. Suggest alt text if images are missing it, and simplify text for readability if needed:\n\n${inputText}`,
                  },
                ],
              },
            ],
          }),
        }
      );

      // 3. Parse the response from the Gemini API
      const data = await response.json();

      if (data.error) {
        // If Gemini returns an error (e.g., bad key, quota issue)
        setResult(`⚠️ API Error: ${data.error.message}`);
      } else {
        // Otherwise, display Gemini's text response
        const aiMessage =
          data.candidates?.[0]?.content?.parts?.[0]?.text ||
          "No response from Gemini.";
        setResult(aiMessage);
      }
    } catch (error) {
      // 4. Handle network or fetch errors
      console.error("Error:", error);
      setResult(
        "⚠️ Something went wrong. Please check your network or Gemini API key."
      );
    }

    setLoading(false); // Stop loading after response/error
  };

  // JSX (UI rendering)
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      {/* App title */}
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        Accessibility Assistant
      </h1>
      <h2>AI-powered tool for improving web accessibility.</h2>

      {/* Textarea for user input */}
      <textarea
        className="w-full max-w-xl p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        rows="6"
        placeholder="Paste some HTML or text here..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)} // Update state as user types
      />

      {/* Button to trigger accessibility check */}
      <button
        onClick={checkAccessibility}
        disabled={loading} // Disable while loading
        className="mt-4 px-6 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Checking..." : "Check Accessibility"}
      </button>

      {/* Display results */}
      <div className="mt-6 w-full max-w-xl bg-white p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2 text-gray-700">
          Accessibility Suggestions:
        </h2>
        <p className="whitespace-pre-wrap text-gray-800">
          {result || "No results yet."}
        </p>
      </div>
    </div>
  );
}

export default App;
