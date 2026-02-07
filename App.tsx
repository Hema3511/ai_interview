
import React, { useState, useCallback } from 'react';
import { InterviewContext, InterviewLevel, InteractionMode, Message, FeedbackReport } from './types';
import InterviewForm from './components/InterviewForm';
import ChatInterface from './components/ChatInterface';
import FeedbackReportView from './components/FeedbackReport';
import { InterviewSession } from './services/geminiService';
import { User, ClipboardList, BarChart3, ChevronLeft } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<'setup' | 'interview' | 'report'>('setup');
  const [context, setContext] = useState<InterviewContext | null>(null);
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [history, setHistory] = useState<Message[]>([]);
  const [feedback, setFeedback] = useState<FeedbackReport | null>(null);
  const [loading, setLoading] = useState(false);

  const startInterview = async (newContext: InterviewContext) => {
    setLoading(true);
    setContext(newContext);
    const newSession = new InterviewSession(newContext);
    setSession(newSession);
    
    try {
      const firstMessage = await newSession.start();
      setHistory([{ role: 'model', text: firstMessage }]);
      setAppState('interview');
    } catch (error) {
      alert("Failed to start interview. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  const endInterview = async (finalHistory: Message[]) => {
    setLoading(true);
    setHistory(finalHistory);
    try {
      if (session) {
        const report = await session.getFeedback(finalHistory);
        setFeedback(report);
        setAppState('report');
      }
    } catch (error) {
      alert("Failed to generate feedback report.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setAppState('setup');
    setContext(null);
    setSession(null);
    setHistory([]);
    setFeedback(null);
  };

  return (
    <div className="max-w-5xl mx-auto min-h-screen py-8 px-4 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200/50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg">
            <ClipboardList size={24} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">AceIt <span className="text-indigo-600">AI</span></h1>
        </div>
        
        {appState !== 'setup' && (
          <button 
            onClick={reset}
            className="flex items-center gap-1 text-gray-500 hover:text-indigo-600 transition-colors text-sm font-medium"
          >
            <ChevronLeft size={18} />
            Reset Session
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center">
        {appState === 'setup' && (
          <div className="w-full max-w-2xl">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Configure Your Interview</h2>
              <p className="text-gray-600">Prepare yourself with realistic AI-driven mock interviews.</p>
            </div>
            <InterviewForm onSubmit={startInterview} isLoading={loading} />
          </div>
        )}

        {appState === 'interview' && context && session && (
          <div className="w-full flex-1 flex flex-col">
             <ChatInterface 
              context={context} 
              session={session} 
              initialHistory={history} 
              onFinish={endInterview}
              isLoadingFeedback={loading}
             />
          </div>
        )}

        {appState === 'report' && feedback && (
          <div className="w-full max-w-4xl">
            <FeedbackReportView report={feedback} onRestart={reset} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-8 pt-6 border-t border-gray-200/50 text-center text-sm text-gray-500">
        &copy; 2024 AceIt Virtual Interviewer. Powered by Gemini Pro.
      </footer>
    </div>
  );
};

export default App;
