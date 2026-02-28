import React from 'react';
import { 
  Zap,
  Menu,
  LogOut,
  Clapperboard,
  BrainCircuit,
  Settings,
  ChevronRight,
  Home
} from 'lucide-react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  setView: (view: ViewState) => void;
  onLogout: () => void;
}

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: React.ElementType, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
      active 
        ? 'bg-brand-indigo/10 text-brand-indigo border-r-2 border-brand-indigo' 
        : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
    }`}
  >
    <Icon size={20} className={active ? 'text-brand-indigo' : 'group-hover:text-white'} />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const Breadcrumbs = ({ currentView, setView }: { currentView: ViewState, setView: (view: ViewState) => void }) => {
  // Define base path
  const items = [
    { 
      label: 'Home', 
      icon: Home,
      action: () => setView(ViewState.DASHBOARD), // Default to Dashboard as Home
      active: false
    }
  ];

  // Add current view to path
  if (currentView === ViewState.DASHBOARD) {
    items.push({ 
      label: 'AI Coach', 
      icon: BrainCircuit,
      action: () => {}, 
      active: true 
    });
  } else if (currentView === ViewState.GENERATOR) {
    items.push({ 
      label: 'Shorts Generator', 
      icon: Clapperboard,
      action: () => {}, 
      active: true 
    });
  }

  return (
    <nav className="flex items-center space-x-2 text-sm text-zinc-400">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <ChevronRight size={14} className="text-zinc-600" />}
          <button
            onClick={item.action}
            disabled={item.active}
            className={`flex items-center space-x-2 transition-colors ${
              item.active 
                ? 'text-white font-medium cursor-default' 
                : 'hover:text-brand-indigo cursor-pointer'
            }`}
          >
            {item.icon && <item.icon size={14} />}
            <span>{item.label}</span>
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children, currentView, setView, onLogout }) => {
  return (
    <div className="flex h-screen bg-black text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <div className="w-64 h-full border-r border-zinc-800 bg-brand-dark flex flex-col hidden md:flex shrink-0">
        <div className="p-6 flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-indigo to-brand-pink rounded-lg flex items-center justify-center">
            <Zap size={18} className="text-white fill-current" />
          </div>
          <span className="text-xl font-bold tracking-tight">ViralFlow AI</span>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          <div className="mb-4 px-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Tools</div>
          
          <SidebarItem 
            icon={BrainCircuit} 
            label="AI Coach" 
            active={currentView === ViewState.DASHBOARD}
            onClick={() => setView(ViewState.DASHBOARD)}
          />
          <SidebarItem 
            icon={Clapperboard} 
            label="Shorts Generator" 
            active={currentView === ViewState.GENERATOR}
            onClick={() => setView(ViewState.GENERATOR)}
          />
           <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={false}
            onClick={() => {}}
          />
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button onClick={onLogout} className="w-full flex items-center justify-center space-x-2 p-2 text-zinc-500 hover:text-red-400 text-xs transition-colors">
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-brand-dark border-b border-zinc-800 z-50 p-4 flex justify-between items-center">
         <div className="flex items-center space-x-2">
            <Zap size={18} className="text-brand-indigo" />
            <span className="text-lg font-bold">ViralFlow AI</span>
         </div>
         <Menu className="text-zinc-400" />
      </div>

      {/* Main Content Area with Breadcrumbs */}
      <main className="flex-1 flex flex-col bg-black relative pt-16 md:pt-0 overflow-hidden">
         {/* Breadcrumb Navigation Bar */}
         <div className="w-full border-b border-zinc-900 bg-zinc-950/50 px-6 py-3 shrink-0 flex items-center">
            <Breadcrumbs currentView={currentView} setView={setView} />
         </div>
         
         {/* Page Content */}
         <div className="flex-1 overflow-y-auto relative custom-scrollbar">
            {children}
         </div>
      </main>
    </div>
  );
};