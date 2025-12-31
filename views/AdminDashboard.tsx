
import React from 'react';
import Card from '../components/Card';

const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Admin Control Center</h1>
          <p className="text-slate-500">Global system health and management.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-rose-50 text-rose-600 px-4 py-2 rounded-xl border border-rose-100 font-bold hover:bg-rose-100 transition-all flex items-center gap-2">
            System Logs
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg flex items-center gap-2">
            Generate Quarterly Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         {[
           { label: 'Revenue (MTD)', value: '$42.5K', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'indigo' },
           { label: 'Platform Load', value: '22%', icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'cyan' },
           { label: 'Support Tickets', value: '14', icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z', color: 'rose' },
           { label: 'New Enrollees', value: '+142', icon: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z', color: 'purple' },
         ].map((stat, i) => (
           <Card key={i} className="border-none shadow-md overflow-hidden bg-white">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-2 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={stat.icon} /></svg>
                </div>
                <div className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded">ON TRACK</div>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.label}</div>
           </Card>
         ))}
      </div>

      <Card title="User Management" subtitle="Recent account activities and role control">
        <div className="overflow-x-auto -mx-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Last Active</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Dr. Michael Scott', email: 'michael@nexus-it.edu', role: 'Instructor', status: 'Active', active: '2 mins ago', img: 'https://picsum.photos/seed/m1/100' },
                { name: 'Pam Beesly', email: 'pam@nexus-it.edu', role: 'Student', status: 'Suspended', active: '1 day ago', img: 'https://picsum.photos/seed/p1/100' },
                { name: 'Jim Halpert', email: 'jim@nexus-it.edu', role: 'Admin', status: 'Active', active: 'Just now', img: 'https://picsum.photos/seed/j1/100' },
                { name: 'Dwight Schrute', email: 'dwight@nexus-it.edu', role: 'Instructor', status: 'Active', active: '5h ago', img: 'https://picsum.photos/seed/d1/100' },
                { name: 'Angela Martin', email: 'angela@nexus-it.edu', role: 'Student', status: 'Active', active: '2 days ago', img: 'https://picsum.photos/seed/a1/100' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={row.img} className="w-8 h-8 rounded-full" />
                      <div>
                        <div className="text-sm font-bold text-slate-800">{row.name}</div>
                        <div className="text-xs text-slate-500">{row.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded-lg text-slate-600">{row.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${row.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500 font-medium">
                    {row.active}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 rounded-lg hover:bg-white text-slate-400 hover:text-indigo-600 hover:shadow-sm border border-transparent hover:border-slate-200 transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Quick System Actions">
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl flex flex-col items-center gap-3 hover:bg-indigo-100 transition-all">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              </div>
              <span className="text-xs font-bold text-indigo-900">Add User</span>
            </button>
            <button className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex flex-col items-center gap-3 hover:bg-emerald-100 transition-all">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="text-xs font-bold text-emerald-900">Approve Certs</span>
            </button>
          </div>
        </Card>
        
        <Card title="Database Status">
          <div className="flex items-center justify-between p-4 bg-slate-900 rounded-2xl text-white">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">PostgreSQL Cluster</div>
                <div className="text-sm font-bold">Operational • 99.98% Uptime</div>
              </div>
            </div>
            <button className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition-all">Reboot</button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
