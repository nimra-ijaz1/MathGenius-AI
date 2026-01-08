
import React from 'react';
import { MathSolution } from '../types';

interface SolutionCardProps {
  solution: MathSolution;
}

const SolutionCard: React.FC<SolutionCardProps> = ({ solution }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Overview Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold uppercase tracking-wider">
            {solution.problemType}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            solution.difficulty === 'Easy' ? 'bg-green-50 text-green-600' :
            solution.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-600' :
            'bg-red-50 text-red-600'
          }`}>
            {solution.difficulty}
          </span>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Problem Solved</h2>
        <p className="text-gray-600 leading-relaxed">{solution.summary}</p>
      </div>

      {/* Steps List */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-gray-700 px-2 flex items-center gap-2">
          <i className="fa-solid fa-list-check text-indigo-500"></i>
          Step-by-Step Solution
        </h3>
        
        {solution.steps.map((step, index) => (
          <div key={index} className="flex gap-4 group">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm border-2 border-white shadow-sm shrink-0">
                {index + 1}
              </div>
              {index !== solution.steps.length - 1 && (
                <div className="w-0.5 h-full bg-indigo-50 group-hover:bg-indigo-100 transition-colors"></div>
              )}
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex-1 mb-4 hover:border-indigo-200 transition-all duration-300">
              <h4 className="font-semibold text-gray-800 mb-1">{step.title}</h4>
              <p className="text-gray-600 text-sm mb-3">{step.explanation}</p>
              {step.expression && (
                <div className="bg-slate-50 p-3 rounded-lg font-mono text-indigo-700 border border-slate-100 overflow-x-auto">
                  {step.expression}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Final Answer */}
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 shadow-xl text-white">
        <h3 className="text-indigo-100 text-sm font-semibold uppercase tracking-widest mb-2">Final Answer</h3>
        <div className="text-3xl font-bold font-mono tracking-tight break-words">
          {solution.finalAnswer}
        </div>
      </div>
    </div>
  );
};

export default SolutionCard;
