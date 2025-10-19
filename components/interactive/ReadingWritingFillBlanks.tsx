
import React from 'react';
import { ReadingWritingFillBlanksContent } from '../../types';

const ReadingWritingFillBlanks: React.FC<{ content: ReadingWritingFillBlanksContent }> = ({ content }) => {
  const parts = content.passage.split(/(\[\[.*?\]\])/g).filter(part => part);

  return (
    <div className="text-lg leading-loose">
      {parts.map((part, index) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          const options = part.slice(2, -2).split(', ');
          return (
            <select key={index} className="inline-block mx-1 p-1 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 font-semibold focus:ring-2 focus:ring-sky-500">
              <option value="">Select...</option>
              {options.map((option, optIndex) => (
                <option key={optIndex} value={option}>{option}</option>
              ))}
            </select>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </div>
  );
};

export default ReadingWritingFillBlanks;
