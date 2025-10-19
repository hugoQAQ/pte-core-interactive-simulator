
import React from 'react';
import { MultipleChoiceContent } from '../../types';
import AudioIcon from '../icons/AudioIcon';

const SelectMissingWordTask: React.FC<{ content: MultipleChoiceContent }> = ({ content }) => {
  return (
    <div>
      <div className="flex items-center gap-3 p-4 mb-4 bg-slate-200 dark:bg-slate-700 rounded-lg">
        <AudioIcon />
        <div>
          <p className="font-semibold">Listen to the audio. At the end, select the option that completes the sentence.</p>
          <p className="text-sm">请听录音。在结尾处，选择能完成句子的选项。</p>
        </div>
      </div>
      <div className="p-4 mb-4 bg-slate-100 dark:bg-slate-900 rounded-md">
        <p className="text-base leading-relaxed">{content.text}</p>
      </div>
      <div className="space-y-3">
        {content.options.map((option, index) => (
          <label key={index} className="flex items-center p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-sky-50 dark:hover:bg-sky-900/50 cursor-pointer transition-colors">
            <input
              type="radio"
              name="select-missing-word-option"
              className="h-5 w-5 mr-3 rounded-full text-sky-600 focus:ring-sky-500 border-slate-400"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default SelectMissingWordTask;
