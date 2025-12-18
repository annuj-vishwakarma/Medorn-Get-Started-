
import React, { useState } from 'react';
import Sidebar from './components/Sidebar.tsx';
import FeatureDetail from './components/FeatureDetail.tsx';
import CaseStudyCard from './components/CaseStudyCard.tsx';
import AIAssistant from './components/AIAssistant.tsx';
import { NavSection } from './types.ts';
import { FEATURES, CASE_STUDIES, getIcon } from './constants.tsx';
import { Search, Bell, UserCircle, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<NavSection>('features');
  const [selectedFeature, setSelectedFeature] = useState(FEATURES[0]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="transition-all duration-300 pl-20 lg:pl-64">
        {/* Top Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 px-8 flex items-center justify-between">
          <div className="flex items-center space-x-4 bg-slate-100 px-4 py-2 rounded-xl w-96 max-w-full">
            <Search className="w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search features, case studies, or medical modules..." 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-400"
            />
          </div>
          
          <div className="flex items-center space-x-6">
            <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200"></div>
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="text-right">
                <p className="text-sm font-bold leading-tight group-hover:text-indigo-600 transition-colors">Alex Rivera</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Pharma Admin</p>
              </div>
              <UserCircle className="w-9 h-9 text-slate-300 group-hover:text-indigo-500 transition-colors" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto">
          {activeSection === 'features' && (
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
              {/* Feature Selection Sidebar */}
              <div className="xl:col-span-1 space-y-4">
                <div className="mb-6">
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">MR Reporting Suite</h2>
                  <p className="text-slate-500 text-sm">Empower your field force with specialized tools.</p>
                </div>
                <div className="space-y-2">
                  {FEATURES.map((feature) => (
                    <button
                      key={feature.id}
                      onClick={() => setSelectedFeature(feature)}
                      className={`w-full text-left p-4 rounded-2xl transition-all border ${
                        selectedFeature.id === feature.id 
                          ? 'bg-white border-indigo-200 shadow-xl shadow-indigo-500/5 ring-1 ring-indigo-500/10' 
                          : 'bg-transparent border-transparent hover:bg-white hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${selectedFeature.id === feature.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                          {getIcon(feature.icon)}
                        </div>
                        <div>
                          <p className={`font-bold text-sm ${selectedFeature.id === feature.id ? 'text-slate-900' : 'text-slate-600'}`}>
                            {feature.title}
                          </p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{feature.category}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Main Feature Display */}
              <div className="xl:col-span-3">
                <FeatureDetail feature={selectedFeature} />
              </div>
            </div>
          )}

          {activeSection === 'case-studies' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight">Success Stories</h2>
                  <p className="text-slate-500 text-lg mt-2">Transforming pharma field forces across the globe.</p>
                </div>
                <div className="flex gap-2">
                  <span className="px-4 py-2 bg-indigo-600 text-white rounded-full text-sm font-bold shadow-lg shadow-indigo-500/20">All Sub-sectors</span>
                  <span className="px-4 py-2 bg-white text-slate-600 hover:bg-indigo-50 rounded-full text-sm font-bold cursor-pointer transition-colors border border-slate-200">Pharma</span>
                  <span className="px-4 py-2 bg-white text-slate-600 hover:bg-indigo-50 rounded-full text-sm font-bold cursor-pointer transition-colors border border-slate-200">Medical Devices</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-12">
                {CASE_STUDIES.map(study => (
                  <CaseStudyCard key={study.id} study={study} />
                ))}
                
                {/* Placeholder/More Card */}
                <div className="bg-indigo-900 rounded-3xl p-8 flex flex-col justify-center items-center text-center space-y-6 text-white overflow-hidden relative">
                  <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl"></div>
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Join Our Network</h3>
                    <p className="text-indigo-200 text-sm">Become a leader in pharma sales execution.</p>
                  </div>
                  <button className="px-8 py-3 bg-white text-indigo-900 font-black rounded-xl hover:bg-indigo-50 transition-colors">
                    Start Integration
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'ai-assistant' && (
            <div className="max-w-4xl mx-auto py-4">
               <div className="mb-8 text-center">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight">Medorn Intelligence</h2>
                  <p className="text-slate-500 text-lg mt-2">Expert guidance for your MR reporting implementation.</p>
                </div>
              <AIAssistant />
            </div>
          )}
        </div>
      </main>

      {/* Persistent CTA Bar */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-4">
        <button className="px-6 py-4 bg-slate-900 text-white rounded-2xl shadow-2xl flex items-center space-x-3 hover:scale-105 transition-transform">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="font-bold text-sm">System Healthy: Medorn Core v5.1</span>
        </button>
      </div>
    </div>
  );
};

export default App;
