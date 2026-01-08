
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-md border-b border-gray-200 py-4 px-6 mb-6">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 text-white p-2 rounded-lg shadow-lg shadow-indigo-200">
            <i className="fa-solid fa-calculator text-xl"></i>
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
            MathLens AI
          </h1>
        </div>
        <div className="text-sm font-medium text-gray-500 hidden sm:block">
          Powered by Gemini 3
        </div>
      </div>
    </header>
  );
};

export default Header;
