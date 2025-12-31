
import React from 'react';
import Card from '../components/Card';
import { MOCK_COURSES } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Mon', active: 40, avgScore: 82 },
  { name: 'Tue', active: 30, avgScore: 78 },
  { name: 'Wed', active: 45, avgScore: 85 },
  { name: 'Thu', active: 50, avgScore: 88 },
  { name: 'Fri', active: 35, avgScore: 80 },
];

const InstructorDashboard: React.FC = () => {
  return (
    <div className="space-y-8 pb-10">
      {/* Portal Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="cursor-default">
          <h1 className="text-3xl font-bold tracking-tight">Instructor Portal</h1>
          <p className="text-slate-500">Professional hub for Tahir Khan. Manage your active tracks.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="flex-1 lg:flex-none bg-white text-slate-700 px-6 py-3 rounded-xl border border-slate-200 font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-sm shadow-sm cursor-pointer active:scale-95">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            Live Workshop
          </button>
          <button className="flex-1 lg:flex-none bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 text-sm cursor-pointer active:scale-95">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
            Add Lecture
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Students', value: '1,240', change: '+12%', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0', color: 'indigo' },
          { label: 'Grades Pending', value: '42', change: '-5.2%', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01', color: 'emerald' },
          { label: 'Monthly ROI', value: '$8.4K', change: '+2.1%', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'amber' },
          { label: 'Doubt Portal', value: '14', change: 'New', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z', color: 'rose' },
        ].map((stat, i) => (
          <Card key={i} className="group hover:shadow-xl transition-all cursor-pointer border-transparent hover:border-slate-200 active:scale-95">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-${stat.color}-50 text-${stat.color}-600 transition-all group-hover:bg-${stat.color}-600 group-hover:text-white`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon} /></svg>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-slate-800">{stat.value}</span>
                  <span className={`text-[10px] font-bold ${stat.change.startsWith('+') ? 'text-emerald-500' : 'text-slate-400'}`}>{stat.change}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Ongoing Session Focus */}
          <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden group cursor-pointer hover:bg-slate-950 transition-colors active:scale-[0.99]">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full -mr-24 -mt-24 blur-3xl transition-transform group-hover:scale-150 duration-1000"></div>
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-900/50">
                PRO
              </div>
              <div>
                <h3 className="font-bold text-xl mb-1 group-hover:text-indigo-400 transition-colors">Web Dev Masterclass: Phase 2</h3>
                <p className="text-indigo-300 text-sm font-medium uppercase tracking-tighter">Live Session Starts in 08:42</p>
              </div>
            </div>
            <div className="flex gap-4 relative z-10 w-full md:w-auto">
              <button className="flex-1 md:flex-none bg-white/10 hover:bg-white/20 px-8 py-4 rounded-xl font-bold text-sm transition-all border border-white/10 cursor-pointer">Student List</button>
              <button className="flex-1 md:flex-none bg-indigo-500 hover:bg-indigo-400 px-8 py-4 rounded-xl font-bold text-sm transition-all shadow-xl shadow-indigo-900/40 cursor-pointer">Launch Class</button>
            </div>
          </div>

          <Card title="Batch Performance" subtitle="Activity metrics for Graphic Design vs Web Dev tracks" className="cursor-default">
            <div className="h-[300px] w-full mt-8">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc', radius: 10}} 
                    contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)'}}
                  />
                  <Bar dataKey="active" radius={[8, 8, 0, 0]} barSize={48}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 3 ? '#4F46E5' : '#E2E8F0'} className="hover:opacity-80 transition-opacity cursor-pointer active:scale-95" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight cursor-default">Course Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_COURSES.slice(0, 2).map(course => (
                <div key={course.id} className="p-6 bg-white border border-slate-200 rounded-2xl flex items-center justify-between hover:border-indigo-400 hover:shadow-xl transition-all cursor-pointer group active:scale-[0.98]">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-inner bg-slate-100">
                      <img src={course.image} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" />
                    </div>
                    <div>
                      <h4 className="font-bold group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{course.title}</h4>
                      <p className="text-xs text-slate-500 font-bold tracking-widest uppercase">{course.studentsCount} Students Active</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <Card title="Assessment Queue" subtitle="Pending submissions for review" className="cursor-default">
            <div className="space-y-4">
              {[
                { name: 'Ali Ahmed', task: 'Web Layout v2', time: '10m ago', status: 'Priority' },
                { name: 'Sana Malik', task: 'Logo Palette', time: '40m ago', status: 'Standard' },
                { name: 'Zaid Khan', task: 'API Endpoint', time: '1h ago', status: 'Priority' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-transparent hover:bg-slate-50 hover:border-slate-100 transition-all cursor-pointer group active:scale-[0.98]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs uppercase group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      {item.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="text-sm font-bold group-hover:text-indigo-600 transition-colors">{item.name}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{item.task}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">{item.time}</div>
                    <div className={`text-[8px] font-black uppercase ${item.status === 'Priority' ? 'text-rose-500' : 'text-slate-300'}`}>{item.status}</div>
                  </div>
                </div>
              ))}
              <button className="w-full py-4 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-600 hover:text-white transition-all shadow-sm cursor-pointer active:scale-95">Grade All Pending</button>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900 to-indigo-900 text-white border-none shadow-2xl cursor-pointer hover:shadow-indigo-950/40 transition-shadow active:scale-[0.99]">
            <h3 className="font-bold text-lg mb-4">Teaching Performance</h3>
            <div className="space-y-5">
              <div className="flex items-center justify-between cursor-default">
                <span className="text-xs text-indigo-200">Session Rating</span>
                <span className="text-xs font-black">4.92/5.0</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden cursor-default">
                <div className="h-full bg-cyan-400 w-[98%]"></div>
              </div>
              <p className="text-[11px] text-indigo-100 leading-relaxed italic cursor-default">
                "High student engagement noted in Web Dev module. Ali Ahmed leads the batch leaderboard."
              </p>
              <button className="w-full py-3 bg-white/10 hover:bg-white/20 transition-all rounded-xl text-[10px] font-bold border border-white/20 cursor-pointer active:scale-95">Detailed Analytics</button>
            </div>
          </Card>

          <Card title="Announcements Hub" className="cursor-default">
            <div className="space-y-4">
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl cursor-pointer hover:bg-indigo-100 transition-all active:scale-[0.98] group">
                <div className="text-[10px] font-bold text-indigo-600 uppercase mb-2">Internal Note</div>
                <p className="text-xs text-slate-700 font-medium group-hover:text-indigo-900 transition-colors">Final submission date for Graphic Design portfolio is next Monday.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
