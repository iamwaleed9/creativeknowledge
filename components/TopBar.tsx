
import React from 'react';
import { UserRole } from '../types';
import { MOCK_USER, MOCK_TEACHER } from '../constants';

interface TopBarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  activeRole: UserRole;
}

const TopBar: React.FC<TopBarProps> = ({ isSidebarOpen, setIsSidebarOpen, activeRole }) => {
  const currentProfile = activeRole === UserRole.INSTRUCTOR ? MOCK_TEACHER : MOCK_USER;

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 lg:hidden"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        <div className="hidden md:flex items-center gap-2 text-slate-500 text-sm">
          <span>Nexus IT Institute</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          <span className="font-medium text-slate-900 capitalize">{activeRole.toLowerCase()} Panel</span>
        </div>
      </div>

      <div className="flex-1 max-w-md px-8 hidden sm:block">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </span>
          <input 
            type="text" 
            placeholder="Search resources, assignments..." 
            className="w-full bg-slate-50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 relative transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden sm:block"></div>
        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="hidden md:block text-right">
            <div className="text-sm font-semibold group-hover:text-indigo-600 transition-colors">{currentProfile.name}</div>
            <div className="text-xs text-slate-500">Academic Portal</div>
          </div>
          <img src={currentProfile.avatar} className="w-9 h-9 rounded-full ring-2 ring-indigo-50/50 group-hover:ring-indigo-200 transition-all" alt="Avatar" />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
