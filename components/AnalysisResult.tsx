
import React from 'react';

// A simple markdown-to-html renderer
const SimpleMarkdown: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');
  const elements = lines.map((line, index) => {
    if (line.startsWith('## ')) {
      return <h2 key={index} className="text-2xl font-bold mt-4 mb-2 text-cyan-300">{line.substring(3)}</h2>;
    }
    if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={index} className="my-1"><strong className="text-slate-100">{line.substring(2, line.length - 2)}</strong></p>;
    }
    if (line.startsWith('- ')) {
      return <li key={index} className="ml-6 list-disc">{line.substring(2)}</li>;
    }
    if (line.trim() === '') {
        return <br key={index} />;
    }
    return <p key={index} className="my-1">{line}</p>;
  });
  
  return <>{elements}</>;
};


interface AnalysisResultProps {
  result: string;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({ result }) => {
  return (
    <div className="w-full bg-slate-900/50 rounded-lg p-6 border border-slate-700">
      <h2 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Property Analysis</h2>
      <div className="prose prose-invert max-w-none text-slate-300 space-y-4">
         <SimpleMarkdown text={result} />
      </div>
    </div>
  );
};
