
import React, { useState } from 'react';
import { WritingContent, QuestionType } from '../../types';
import AudioIcon from '../icons/AudioIcon';

interface WritingTaskProps {
  content: WritingContent;
  type: QuestionType;
}

const WritingTask: React.FC<WritingTaskProps> = ({ content, type }) => {
  const [text, setText] = useState('');
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  const isAudioPrompt = [
    QuestionType.SUMMARIZE_SPOKEN_TEXT,
    QuestionType.WRITE_FROM_DICTATION,
  ].includes(type);

  return (
    <div>
      {isAudioPrompt && (
        <div className="flex items-center gap-3 p-4 mb-4 bg-slate-200 dark:bg-slate-700 rounded-lg">
          <AudioIcon />
          <div>
            <p className="font-semibold">Listen to the audio prompt.</p>
            <p className="text-sm">请听音频提示。</p>
          </div>
        </div>
      )}
      {content.text && (
        <div className="p-4 mb-4 bg-slate-100 dark:bg-slate-900 rounded-md">
          <p className="text-base leading-relaxed whitespace-pre-wrap">{content.text}</p>
        </div>
      )}
      <textarea
        className="w-full h-48 p-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white dark:bg-slate-900 transition-shadow duration-200"
        placeholder="Start writing your response here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="text-right text-sm mt-2 font-medium text-slate-500 dark:text-slate-400">
        Word Count: {wordCount}
        {content.wordLimit && ` / ${content.wordLimit}`}
      </div>
    </div>
  );
};

export default WritingTask;
