
import React from 'react';
import { UserRole } from '../types';
import { MOCK_FACULTY, INSTITUTE_INFO } from '../constants';

interface WelcomeProps {
  onNavigate: (view: 'login' | 'signup' | 'courses_public', role?: UserRole) => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 scroll-smooth">
      {/* Sticky Header */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo(0, 0)}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <span className="font-bold text-2xl tracking-tight text-slate-900">NEXUS</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <button onClick={() => onNavigate('courses_public')} className="hover:text-indigo-600 transition-colors">Courses</button>
            <a href="#faculty" className="hover:text-indigo-600 transition-colors">Faculty</a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative group/dropdown">
              <button className="text-sm font-bold text-slate-700 hover:text-indigo-600 py-2 px-4 transition-all flex items-center gap-1">
                Sign In
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 shadow-xl rounded-2xl opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all transform origin-top-right group-hover/dropdown:translate-y-0 translate-y-2 p-2">
                <button onClick={() => onNavigate('login', UserRole.STUDENT)} className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50 rounded-xl transition-colors font-medium">As Student</button>
                <button onClick={() => onNavigate('login', UserRole.INSTRUCTOR)} className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50 rounded-xl transition-colors font-medium">As Instructor</button>
              </div>
            </div>
            <button onClick={() => onNavigate('signup')} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all hover:-translate-y-0.5 active:translate-y-0">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full text-indigo-600 text-xs font-bold uppercase tracking-widest mb-6 border border-indigo-100 animate-bounce">
              <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
              Pakistan's Premier IT Hub
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Empowering the Next <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Tech Giants from Islamabad</span>
            </h1>
            <p className="text-xl text-slate-500 mb-10 leading-relaxed max-w-lg font-medium">
              Join Nexus IT Institute. Master Web Dev, AI, and Digital Marketing with elite mentors in the heart of the Twin Cities.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button onClick={() => onNavigate('signup')} className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-indigo-200 hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95">
                Join our Academy
              </button>
              <button onClick={() => onNavigate('courses_public')} className="w-full sm:w-auto bg-slate-50 text-slate-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all">
                Explore Courses
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-3xl blur-[120px] opacity-20 -rotate-6 scale-95"></div>
            <div className="relative bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 p-2 group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200" className="rounded-[2.2rem] shadow-inner group-hover:scale-105 transition-transform duration-1000" alt="Students learning in Islamabad" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl text-white">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-xs font-bold uppercase tracking-widest">Live from Blue Area Campus</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-indigo-600 font-black text-xs uppercase tracking-[0.2em] mb-4">Our Legacy</div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 tracking-tight">
                The Nexus Story: Rooted in Islamabad
              </h2>
              <div className="space-y-6 text-slate-600 font-medium leading-relaxed">
                <p>
                  Founded in the heart of Pakistan's capital, Nexus IT Institute began with a singular vision: to transform the Twin Cities into a global tech powerhouse. From our state-of-the-art facility in <span className="text-indigo-600 font-bold underline decoration-indigo-200">Blue Area, Islamabad</span>, we have bridged the gap between local talent and international standards.
                </p>
                <p>
                  We believe that the youth of Pakistan are our greatest resource. By providing direct mentorship from industry veterans like Zaid Al-Farsi and Tahir Khan, we ensure our students aren't just learning—they're evolving into the next generation of global innovators.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-indigo-600 font-black text-2xl mb-1">5,000+</div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Islamabad Alumni</div>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-indigo-600 font-black text-2xl mb-1">Islamabad's #1</div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Rated IT Academy</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
                <h3 className="text-2xl font-bold mb-8">Our Core Pillars</h3>
                <div className="space-y-8">
                  <div className="flex gap-5">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-indigo-600 transition-colors">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <div>
                      <div className="font-bold text-lg mb-1">Innovation-First</div>
                      <p className="text-slate-400 text-sm font-medium">Implementing the latest AI and Cloud strategies used in Silicon Valley, tailored for the Pakistani market.</p>
                    </div>
                  </div>
                  <div className="flex gap-5">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-indigo-600 transition-colors">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    </div>
                    <div>
                      <div className="font-bold text-lg mb-1">Community Legacy</div>
                      <p className="text-slate-400 text-sm font-medium">Building a lifelong network of professionals across the Twin Cities and beyond.</p>
                    </div>
                  </div>
                  <div className="flex gap-5">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10 group-hover:bg-indigo-600 transition-colors">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <div className="font-bold text-lg mb-1">Local Focus, Global Impact</div>
                      <p className="text-slate-400 text-sm font-medium">Headquartered in Islamabad, we empower students to work remotely for world-class enterprises.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Faculty */}
      <section id="faculty" className="py-24 bg-slate-50 px-6 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 tracking-tight">Our Elite Faculty</h2>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium">Learn from world-class Islamic professionals leading the global tech industry, right here in Pakistan.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_FACULTY.map((prof, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all cursor-pointer group active:scale-95">
                <div className="relative mb-6 inline-block">
                  <div className="absolute inset-0 bg-indigo-600 rounded-2xl rotate-6 transition-transform group-hover:rotate-12"></div>
                  <img src={prof.avatar} className="relative w-24 h-24 rounded-2xl shadow-lg object-cover group-hover:-translate-y-1 transition-transform" alt={prof.name} />
                </div>
                <h3 className="text-xl font-bold mb-1 group-hover:text-indigo-600 transition-colors">{prof.name}</h3>
                <p className="text-indigo-600 font-bold text-[10px] uppercase mb-4 tracking-widest">{prof.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">"{prof.bio}"</p>
                <button className="text-xs font-bold text-slate-400 group-hover:text-indigo-600 transition-colors flex items-center gap-2">
                  View Profile
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <span className="font-bold text-xl tracking-tight">NEXUS</span>
              </div>
              <div className="text-sm text-slate-500 space-y-2 font-medium">
                <p className="font-bold text-slate-900">{INSTITUTE_INFO.name}</p>
                <p>{INSTITUTE_INFO.location}</p>
                <p>{INSTITUTE_INFO.phone}</p>
                <p className="text-indigo-600 font-bold">{INSTITUTE_INFO.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div>
                <h4 className="font-bold text-sm mb-6 uppercase tracking-widest">Platform</h4>
                <ul className="space-y-4 text-sm text-slate-500 font-medium">
                  <li onClick={() => onNavigate('courses_public')} className="hover:text-indigo-600 cursor-pointer transition-colors">Course Library</li>
                  <li className="hover:text-indigo-600 cursor-pointer transition-colors">Scholarships</li>
                  <li className="hover:text-indigo-600 cursor-pointer transition-colors">Student Portal</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-sm mb-6 uppercase tracking-widest">About</h4>
                <ul className="space-y-4 text-sm text-slate-500 font-medium">
                  <li className="hover:text-indigo-600 cursor-pointer transition-colors">Our Story</li>
                  <li className="hover:text-indigo-600 cursor-pointer transition-colors">Careers</li>
                  <li className="hover:text-indigo-600 cursor-pointer transition-colors">Events</li>
                </ul>
              </div>
              <div className="hidden md:block">
                <h4 className="font-bold text-sm mb-6 uppercase tracking-widest">Social</h4>
                <div className="flex gap-4">
                  {['FB', 'LI', 'IG', 'YT'].map(s => (
                    <div key={s} className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-[10px] font-black text-slate-400 hover:bg-indigo-600 hover:text-white transition-all cursor-pointer">
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-50 text-center text-slate-300 text-[10px] font-bold uppercase tracking-[0.2em]">
            © 2024 Nexus IT Institute Islamabad. Built for the Future of Pakistan.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;
