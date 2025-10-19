
import React from 'react';

interface TimerProps {
  label: string;
  label_zh: string;
  time: number;
}

const formatTime = (seconds: number): string => {
  if (seconds === 0) return "N/A";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (minutes > 0) {
    return `${minutes} min ${remainingSeconds > 0 ? `${remainingSeconds} sec` : ''}`.trim();
  }
  return `${seconds} sec`;
};

const Timer: React.FC<TimerProps> = ({ label, label_zh, time }) => {
  return (
    <div className="flex items-center gap-2 p-2 rounded-md bg-sky-100 dark:bg-sky-900/50">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-sky-500 dark:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <div>
        <span className="font-semibold text-sm text-sky-800 dark:text-sky-200">{label} / {label_zh}</span>
        <p className="text-xs text-sky-600 dark:text-sky-300">{formatTime(time)}</p>
      </div>
    </div>
  );
};

export default Timer;
