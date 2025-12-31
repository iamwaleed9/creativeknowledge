
import React, { useState } from 'react';
import { UserRole } from '../types';

interface SignupProps {
  onSignup: (role: UserRole) => void;
  onBack: () => void;
}

const Signup: React.FC<SignupProps> = ({ onSignup, onBack }) => {
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignup(role);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-4xl grid md:grid-cols-2 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
        {/* Left Side: Info */}
        <div className="hidden md:flex flex-col justify-between bg-indigo-600 p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div onClick={onBack} className="flex items-center gap-2 mb-12 cursor-pointer group">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
              </div>
              <span className="font-bold text-sm">Back to Home</span>
            </div>
            <h2 className="text-4xl font-bold mb-6">Join the Elite <br/> Nexus Circle</h2>
            <ul className="space-y-6">
              {[
                'Direct mentorship from industry pros like Tahir Khan.',
                'Interactive labs and real-world projects.',
                'Lifetime access to our job placement hub.',
                'Exclusive masterclasses for advanced skills.'
              ].map((text, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <p className="text-sm font-medium opacity-90 leading-relaxed">{text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative z-10 p-6 bg-white/10 rounded-3xl border border-white/10">
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/100?u=33" className="w-10 h-10 rounded-full border-2 border-white/20" alt="Ali" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider">Join Like Ali Ahmed</div>
                <div className="text-[10px] opacity-70">Top Performer • Web Dev Track</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 md:p-12">
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Create Account</h3>
            <p className="text-slate-500 text-sm">Start your journey into the world of IT.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div
                onClick={() => setRole(UserRole.STUDENT)}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${role === UserRole.STUDENT ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${role === UserRole.STUDENT ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
                </div>
                <div className="text-sm font-bold text-slate-900">Student</div>
                <div className="text-[10px] text-slate-500">I want to learn</div>
              </div>
              <div
                onClick={() => setRole(UserRole.INSTRUCTOR)}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${role === UserRole.INSTRUCTOR ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 ${role === UserRole.INSTRUCTOR ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div className="text-sm font-bold text-slate-900">Instructor</div>
                <div className="text-[10px] text-slate-500">I want to teach</div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Full Name</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Email Address</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="john@example.com" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Password</label>
                <input type="password" className="w-full bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="••••••••" required />
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : (
                'Create Nexus Account'
              )}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-slate-500 text-xs">Already have an account? <span onClick={() => onSignup(role)} className="text-indigo-600 font-bold cursor-pointer hover:underline">Log In</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
