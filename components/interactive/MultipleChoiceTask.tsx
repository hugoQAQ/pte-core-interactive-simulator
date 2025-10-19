
import React from 'react';
import { MultipleChoiceContent, QuestionType } from '../../types';
import AudioIcon from '../icons/AudioIcon';

interface MultipleChoiceTaskProps {
  content: MultipleChoiceContent;
  allowMultiple: boolean;
  type: QuestionType;
}

const MultipleChoiceTask: React.FC<MultipleChoiceTaskProps> = ({ content, allowMultiple, type }) => {
    const isListeningTask = [
        QuestionType.MULTIPLE_CHOICE_MULTIPLE_ANSWERS_L,
        QuestionType.MULTIPLE_CHOICE_SINGLE_ANSWER_L,
    ].includes(type);

  return (
    <div>
      {isListeningTask && (
         <div className="flex items-center gap-3 p-4 mb-4 bg-slate-200 dark:bg-slate-700 rounded-lg">
          <AudioIcon />
          <div>
            <p className="font-semibold">Listen to the audio prompt before answering.</p>
            <p className="text-sm">回答前请先听音频提示。</p>
          </div>
        </div>
      )}
      {content.passage && (
        <div className="p-4 mb-4 bg-slate-100 dark:bg-slate-900 rounded-md">
          <p className="text-base leading-relaxed">{content.passage}</p>
        </div>
      )}
      <p className="font-semibold mb-4">{content.question}</p>
      <div className="space-y-3">
        {content.options.map((option, index) => (
          <label key={index} className="flex items-center p-3 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-sky-50 dark:hover:bg-sky-900/50 cursor-pointer transition-colors">
            <input
              type={allowMultiple ? 'checkbox' : 'radio'}
              name="multiple-choice-option"
              className={`h-5 w-5 mr-3 ${allowMultiple ? 'rounded' : 'rounded-full'} text-sky-600 focus:ring-sky-500 border-slate-400`}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default MultipleChoiceTask;
