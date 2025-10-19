
export enum QuestionSection {
  SPEAKING_WRITING = 'Speaking & Writing | 口语 & 写作',
  READING = 'Reading | 阅读',
  LISTENING = 'Listening | 听力',
}

export enum QuestionType {
  // Speaking & Writing
  PERSONAL_INTRODUCTION = 'Personal Introduction',
  READ_ALOUD = 'Read Aloud',
  REPEAT_SENTENCE = 'Repeat Sentence',
  DESCRIBE_IMAGE = 'Describe Image',
  RESPOND_TO_A_SITUATION = 'Respond to a Situation',
  ANSWER_SHORT_QUESTION = 'Answer Short Question',
  SUMMARIZE_WRITTEN_TEXT = 'Summarize Written Text',
  WRITE_EMAIL = 'Write Email',
  // Reading
  READING_WRITING_FILL_IN_THE_BLANKS = 'Reading & Writing: Fill in the Blanks',
  MULTIPLE_CHOICE_MULTIPLE_ANSWERS_R = 'Multiple Choice, Multiple Answers (Reading)',
  REORDER_PARAGRAPHS = 'Re-order Paragraphs',
  READING_FILL_IN_THE_BLANKS = 'Reading: Fill in the Blanks',
  MULTIPLE_CHOICE_SINGLE_ANSWER_R = 'Multiple Choice, Single Answer (Reading)',
  // Listening
  SUMMARIZE_SPOKEN_TEXT = 'Summarize Spoken Text',
  MULTIPLE_CHOICE_MULTIPLE_ANSWERS_L = 'Multiple Choice, Multiple Answers (Listening)',
  FILL_IN_THE_BLANKS_L = 'Fill in the Blanks (Listening)',
  MULTIPLE_CHOICE_SINGLE_ANSWER_L = 'Multiple Choice, Single Answer (Listening)',
  SELECT_MISSING_WORD = 'Select Missing Word',
  HIGHLIGHT_INCORRECT_WORDS = 'Highlight Incorrect Words',
  WRITE_FROM_DICTATION = 'Write from Dictation',
}

interface BaseQuestion {
  section: QuestionSection;
  type: QuestionType;
  title_en: string;
  title_zh: string;
  description_en: string;
  description_zh: string;
  prepTime: number; // in seconds
  answerTime: number; // in seconds
  tips_en: string;
  tips_zh: string;
}

export interface TextContent {
  text: string;
}

export interface ImageContent {
  imageUrl: string;
}

export interface WritingContent extends TextContent {
  wordLimit?: number;
}

export interface MultipleChoiceContent {
  passage?: string;
  question: string;
  options: string[];
  correctAnswers: number[];
}

export interface ReadingWritingFillBlanksContent {
  passage: string; // Passage with placeholders like [[option1, option2]]
}

export interface ReorderParagraphsContent {
  paragraphs: string[];
}

export interface ReadingFillBlanksContent {
  passage: string; // Passage with ___ placeholders
  wordBank: string[];
}

export interface HighlightIncorrectWordsContent {
  transcript: string;
  audioText: string;
}

export type Question = BaseQuestion & {
  content: 
    | TextContent 
    | ImageContent
    | WritingContent
    | MultipleChoiceContent
    | ReadingWritingFillBlanksContent
    | ReorderParagraphsContent
    | ReadingFillBlanksContent
    | HighlightIncorrectWordsContent
    | {}; // For simple audio prompt questions
};
