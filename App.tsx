import React, { useState } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import TranscriptViewer from './components/TranscriptViewer';
import SentimentChart from './components/SentimentChart';
import CoachingCard from './components/CoachingCard';
import { analyzeSalesCall } from './services/geminiService';
import { AppState, AnalysisResult } from './types';
import { Loader2, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileAnalysis = async (file: File) => {
    setAppState(AppState.PROCESSING);
    setErrorMsg(null);
    try {
      const result = await analyzeSalesCall(file);
      setAnalysisResult(result);
      setAppState(AppState.DASHBOARD);
    } catch (error) {
      console.error(error);
      setErrorMsg("Failed to analyze the audio. Please try again with a shorter file or check your API key.");
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setAppState(AppState.UPLOAD);
    setAnalysisResult(null);
    setErrorMsg(null);
  };

  // For development/demo purposes, a quick way to see the dashboard
  const loadDemoData = () => {
     const demoData: AnalysisResult = {
       transcript: [
         { speaker: "Salesperson", text: "Hi, this is Sarah from CloudTech. How are you today?", timestamp: "00:05" },
         { speaker: "Prospect", text: "I'm good, but a bit busy. What is this about?", timestamp: "00:10" },
         { speaker: "Salesperson", text: "I understand. I'm calling because I saw your company is expanding, and we help teams scale their infrastructure efficiently.", timestamp: "00:22" },
         { speaker: "Prospect", text: "Oh, interesting. We actually were discussing server costs yesterday.", timestamp: "00:30" },
         { speaker: "Salesperson", text: "That's a common pain point. Our solution typically reduces AWS spend by 20% in the first month. Would that be relevant to you?", timestamp: "00:45" },
         { speaker: "Prospect", text: "Definitely. How does it integrate with our current stack?", timestamp: "00:55" },
         { speaker: "Salesperson", text: "It's API-first, so it plugs right into your existing CI/CD pipeline. No downtime required.", timestamp: "01:10" },
         { speaker: "Prospect", text: "Sounds expensive though.", timestamp: "01:20" },
         { speaker: "Salesperson", text: "We actually have a flexible tier for startups. Plus, the ROI is usually seen within 60 days.", timestamp: "01:35" },
         { speaker: "Prospect", text: "Okay, send me some info. I might be open to a demo next week.", timestamp: "01:45" }
       ],
       sentimentGraph: [
         { timePoint: "00:00", engagementScore: 50, notes: "Start of call" },
         { timePoint: "00:10", engagementScore: 40, notes: "Prospect busy/guarded" },
         { timePoint: "00:22", engagementScore: 60, notes: "Relevance established" },
         { timePoint: "00:30", engagementScore: 75, notes: "Pain point identified" },
         { timePoint: "00:55", engagementScore: 85, notes: "Active questioning" },
         { timePoint: "01:20", engagementScore: 65, notes: "Objection raised (price)" },
         { timePoint: "01:35", engagementScore: 80, notes: "Objection handled well" },
         { timePoint: "01:50", engagementScore: 90, notes: "Commitment to next step" }
       ],
       coachingCard: {
         summary: "Strong opening that quickly pivoted to value when faced with a 'busy' objection. Excellent identification of the prospect's pain point regarding server costs.",
         strengths: [
           "Respected the prospect's time while delivering a hook immediately.",
           "Used specific ROI metrics (20% reduction) to build credibility.",
           "Effectively handled the price objection by focusing on ROI and flexibility."
         ],
         missedOpportunities: [
           "Could have asked more discovery questions about their specific infrastructure before pitching the solution.",
           "Did not confirm the specific decision-making timeline.",
           "Could have locked in a specific time for the demo instead of a vague 'next week'."
         ]
       }
     };
     setAnalysisResult(demoData);
     setAppState(AppState.DASHBOARD);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {appState === AppState.UPLOAD && (
          <div className="flex flex-col items-center">
            <UploadSection onFileSelected={handleFileAnalysis} isProcessing={false} />
            <button 
              onClick={loadDemoData} 
              className="mt-12 text-indigo-600 hover:text-indigo-800 text-sm font-medium hover:underline"
            >
              Don't have a file? View Demo Dashboard
            </button>
          </div>
        )}

        {appState === AppState.PROCESSING && (
           <div className="flex flex-col items-center justify-center h-[60vh]">
             <Loader2 className="w-16 h-16 text-indigo-600 animate-spin mb-6" />
             <h2 className="text-2xl font-semibold text-slate-900 mb-2">Analyzing Call Audio</h2>
             <p className="text-slate-500 max-w-md text-center">
               Gemini is transcribing the audio, tracking sentiment patterns, and generating coaching insights...
             </p>
           </div>
        )}

        {appState === AppState.ERROR && (
          <div className="flex flex-col items-center justify-center h-[50vh]">
            <div className="bg-red-50 p-6 rounded-xl border border-red-100 text-center max-w-md">
              <h3 className="text-lg font-bold text-red-700 mb-2">Analysis Failed</h3>
              <p className="text-red-600 mb-6">{errorMsg}</p>
              <button 
                onClick={handleReset}
                className="bg-white border border-red-200 text-red-700 px-4 py-2 rounded-lg font-medium hover:bg-red-50 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {appState === AppState.DASHBOARD && analysisResult && (
          <div className="animate-fade-in">
            <div className="flex items-center mb-8">
               <button 
                 onClick={handleReset}
                 className="mr-4 p-2 rounded-full hover:bg-slate-200 transition-colors text-slate-500"
               >
                 <ArrowLeft className="w-5 h-5" />
               </button>
               <div>
                 <h1 className="text-2xl font-bold text-slate-900">Call Analysis Report</h1>
                 <p className="text-sm text-slate-500">Processed by Gemini 2.5 Flash</p>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content: Chart & Transcript */}
              <div className="lg:col-span-2 space-y-6">
                <SentimentChart data={analysisResult.sentimentGraph} />
                <TranscriptViewer transcript={analysisResult.transcript} />
              </div>

              {/* Sidebar: Coaching Card */}
              <div className="lg:col-span-1">
                <CoachingCard data={analysisResult.coachingCard} />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;