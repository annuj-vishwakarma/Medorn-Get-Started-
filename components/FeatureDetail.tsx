
import React from 'react';
import { Feature } from '../types.ts';
import { getIcon } from '../constants.tsx';
import { CheckCircle2, TrendingUp } from 'lucide-react';

interface FeatureDetailProps {
  feature: Feature;
}

const FeatureDetail: React.FC<FeatureDetailProps> = ({ feature }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative h-64 rounded-3xl overflow-hidden shadow-2xl">
        <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-end p-8">
          <div className="mt-auto">
            <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase tracking-wider mb-2 inline-block">
              {feature.category}
            </span>
            <h2 className="text-4xl font-bold text-white">{feature.title}</h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              {getIcon(feature.icon)}
              Core Capabilities
            </h3>
            <p className="text-slate-600 mb-8 text-lg leading-relaxed">{feature.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {feature.details.map((detail, idx) => (
                <div key={idx} className="flex items-start space-x-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700 text-sm font-medium">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-6 h-6" />
              <h3 className="text-lg font-bold">Projected Impact</h3>
            </div>
            <div className="space-y-8">
              {feature.metrics.map((metric, idx) => (
                <div key={idx} className="border-b border-white/20 pb-4 last:border-0">
                  <div className="text-4xl font-black mb-1">{metric.value}</div>
                  <div className="text-indigo-100 text-sm">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl text-white">
            <h4 className="font-bold mb-3">Enterprise Ready</h4>
            <p className="text-sm text-slate-400 mb-4">Scales from mid-market to Fortune 500 with zero friction.</p>
            <button className="w-full py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-indigo-50 transition-colors">
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureDetail;
