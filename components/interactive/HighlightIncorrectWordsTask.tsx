
import React, { useState } from 'react';
import { HighlightIncorrectWordsContent } from '../../types';
import AudioIcon from '../icons/AudioIcon';

const HighlightIncorrectWordsTask: React.FC<{ content: HighlightIncorrectWordsContent }> = ({ content }) => {
  const [selectedIndices, setSelectedIndices] = useState<Set<number>>(new Set());
  const words = content.transcript.split(' ');

  const toggleWord = (index: number) => {
    const newSelectedIndices = new Set(selectedIndices);
    if (newSelectedIndices.has(index)) {
      newSelectedIndices.delete(index);
    } else {
      newSelectedIndices.add(index);
    }
    setSelectedIndices(newSelectedIndices);
  };
  
  // Just for example purposes, we show the audio text. In a real scenario, this would be an audio file.
  const audioTextForDisplay = content.audioText || "Audio text would be played here.";

  return (
    <div>
      <div className="flex items-center gap-3 p-4 mb-4 bg-slate-200 dark:bg-slate-700 rounded-lg">
        <AudioIcon />
        <div>
          <p className="font-semibold">Listen to the audio and find the incorrect words in the transcript below.</p>
          <p className="text-sm">请听录音，并在下方文本中找出错误的单词。</p>
          <details className="text-xs mt-1">
            <summary>For Practice: Show Audio Text</summary>
            <p className="mt-1 p-2 bg-slate-100 dark:bg-slate-600 rounded">{audioTextForDisplay}</p>
          </details>
        </div>
      </div>
      <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-md text-lg leading-loose">
        {words.map((word, index) => (
          <span
            key={index}
            onClick={() => toggleWord(index)}
            className={`cursor-pointer rounded p-1 transition-colors duration-150 ${
              selectedIndices.has(index)
                ? 'bg-yellow-300 dark:bg-yellow-600 text-slate-900'
                : 'hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {word}{' '}
          </span>
        ))}
      </div>
    </div>
  );
};

export default HighlightIncorrectWordsTask;
