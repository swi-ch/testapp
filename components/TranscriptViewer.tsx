import React from 'react';
import { TranscriptEntry } from '../types';
import { User, UserCheck } from 'lucide-react';

interface TranscriptViewerProps {
  transcript: TranscriptEntry[];
}

const TranscriptViewer: React.FC<TranscriptViewerProps> = ({ transcript }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-[600px]">
      <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
        <h3 className="font-semibold text-slate-900">Call Transcript</h3>
        <span className="text-xs font-medium px-2 py-1 bg-slate-200 text-slate-600 rounded-md">{transcript.length} turns</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {transcript.map((entry, index) => {
          // Simple heuristic: assume 'salesperson' mentions map to the right, others to the left
          // Or just color code them differently. Let's stick to a standard chat layout.
          const isSalesperson = entry.speaker.toLowerCase().includes('sales');
          
          return (
            <div key={index} className={`flex flex-col ${isSalesperson ? 'items-end' : 'items-start'}`}>
              <div className="flex items-center mb-1 space-x-2">
                 {!isSalesperson && <span className="text-xs font-medium text-slate-500">{entry.speaker}</span>}
                 <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{entry.timestamp}</span>
                 {isSalesperson && <span className="text-xs font-medium text-slate-500 text-indigo-600">You</span>}
              </div>
              
              <div className={`flex max-w-[85%] ${isSalesperson ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center mt-1
                  ${isSalesperson ? 'bg-indigo-100 text-indigo-600 ml-3' : 'bg-slate-200 text-slate-600 mr-3'}`}>
                  {isSalesperson ? <UserCheck size={16} /> : <User size={16} />}
                </div>
                
                <div className={`p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm
                  ${isSalesperson 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'
                  }`}>
                  {entry.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TranscriptViewer;