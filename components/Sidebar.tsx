
import React from 'react';
import { UserRole } from '../types';
import { MOCK_USER, MOCK_TEACHER } from '../constants';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, activeRole, setActiveRole }) => {
  const currentProfile = activeRole === UserRole.INSTRUCTOR ? MOCK_TEACHER : MOCK_USER;

  const menuItems = {
    [UserRole.STUDENT]: [
      { id: 'dash', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
      { id: 'courses', label: 'My Courses', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
      { id: 'assignments', label: 'Assignments', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
      { id: 'calendar', label: 'Schedule', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
      { id: 'certs', label: 'Certificates', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
    ],
    [UserRole.INSTRUCTOR]: [
      { id: 'dash', label: 'Overview', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
      { id: 'courses', label: 'My Batches', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
      { id: 'grading', label: 'Grading', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
      { id: 'resources', label: 'Resources', icon: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
    ],
    [UserRole.ADMIN]: [
      { id: 'dash', label: 'Admin Hub', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
      { id: 'users', label: 'User Management', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
      { id: 'curriculum', label: 'Curriculum', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
      { id: 'reports', label: 'Finance & ROI', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H5a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2z' },
    ]
  };

  return (
    <aside 
      className={`fixed inset-y-0 left-0 z-50 transition-all duration-300 transform bg-slate-900 text-white flex flex-col ${isOpen ? 'w-64 translate-x-0' : 'w-20 translate-x-0'} md:relative`}
    >
      <div className="p-6 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3 overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          {isOpen && <span className="font-bold text-xl tracking-tight">NEXUS</span>}
        </div>
      </div>

      <nav className="flex-1 px-4 mt-6 space-y-2 overflow-y-auto no-scrollbar">
        {menuItems[activeRole].map((item) => (
          <button
            key={item.id}
            className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${item.id === 'dash' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} /></svg>
            {isOpen && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="mb-4 text-xs font-semibold text-slate-500 uppercase tracking-wider px-2">
          {isOpen ? 'Switch Role' : 'Role'}
        </div>
        <div className="flex flex-col gap-2">
          {Object.values(UserRole).map(role => (
            <button
              key={role}
              onClick={() => setActiveRole(role)}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${activeRole === role ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-600/30' : 'text-slate-400 hover:bg-slate-800'}`}
            >
              <div className={`w-2 h-2 rounded-full ${activeRole === role ? 'bg-indigo-400' : 'bg-slate-600'}`}></div>
              {isOpen && role}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-slate-800 flex items-center gap-3 cursor-pointer hover:bg-slate-800 transition-colors rounded-b-lg">
        <img src={currentProfile.avatar} className="w-10 h-10 rounded-full border border-slate-700" alt="Profile" />
        {isOpen && (
          <div className="overflow-hidden">
            <div className="font-medium text-sm truncate">{currentProfile.name}</div>
            <div className="text-xs text-slate-500 truncate lowercase">{currentProfile.role}</div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
