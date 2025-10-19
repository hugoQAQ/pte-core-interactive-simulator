
import React, { useState, useEffect } from 'react';
import { TextContent, ImageContent, QuestionType } from '../../types';
import MicIcon from '../icons/MicIcon';
import AudioIcon from '../icons/AudioIcon';

interface SpeakingTaskProps {
  content: TextContent | ImageContent;
  type: QuestionType;
}

const SpeakingTask: React.FC<SpeakingTaskProps> = ({ content, type }) => {
  const [micStatus, setMicStatus] = useState<'idle' | 'requesting' | 'granted' | 'denied'>('idle');
  
  const isAudioPrompt = [
    QuestionType.REPEAT_SENTENCE,
    QuestionType.RESPOND_TO_A_SITUATION,
    QuestionType.ANSWER_SHORT_QUESTION
  ].includes(type);

  useEffect(() => {
    // Check for permission status on mount silently if possible
    navigator.permissions.query({ name: 'microphone' as PermissionName }).then((permissionStatus) => {
      setMicStatus(permissionStatus.state as 'granted' | 'denied');
    });
  }, []);

  const requestMicrophone = async () => {
    setMicStatus('requesting');
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicStatus('granted');
    } catch (err) {
      setMicStatus('denied');
      console.error("Microphone access denied", err);
    }
  };

  const renderContent = () => {
    if (isAudioPrompt) {
        return (
            <div className="flex items-center justify-center p-8 bg-slate-200 dark:bg-slate-700 rounded-lg">
                <div className="text-center text-slate-600 dark:text-slate-300">
                    <AudioIcon />
                    <p className="mt-2 font-semibold">An audio prompt will be played.</p>
                    <p className="text-sm">音频提示将会播放。</p>
                </div>
            </div>
        );
    }
    if ('imageUrl' in content) {
      return <img src={content.imageUrl} alt="Describe this image" className="rounded-lg shadow-md max-w-full mx-auto" />;
    }
    if ('text' in content && content.text) {
      return <p className="text-lg leading-relaxed p-4 bg-slate-100 dark:bg-slate-900 rounded-md">{content.text}</p>;
    }
    return null;
  };

  return (
    <div>
      <div className="mb-6">{renderContent()}</div>
      <div className="mt-4 p-4 border-t-2 border-dashed border-slate-300 dark:border-slate-600">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <MicIcon />
          <div className="flex-grow text-center sm:text-left">
            <h5 className="font-semibold">Speaking Practice Area</h5>
            <p className="text-sm text-slate-600 dark:text-slate-400">Use your microphone to practice your response.</p>
          </div>
          {micStatus !== 'granted' && (
             <button
                onClick={requestMicrophone}
                disabled={micStatus === 'requesting'}
                className="px-4 py-2 bg-sky-500 text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-opacity-75 disabled:bg-slate-400 disabled:cursor-not-allowed"
             >
                {micStatus === 'requesting' ? 'Requesting...' : 'Enable Microphone'}
            </button>
          )}
          {micStatus === 'granted' && (
             <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Microphone Enabled</span>
            </div>
          )}
        </div>
        {micStatus === 'denied' && <p className="text-xs text-red-500 mt-2 text-center sm:text-left">Microphone access was denied. Please enable it in your browser settings to practice.</p>}
      </div>
    </div>
  );
};

export default SpeakingTask;
