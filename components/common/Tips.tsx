
import React, { useMemo, useState } from 'react';

interface TipsProps {
  tips_en: string;
  tips_zh: string;
}

const extractTemplates = (text: string): { cleaned: string; templates: string[] } => {
  if (!text) return { cleaned: text, templates: [] };

  const templates: string[] = [];
  let cleaned = text;

  // Extract content within single quotes that follows TEMPLATE/Template/Example markers
  const templatePattern = /(TEMPLATE|Template|Example|模板|示例)[\s\S]*?'([^']+)'/gi;
  let match: RegExpExecArray | null;
  
  while ((match = templatePattern.exec(text)) !== null) {
    if (match[2]) {
      // Clean up the template text
      let templateText = match[2].trim();
      // Fix common issues like missing quotes or incomplete sentences
      if (!templateText.endsWith('.') && !templateText.endsWith('"')) {
        templateText += '.';
      }
      templates.push(templateText);
      cleaned = cleaned.replace(`'${match[2]}'`, '');
    }
  }

  // Clean up extra whitespace and normalize
  cleaned = cleaned.replace(/\s{2,}/g, ' ').trim();
  
  return { cleaned, templates };
};

const Tips: React.FC<TipsProps> = ({ tips_en, tips_zh }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showEn, setShowEn] = useState(true);

  const { strategy_en, strategy_zh, templates_en, templates_zh } = useMemo(() => {
    const en = extractTemplates(tips_en);
    const zh = extractTemplates(tips_zh);
    return {
      strategy_en: en.cleaned,
      strategy_zh: zh.cleaned,
      templates_en: en.templates,
      templates_zh: zh.templates,
    };
  }, [tips_en, tips_zh]);

  const hasTemplates = (showEn ? templates_en : templates_zh).length > 0;
  const currentStrategy = showEn ? strategy_en : strategy_zh;
  const currentTemplates = showEn ? templates_en : templates_zh;

  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm">
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-800 dark:to-slate-700 hover:from-amber-100 hover:to-orange-100 dark:hover:from-slate-700 dark:hover:to-slate-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 dark:focus:ring-amber-400"
      >
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-amber-500 dark:bg-amber-600 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="text-left">
            <span className="font-bold text-slate-800 dark:text-white text-base">Strategy & Templates</span>
            <span className="text-slate-600 dark:text-slate-300 text-sm ml-2">策略与模板</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {/* Language Toggle */}
          <div className="flex rounded-lg overflow-hidden border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800">
            <button
              onClick={(e) => { e.stopPropagation(); setShowEn(true); }}
              className={`px-3 py-1 text-sm font-medium transition-all ${
                showEn 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              EN
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setShowEn(false); }}
              className={`px-3 py-1 text-sm font-medium transition-all ${
                !showEn 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              中文
            </button>
          </div>
          {/* Expand/Collapse Icon */}
          <svg
            className={`h-6 w-6 text-slate-600 dark:text-slate-300 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Content */}
      {isOpen && (
        <div className="bg-white dark:bg-slate-800">
          {/* Strategy Section */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-1 bg-sky-100 dark:bg-sky-900/30 rounded">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-sky-600 dark:text-sky-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="font-bold text-base text-slate-800 dark:text-white">
                {showEn ? 'Strategy' : '策略'}
              </h4>
            </div>
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <div className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentStrategy.split('\n').map((line, idx) => {
                  // Highlight FOCUS, Strategy, and other key sections
                  if (line.includes('FOCUS:') || line.includes('Strategy:')) {
                    return (
                      <div key={idx} className="mb-2">
                        <span className="font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded">
                          {line}
                        </span>
                      </div>
                    );
                  }
                  // Highlight priority markers
                  if (line.includes('⭐') || line.includes('🔴') || line.includes('⚠️')) {
                    return (
                      <div key={idx} className="mb-2 font-semibold text-slate-800 dark:text-slate-200">
                        {line}
                      </div>
                    );
                  }
                  // Regular text
                  return (
                    <p key={idx} className="mb-2">
                      {line}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Templates Section */}
          {hasTemplates && (
            <div className="p-5 bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1 bg-emerald-100 dark:bg-emerald-900/30 rounded">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-600 dark:text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="font-bold text-base text-slate-800 dark:text-white">
                  {showEn ? 'Templates' : '模板'}
                </h4>
              </div>
              <div className="space-y-3">
                {currentTemplates.map((template, idx) => {
                  // Clean up the template text - fix common issues
                  let cleanTemplate = template
                    .replace(/\s+/g, ' ') // Normalize whitespace
                    .replace(/\s+([.,!?])/g, '$1') // Remove space before punctuation
                    .replace(/\[INSERT SPECIFIC LINE:\s*/g, '[INSERT SPECIFIC LINE: ') // Fix spacing
                      .replace(/\s*\]/g, ']') // Remove space before closing bracket
                    .trim();
                  
                  // Fix common typos
                  cleanTemplate = cleanTemplate
                    .replace(/\bit s\b/g, "it's")
                    .replace(/\bm sick\b/g, "I'm sick")
                    .replace(/\bItl\]/g, "etc.")
                    .replace(/s already/g, "It's already");

                  return (
                    <div key={idx} className="relative group">
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(cleanTemplate);
                          }}
                          className="p-1.5 bg-white dark:bg-slate-700 rounded-md shadow-sm hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors"
                          title="Copy template"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-600 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </button>
                      </div>
                      <div className="p-4 bg-white dark:bg-slate-900/60 rounded-lg border-2 border-emerald-200 dark:border-emerald-800 shadow-sm">
                        <div className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-mono whitespace-pre-wrap">
                          {cleanTemplate}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Tips;
