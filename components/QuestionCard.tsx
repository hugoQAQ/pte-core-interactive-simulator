
import React, { useState } from 'react';
import { Question, QuestionType, TextContent, ImageContent, WritingContent, MultipleChoiceContent, ReadingWritingFillBlanksContent, ReorderParagraphsContent, ReadingFillBlanksContent, HighlightIncorrectWordsContent } from '../types';
import Timer from './common/Timer';
import Tips from './common/Tips';
import SpeakingTask from './interactive/SpeakingTask';
import WritingTask from './interactive/WritingTask';
import ReadingWritingFillBlanks from './interactive/ReadingWritingFillBlanks';
import MultipleChoiceTask from './interactive/MultipleChoiceTask';
import ReorderParagraphsTask from './interactive/ReorderParagraphsTask';
import ReadingFillBlanksTask from './interactive/ReadingFillBlanksTask';
import HighlightIncorrectWordsTask from './interactive/HighlightIncorrectWordsTask';
import SelectMissingWordTask from './interactive/SelectMissingWordTask';
import ListeningFillBlanksTask from './interactive/ListeningFillBlanksTask';

interface QuestionCardProps {
  question: Question;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question }) => {
  const { type, title_en, title_zh, description_en, description_zh, prepTime, answerTime, tips_en, tips_zh, content } = question;

  const renderInteractiveComponent = () => {
    switch (type) {
      case QuestionType.PERSONAL_INTRODUCTION:
      case QuestionType.READ_ALOUD:
      case QuestionType.REPEAT_SENTENCE:
      case QuestionType.DESCRIBE_IMAGE:
      case QuestionType.RESPOND_TO_A_SITUATION:
      case QuestionType.ANSWER_SHORT_QUESTION:
        return <SpeakingTask content={content as TextContent | ImageContent} type={type} />;
      
      case QuestionType.SUMMARIZE_WRITTEN_TEXT:
      case QuestionType.WRITE_EMAIL:
      case QuestionType.SUMMARIZE_SPOKEN_TEXT:
      case QuestionType.WRITE_FROM_DICTATION:
        return <WritingTask content={content as WritingContent} type={type} />;

      case QuestionType.READING_WRITING_FILL_IN_THE_BLANKS:
        return <ReadingWritingFillBlanks content={content as ReadingWritingFillBlanksContent} />;

      case QuestionType.MULTIPLE_CHOICE_MULTIPLE_ANSWERS_R:
      case QuestionType.MULTIPLE_CHOICE_MULTIPLE_ANSWERS_L:
        return <MultipleChoiceTask content={content as MultipleChoiceContent} allowMultiple={true} type={type} />;

      case QuestionType.MULTIPLE_CHOICE_SINGLE_ANSWER_R:
      case QuestionType.MULTIPLE_CHOICE_SINGLE_ANSWER_L:
        return <MultipleChoiceTask content={content as MultipleChoiceContent} allowMultiple={false} type={type} />;
        
      case QuestionType.REORDER_PARAGRAPHS:
        return <ReorderParagraphsTask content={content as ReorderParagraphsContent} />;

      case QuestionType.READING_FILL_IN_THE_BLANKS:
        return <ReadingFillBlanksTask content={content as ReadingFillBlanksContent} />;

      case QuestionType.FILL_IN_THE_BLANKS_L:
        return <ListeningFillBlanksTask content={content as TextContent} />;
        
      case QuestionType.SELECT_MISSING_WORD:
        return <SelectMissingWordTask content={content as MultipleChoiceContent} />;

      case QuestionType.HIGHLIGHT_INCORRECT_WORDS:
        return <HighlightIncorrectWordsTask content={content as HighlightIncorrectWordsContent} />;

      default:
        return <div className="p-4 bg-red-100 text-red-700 rounded-md">Component not implemented yet for type: {type}</div>;
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden mb-8 transition-shadow duration-300 hover:shadow-xl">
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title_en}</h3>
        <p className="text-md text-slate-600 dark:text-slate-300 mb-2">{title_zh}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{description_en}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{description_zh}</p>
        
        <div className="flex flex-wrap gap-4 mb-6">
          <Timer label="Preparation Time" label_zh="准备时间" time={prepTime} />
          <Timer label="Answer Time" label_zh="答题时间" time={answerTime} />
        </div>

        <Tips tips_en={tips_en} tips_zh={tips_zh} />
      </div>
      
      <div className="bg-slate-50 dark:bg-slate-800/50 p-6 border-t border-slate-200 dark:border-slate-700">
        <h4 className="font-semibold text-lg mb-4 text-slate-800 dark:text-slate-200">Exercise | 练习区</h4>
        {renderInteractiveComponent()}
      </div>
    </div>
  );
};

export default QuestionCard;
