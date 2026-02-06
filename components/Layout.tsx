import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  PlusCircle, 
  FileText, 
  Wallet, 
  LifeBuoy, 
  User, 
  Shield, 
  Menu, 
  LogOut,
  Bell,
  BookOpen,
  ChevronRight,
  Search
} from 'lucide-react';
import { APP_NAME, USER_INFO } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  onNavigate: (view: string) => void;
  userRole: 'PARTNER' | 'ADMIN';
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeView, onNavigate, userRole, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'new-case', label: 'New Loan Case', icon: PlusCircle },
    { id: 'tracking', label: 'Case Tracking', icon: FileText },
    { id: 'payouts', label: 'Payouts & Earnings', icon: Wallet },
    { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen },
    { id: 'support', label: 'Support & RM', icon: LifeBuoy },
    { id: 'profile', label: 'Profile Settings', icon: User },
  ];

  if (userRole === 'ADMIN') {
     navItems.push({ id: 'admin', label: 'Admin Ops', icon: Shield });
  }

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-slate-900/50 backdrop-blur-sm lg:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-72 bg-gradient-to-b from-[#1e1b4b] to-[#312e81] text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 shadow-2xl
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Area */}
        <div className="flex items-center h-20 px-6 border-b border-white/10">
           <div className="flex items-center space-x-3">
             <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-900 font-bold text-xl shadow-lg transform rotate-3">
               <span className="transform -rotate-3">A</span>
             </div>
             <div>
               <span className="block text-lg font-bold tracking-tight text-white leading-none">{APP_NAME}</span>
               <span className="text-[10px] text-indigo-300 tracking-wider uppercase font-medium">Partner Portal</span>
             </div>
           </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
          <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-4 px-2">Main Menu</div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setSidebarOpen(false);
                }}
                className={`group flex items-center w-full px-3 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-white/10 text-white shadow-inner border border-white/5' 
                    : 'text-indigo-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 mr-3 transition-colors ${isActive ? 'text-cyan-400' : 'text-indigo-400 group-hover:text-white'}`} />
                {item.label}
                {isActive && <ChevronRight className="w-4 h-4 ml-auto text-white/50" />}
              </button>
            );
          })}
        </nav>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-white/10 bg-[#1e1b4b]/50">
           <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 p-0.5 shadow-lg">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-blue-700 font-bold text-sm">
                  {USER_INFO.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <div className="ml-3 overflow-hidden">
                <p className="text-sm font-medium text-white truncate">{USER_INFO.name}</p>
                <p className="text-xs text-indigo-300 truncate">{USER_INFO.email}</p>
              </div>
           </div>
           <button 
            onClick={onLogout}
            className="flex items-center justify-center w-full px-4 py-2 text-xs font-medium text-white/80 bg-white/5 hover:bg-white/10 rounded-md transition-colors border border-white/5"
           >
             <LogOut className="w-3.5 h-3.5 mr-2" />
             Sign Out
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1 w-0 overflow-hidden">
        {/* Header */}
        <header className="relative z-10 flex items-center justify-between h-20 px-6 bg-white border-b border-slate-200 shadow-sm">
          <button onClick={toggleSidebar} className="p-2 text-slate-400 rounded-md lg:hidden hover:text-slate-600 focus:outline-none">
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex-1 flex justify-between items-center lg:ml-0 ml-4">
             <div>
               <h1 className="text-2xl font-bold text-slate-800 tracking-tight hidden sm:block">
                 {navItems.find(i => i.id === activeView)?.label || 'Overview'}
               </h1>
             </div>
             
             <div className="flex items-center space-x-3 sm:space-x-6">
                {/* Search - Visual Only */}
                <div className="hidden md:flex relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-slate-400" />
                  </div>
                  <input 
                    type="text" 
                    className="block w-64 pl-10 pr-3 py-2 border border-slate-200 rounded-full leading-5 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all" 
                    placeholder="Search cases, payouts..." 
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <span className="text-slate-400 text-xs border border-slate-200 rounded px-1.5 py-0.5">⌘K</span>
                  </div>
                </div>

                <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>

                <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors rounded-full hover:bg-indigo-50">
                  <span className="sr-only">Notifications</span>
                  <Bell className="w-6 h-6" />
                  <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white animate-pulse"></span>
                </button>
             </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50 focus:outline-none custom-scrollbar p-6">
          <div className="mx-auto max-w-7xl animate-fadeIn">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};