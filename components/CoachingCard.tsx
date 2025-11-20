import React from 'react';
import { CheckCircle, AlertTriangle, Award } from 'lucide-react';
import { CoachingCardData } from '../types';

interface CoachingCardProps {
  data: CoachingCardData;
}

const CoachingCard: React.FC<CoachingCardProps> = ({ data }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="flex items-center space-x-3 mb-2">
          <div className="bg-white/20 p-1.5 rounded-lg">
            <Award className="w-5 h-5 text-yellow-400" />
          </div>
          <h3 className="font-bold text-lg">AI Coaching Card</h3>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed opacity-90">
          {data.summary}
        </p>
      </div>

      <div className="p-6 flex flex-col gap-6 flex-1 overflow-y-auto">
        <div>
          <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center">
            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
            What Went Well
          </h4>
          <ul className="space-y-3">
            {data.strengths.map((point, idx) => (
              <li key={idx} className="flex items-start text-sm text-slate-700 bg-green-50 p-3 rounded-lg border border-green-100">
                <span className="font-medium mr-2 text-green-700">{idx + 1}.</span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center">
            <AlertTriangle className="w-4 h-4 text-amber-500 mr-2" />
            Missed Opportunities
          </h4>
          <ul className="space-y-3">
            {data.missedOpportunities.map((point, idx) => (
              <li key={idx} className="flex items-start text-sm text-slate-700 bg-amber-50 p-3 rounded-lg border border-amber-100">
                <span className="font-medium mr-2 text-amber-700">{idx + 1}.</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CoachingCard;