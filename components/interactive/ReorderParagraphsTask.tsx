
import React, { useState } from 'react';
import { ReorderParagraphsContent } from '../../types';

const ReorderParagraphsTask: React.FC<{ content: ReorderParagraphsContent }> = ({ content }) => {
  // Shuffle initial paragraphs for a real exercise feel
  const [sourceParas, setSourceParas] = useState(() => [...content.paragraphs].sort(() => Math.random() - 0.5));
  const [targetParas, setTargetParas] = useState<string[]>([]);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, item: string) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDropOnTarget = () => {
    if (draggedItem) {
      setTargetParas(prev => [...prev, draggedItem]);
      setSourceParas(prev => prev.filter(p => p !== draggedItem));
      setDraggedItem(null);
    }
  };
  
  const handleDropOnSource = () => {
    if (draggedItem) {
      setSourceParas(prev => [...prev, draggedItem]);
      setTargetParas(prev => prev.filter(p => p !== draggedItem));
      setDraggedItem(null);
    }
  };


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Source Panel */}
      <div 
        className="p-4 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg min-h-[200px] bg-slate-50 dark:bg-slate-800/50"
        onDragOver={handleDragOver}
        onDrop={handleDropOnSource}
      >
        <h4 className="font-semibold mb-2 text-center text-slate-500">Source Options | 选项</h4>
        <div className="space-y-2">
          {sourceParas.map((para, index) => (
            <div
              key={index}
              draggable
              onDragStart={(e) => handleDragStart(e, para)}
              className="p-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded shadow-sm cursor-move"
            >
              {para}
            </div>
          ))}
        </div>
      </div>

      {/* Target Panel */}
      <div 
        className="p-4 border-2 border-dashed border-sky-400 rounded-lg min-h-[200px] bg-sky-50 dark:bg-sky-900/30"
        onDragOver={handleDragOver}
        onDrop={handleDropOnTarget}
      >
        <h4 className="font-semibold mb-2 text-center text-sky-600 dark:text-sky-300">Your Answer | 你的答案</h4>
        <div className="space-y-2">
           {targetParas.map((para, index) => (
            <div
              key={index}
              draggable
              onDragStart={(e) => handleDragStart(e, para)}
              className="p-3 bg-white dark:bg-sky-700/50 border border-sky-200 dark:border-sky-600 rounded shadow-sm cursor-move flex items-center gap-2"
            >
             <span className="font-bold text-sky-600 dark:text-sky-200">{index + 1}.</span> {para}
            </div>
          ))}
           {targetParas.length === 0 && (
            <div className="text-center text-slate-400 dark:text-slate-500 pt-10">Drag items here</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReorderParagraphsTask;
