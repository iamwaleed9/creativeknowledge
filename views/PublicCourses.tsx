
import React, { useState } from 'react';
import { MOCK_COURSES } from '../constants';

interface PublicCoursesProps {
  onBack: () => void;
  onNavigate: (view: 'signup' | 'login') => void;
}

const PublicCourses: React.FC<PublicCoursesProps> = ({ onBack, onNavigate }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Development', 'AI & Data Science', 'Marketing', 'Design', 'Security'];

  const filteredCourses = filter === 'All' 
    ? MOCK_COURSES 
    : MOCK_COURSES.filter(c => c.category === filter);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div onClick={onBack} className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </div>
            <span className="font-bold text-lg">Nexus Courses</span>
          </div>
          <button onClick={() => onNavigate('signup')} className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
            Join Now
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Explore the Future of Tech</h1>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">From Artificial Intelligence to Professional Marketing, choose from our industry-vetted curriculum.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all border ${
                filter === cat 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-100' 
                  : 'bg-white border-slate-200 text-slate-500 hover:border-indigo-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div key={course.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="h-56 relative overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-lg text-[10px] font-black text-indigo-600 shadow-sm uppercase">{course.category}</span>
                  <span className={`px-3 py-1 backdrop-blur rounded-lg text-[10px] font-black text-white shadow-sm uppercase ${course.status === 'Upcoming' ? 'bg-amber-500/80' : 'bg-emerald-500/80'}`}>
                    {course.status}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map(s => <svg key={s} className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">(4.9/5 Rating)</span>
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                <div className="flex items-center justify-between py-4 border-y border-slate-50 mb-6">
                  <div className="text-center">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Duration</div>
                    <div className="text-sm font-bold text-slate-700">{course.duration}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Level</div>
                    <div className="text-sm font-bold text-slate-700">{course.level}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Enrolled</div>
                    <div className="text-sm font-bold text-slate-700">{course.studentsCount}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={course.instructorAvatar} className="w-10 h-10 rounded-full border-2 border-slate-50" alt={course.instructor} />
                    <div>
                      <div className="text-xs font-bold text-slate-800">{course.instructor}</div>
                      <div className="text-[10px] text-slate-400 font-medium">Mentor</div>
                    </div>
                  </div>
                  <button className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-slate-900 text-white py-20 px-6">
         <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to shape your future?</h2>
            <p className="text-slate-400 mb-10">Sign up now and get a 20% discount on your first course enrollment.</p>
            <div className="flex justify-center gap-4">
              <button onClick={() => onNavigate('signup')} className="bg-indigo-600 hover:bg-indigo-500 px-8 py-3 rounded-xl font-bold shadow-xl shadow-indigo-900/40">Register Account</button>
              <button onClick={onBack} className="bg-white/10 hover:bg-white/20 px-8 py-3 rounded-xl font-bold border border-white/10">Explore Home</button>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default PublicCourses;
