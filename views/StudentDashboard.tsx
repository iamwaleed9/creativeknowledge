
import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import { MOCK_COURSES, MOCK_ASSIGNMENTS, MOCK_NOTIFICATIONS } from '../constants';
import { geminiService } from '../services/geminiService';

const StudentDashboard: React.FC = () => {
  const [studyTip, setStudyTip] = useState<string>('Analyzing your curriculum...');

  useEffect(() => {
    const fetchTip = async () => {
      const tip = await geminiService.getStudyTip('Web Development & Graphic Design');
      setStudyTip(tip);
    };
    fetchTip();
  }, []);

  return (
    <div className="space-y-8 pb-10">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-indigo-900 text-white p-8 md:p-12 shadow-2xl shadow-indigo-200 cursor-pointer group hover:bg-indigo-950 transition-colors">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Welcome back, Ali Ahmed!</h1>
          <p className="text-indigo-100 text-lg mb-6 leading-relaxed">
            You're excelling in <span className="text-cyan-400 font-semibold underline decoration-2 hover:text-cyan-300">Web Development</span>. Your Graphic Design portfolio is 40% complete. Keep it up!
          </p>
          <button className="bg-white text-indigo-900 px-6 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-lg flex items-center gap-2 group-hover:translate-x-1 cursor-pointer">
            Continue Learning
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7" /></svg>
          </button>
        </div>
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-700">
            <svg className="h-full w-full" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polygon points="50,0 100,0 100,100 0,100" />
            </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight cursor-default">My Active Courses</h2>
            <button className="text-indigo-600 font-semibold hover:text-indigo-800 transition-colors cursor-pointer">View Library</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_COURSES.map(course => (
              <Card key={course.id} className="group hover:border-indigo-300 transition-all cursor-pointer hover:shadow-xl active:scale-[0.99]">
                <div className="relative rounded-xl overflow-hidden mb-4 h-44">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-white/95 backdrop-blur rounded-lg text-[10px] font-bold text-indigo-600 shadow-sm uppercase tracking-wider">
                    {course.category}
                  </div>
                </div>
                <h3 className="font-bold text-lg mb-1 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                <p className="text-slate-500 text-sm mb-4">Instructor: {course.instructor}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-400">PROGRESS</span>
                    <span className="text-indigo-600">{course.progress}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-1000" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="pt-4">
            <h2 className="text-2xl font-bold mb-6 cursor-default">Assignments Queue</h2>
            <div className="space-y-4">
              {MOCK_ASSIGNMENTS.map(task => (
                <div key={task.id} className="flex items-center justify-between p-5 bg-white border border-slate-200 rounded-2xl hover:border-indigo-200 hover:shadow-lg transition-all cursor-pointer group active:scale-[0.99]">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    </div>
                    <div>
                      <h4 className="font-bold group-hover:text-indigo-600 transition-colors">{task.title}</h4>
                      <p className="text-xs text-slate-500">{task.course}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-800">June {task.dueDate.split('-')[2]}</div>
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter ${task.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                      {task.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <Card className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white border-none shadow-xl shadow-indigo-200 cursor-pointer hover:shadow-indigo-300 transition-shadow">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div>
                <h3 className="font-bold text-lg">AI Tutor</h3>
                <p className="text-[10px] text-indigo-200 uppercase font-bold tracking-widest">Powered by Gemini</p>
              </div>
            </div>
            <p className="text-indigo-50 text-sm italic mb-8 leading-relaxed font-medium">
              "{studyTip}"
            </p>
            <div className="grid grid-cols-1 gap-3">
              <button className="w-full bg-white text-indigo-600 hover:bg-indigo-50 transition-all rounded-xl py-4 text-xs font-bold shadow-lg cursor-pointer active:scale-95">
                Personalized Roadmap
              </button>
              <button className="w-full bg-white/10 hover:bg-white/20 transition-all rounded-xl py-4 text-xs font-bold border border-white/20 cursor-pointer active:scale-95">
                Ask a Doubt
              </button>
            </div>
          </Card>

          <Card title="Latest Notifications" className="cursor-default">
            <div className="space-y-6">
              {MOCK_NOTIFICATIONS.map(note => (
                <div key={note.id} className="relative pl-6 before:absolute before:left-0 before:top-1 before:w-1 before:h-full before:bg-indigo-100 before:rounded-full cursor-pointer hover:before:bg-indigo-500 transition-all group active:scale-[0.98]">
                  <div className="text-[10px] font-bold text-indigo-600 uppercase mb-1">{note.time}</div>
                  <h4 className="font-bold text-sm mb-1 group-hover:text-indigo-600 transition-colors">{note.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{note.message}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Knowledge Center">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Resources', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', color: 'blue' },
                { label: 'Video Hub', icon: 'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'purple' },
              ].map((res, i) => (
                <button key={i} className={`flex flex-col items-center gap-3 p-5 border border-slate-100 rounded-2xl hover:bg-${res.color}-50 hover:border-${res.color}-200 transition-all group cursor-pointer active:scale-95`}>
                  <div className={`w-12 h-12 bg-${res.color}-100 rounded-2xl flex items-center justify-center text-${res.color}-600 group-hover:scale-110 transition-transform`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={res.icon} /></svg>
                  </div>
                  <span className="text-xs font-bold text-slate-700">{res.label}</span>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
