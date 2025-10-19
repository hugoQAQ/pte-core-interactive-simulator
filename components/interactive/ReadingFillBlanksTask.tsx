
import React, { useState } from 'react';
import { ReadingFillBlanksContent } from '../../types';

const ReadingFillBlanksTask: React.FC<{ content: ReadingFillBlanksContent }> = ({ content }) => {
  const blankCount = (content.passage.match(/___/g) || []).length;
  const [answers, setAnswers] = useState<Array<string | null>>(Array(blankCount).fill(null));
  const [wordBank, setWordBank] = useState<string[]>(content.wordBank);
  const [draggedWord, setDraggedWord] = useState<string | null>(null);

  const handleDragStart = (word: string) => {
    setDraggedWord(word);
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLSpanElement>) => {
    e.preventDefault();
    e.currentTarget.classList.add('bg-sky-200', 'dark:bg-sky-700');
  };

  const handleDragLeave = (e: React.DragEvent<HTMLSpanElement>) => {
    e.currentTarget.classList.remove('bg-sky-200', 'dark:bg-sky-700');
  };

  const handleDrop = (index: number) => {
    if (draggedWord) {
      const currentAnswer = answers[index];
      const newAnswers = [...answers];
      newAnswers[index] = draggedWord;
      setAnswers(newAnswers);

      const newWordBank = wordBank.filter(w => w !== draggedWord);
      if (currentAnswer) {
        newWordBank.push(currentAnswer);
      }
      setWordBank(newWordBank);
      setDraggedWord(null);
    }
  };

  let blankIndex = -1;

  return (
    <div>
      <div className="mb-6 p-4 border border-slate-200 dark:border-slate-700 rounded-lg flex flex-wrap gap-3 justify-center">
        {wordBank.map((word, index) => (
          <div
            key={index}
            draggable
            onDragStart={() => handleDragStart(word)}
            className="px-3 py-1 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-full shadow-sm cursor-move"
          >
            {word}
          </div>
        ))}
      </div>
      <div className="text-lg leading-loose p-4 bg-slate-100 dark:bg-slate-900 rounded-md">
        {content.passage.split('___').map((part, i, arr) => {
          if (i < arr.length - 1) {
            blankIndex++;
            const currentIndex = blankIndex;
            return (
              <React.Fragment key={i}>
                {part}
                <span
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={() => {
                    handleDrop(currentIndex)
                    document.querySelectorAll('.bg-sky-200').forEach(el => el.classList.remove('bg-sky-200', 'dark:bg-sky-700'))
                  }}
                  className="inline-block align-bottom w-32 h-8 px-2 py-1 mx-1 border-b-2 border-slate-400 text-center text-sky-700 dark:text-sky-300 font-semibold transition-colors duration-200"
                >
                  {answers[currentIndex]}
                </span>
              </React.Fragment>
            );
          }
          return part;
        })}
      </div>
    </div>
  );
};

export default ReadingFillBlanksTask;
