
import React from 'react';
import { PTE_CORE_QUESTIONS, QuestionSection } from './constants/questions';
import QuestionCard from './components/QuestionCard';

const App: React.FC = () => {
  const renderSection = (section: QuestionSection) => {
    const questionsInSection = PTE_CORE_QUESTIONS.filter(q => q.section === section);
    return (
      <div key={section} className="mb-12">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mb-6 pb-2 border-b-2 border-sky-500">
          {section}
        </h2>
        {questionsInSection.map((question, index) => (
          <QuestionCard key={`${section}-${index}`} question={question} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen text-slate-700 dark:text-slate-300 font-sans">
      <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-sky-600 dark:text-sky-400">
            PTE Core Interactive Practice Simulator
          </h1>
          <p className="text-sm sm:text-base mt-1">PTE Core 全题型交互式模拟练习</p>
        </div>
      </header>
      <main className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
        {renderSection(QuestionSection.SPEAKING_WRITING)}
        {renderSection(QuestionSection.READING)}
        {renderSection(QuestionSection.LISTENING)}
      </main>
      <footer className="text-center py-6 text-sm text-slate-500 dark:text-slate-400">
        <p>&copy; 2024 PTE Core Simulator. For educational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
