
import React from 'react';
import { CaseStudy } from '../types';
import { ArrowUpRight, CheckCircle } from 'lucide-react';

interface CaseStudyCardProps {
  study: CaseStudy;
}

const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ study }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={study.image} 
          alt={study.company} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {study.tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold text-slate-900 rounded-lg uppercase">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{study.industry}</span>
          <span className="text-xs text-slate-400 font-medium">{study.company}</span>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
          {study.title}
        </h3>
        <p className="text-slate-500 text-sm mb-6 line-clamp-2">{study.challenge}</p>
        
        <div className="space-y-2 mb-6 flex-1">
          {study.results.map((res, i) => (
            <div key={i} className="flex items-center gap-2 text-slate-700 text-xs font-medium">
              <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              {res}
            </div>
          ))}
        </div>

        <button className="w-full py-3 bg-slate-50 group-hover:bg-indigo-600 text-slate-900 group-hover:text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2">
          Read Full Case Study
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default CaseStudyCard;
