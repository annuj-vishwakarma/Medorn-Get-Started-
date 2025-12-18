
import React from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Sparkles, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { NavSection } from '../types.ts';

interface SidebarProps {
  activeSection: NavSection;
  setActiveSection: (section: NavSection) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = React.useState(true);

  const navItems = [
    { id: 'features', label: 'Feature Index', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'case-studies', label: 'Success Stories', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'ai-assistant', label: 'Medorn AI Assistant', icon: <Sparkles className="w-5 h-5" /> },
  ];

  return (
    <aside 
      className={`fixed top-0 left-0 h-screen bg-slate-900 text-slate-300 transition-all duration-300 z-50 ${isOpen ? 'w-64' : 'w-20'}`}
    >
      <div className="flex items-center justify-between p-6 h-20 border-b border-slate-800">
        {isOpen && <h1 className="text-xl font-bold text-white tracking-tight">Medorn<span className="text-indigo-500">ERP</span></h1>}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <nav className="p-4 mt-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id as NavSection)}
            className={`w-full flex items-center space-x-3 p-3 rounded-xl transition-all ${
              activeSection === item.id 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
              : 'hover:bg-slate-800'
            }`}
          >
            {item.icon}
            {isOpen && <span className="flex-1 text-left font-medium">{item.label}</span>}
            {isOpen && activeSection === item.id && <ChevronRight className="w-4 h-4" />}
          </button>
        ))}
      </nav>

      {isOpen && (
        <div className="absolute bottom-8 left-6 right-6 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
          <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Need help?</p>
          <p className="text-sm text-slate-300 mb-3">Speak with a Medorn consultant today.</p>
          <button className="w-full py-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold rounded-lg transition-colors">
            Contact Us
          </button>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
