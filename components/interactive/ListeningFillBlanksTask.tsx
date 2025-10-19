
import React from 'react';
import { TextContent } from '../../types';
import AudioIcon from '../icons/AudioIcon';

const ListeningFillBlanksTask: React.FC<{ content: TextContent }> = ({ content }) => {
  return (
    <div>
      <div className="flex items-center gap-3 p-4 mb-4 bg-slate-200 dark:bg-slate-700 rounded-lg">
        <AudioIcon />
        <div>
          <p className="font-semibold">Listen to the audio and type the missing words.</p>
          <p className="text-sm">请听音频并输入缺失的单词。</p>
        </div>
      </div>
      <div className="text-lg leading-loose p-4 bg-slate-100 dark:bg-slate-900 rounded-md">
        {content.text.split('____').map((part, i, arr) => (
          <React.Fragment key={i}>
            {part}
            {i < arr.length - 1 && (
              <input
                type="text"
                className="inline-block align-bottom w-40 h-8 px-2 mx-1 border-b-2 border-slate-400 bg-transparent focus:outline-none focus:border-sky-500 focus:bg-white dark:focus:bg-slate-800 transition-colors"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ListeningFillBlanksTask;
