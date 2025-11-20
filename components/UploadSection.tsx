import React, { useCallback, useState } from 'react';
import { UploadCloud, FileAudio, AlertCircle, Mic, BarChart3 } from 'lucide-react';

interface UploadSectionProps {
  onFileSelected: (file: File) => void;
  isProcessing: boolean;
}

const UploadSection: React.FC<UploadSectionProps> = ({ onFileSelected, isProcessing }) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const validateAndUpload = (file: File) => {
    if (!file.type.startsWith('audio/') && !file.type.startsWith('video/')) {
      setError("Please upload a valid audio or video file.");
      return;
    }
    // Gemini API inline data limit is roughly 20MB. Real apps would use upload API.
    if (file.size > 20 * 1024 * 1024) {
      setError("File size exceeds 20MB limit for this demo.");
      return;
    }
    setError(null);
    onFileSelected(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndUpload(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndUpload(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-12 px-4">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Unlock Sales Intelligence</h1>
        <p className="text-lg text-slate-600">Upload your sales calls to get instant AI coaching, sentiment analysis, and transcripts.</p>
      </div>

      <div 
        className={`relative border-2 border-dashed rounded-2xl p-12 transition-all duration-200 ease-in-out flex flex-col items-center justify-center text-center cursor-pointer bg-white shadow-sm
          ${dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50'}
          ${isProcessing ? 'opacity-50 pointer-events-none' : ''}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input 
          type="file" 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
          onChange={handleChange}
          accept="audio/*,video/*"
          disabled={isProcessing}
        />
        
        <div className="bg-indigo-100 p-4 rounded-full mb-6">
          <UploadCloud className="w-10 h-10 text-indigo-600" />
        </div>
        
        <h3 className="text-xl font-semibold text-slate-900 mb-2">
          {isProcessing ? "Analyzing Call..." : "Click to upload or drag and drop"}
        </h3>
        <p className="text-sm text-slate-500 mb-6">MP3, WAV, M4A (Max 20MB)</p>
        
        {error && (
          <div className="flex items-center text-red-500 text-sm mt-2 bg-red-50 px-3 py-1 rounded-md">
            <AlertCircle className="w-4 h-4 mr-2" />
            {error}
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <div className="bg-blue-50 p-3 rounded-lg mb-4">
            <Mic className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="font-semibold text-slate-900">Speaker Diarization</h4>
          <p className="text-sm text-slate-500 mt-2">Automatically distinguish between salesperson and prospect.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <div className="bg-green-50 p-3 rounded-lg mb-4">
            <BarChart3 className="w-6 h-6 text-green-600" />
          </div>
          <h4 className="font-semibold text-slate-900">Sentiment Tracking</h4>
          <p className="text-sm text-slate-500 mt-2">Visualize engagement levels throughout the entire conversation.</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <div className="bg-purple-50 p-3 rounded-lg mb-4">
            <FileAudio className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="font-semibold text-slate-900">AI Coaching</h4>
          <p className="text-sm text-slate-500 mt-2">Get actionable feedback on strengths and missed opportunities.</p>
        </div>
      </div>
    </div>
  );
};

export default UploadSection;