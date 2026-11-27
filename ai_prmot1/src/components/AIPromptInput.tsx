import React, { useState } from 'react';
import { Search, Sparkles, X } from 'lucide-react';

interface AIPromptInputProps {
  onPromptSubmit: (prompt: string) => void;
  isLoading?: boolean;
}

const samplePrompts = [
  "Show me top 10 candidates with Python skills",
  "Find candidates from IIT colleges with score above 500",
  "Show CSE students with JavaScript and React skills",
  "Find candidates with A+ GEST band from 2026 batch",
  "Show candidates with coding score above 300"
];

export const AIPromptInput: React.FC<AIPromptInputProps> = ({ onPromptSubmit, isLoading = false }) => {
  const [prompt, setPrompt] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onPromptSubmit(prompt.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion);
    setShowSuggestions(false);
    onPromptSubmit(suggestion);
  };

  const clearPrompt = () => {
    setPrompt('');
    setShowSuggestions(false);
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Sparkles className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-500 h-5 w-5" />
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Ask AI to filter candidates (e.g., 'Show me Python developers with score above 400')"
            className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white shadow-sm"
            disabled={isLoading}
          />
          {prompt && (
            <button
              type="button"
              onClick={clearPrompt}
              className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-purple-600 text-white p-1.5 rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>
      </form>

      {showSuggestions && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
          <div className="p-3 border-b border-gray-100">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Try these examples:</h4>
          </div>
          {samplePrompts.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="w-full text-left px-3 py-2 hover:bg-gray-50 text-sm text-gray-700 transition-colors duration-150"
            >
              <Sparkles className="inline h-3 w-3 text-purple-400 mr-2" />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};