import React from 'react'
import { Link } from 'react-router-dom';

function Home() {

  const stats = [
    { value: "99.9%", label: "Uptime Rate" },
    { value: "0₹", label: "Hosting Cost" },
    { value: "Instant", label: "Data Sync" }
  ];

  const features = [
    {
      number: "01",
      title: "No Subscriptions",
      desc: "Runs totally free on LocalStorage. You avoid ongoing hosting and software fees entirely."
    },
    {
      number: "02",
      title: "Multi-Device Kill",
      desc: "Instantly logs out unauthorized sessions on foreign devices with a single action."
    },
    {
      number: "03",
      title: "Clean UI Matrix",
      desc: "Built on a lightweight Tailwind template that functions smoothly even on low-spec systems."
    }
  ];

  return (
    <>
      <div className='bg-slate-900 text-white min-h-screen font-sans selection:bg-blue-500 selection:text-white'>

        <div className='relative min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-20'>
          <div className='absolute top-1/4 left-1/4 w-300px sm:w-500px h-300px sm:h-500px bg-blue-600/20 rounded-full blur-[140px] pointer-events-none animate-pulse' />
          <div className='absolute bottom-1/4 right-1/4 w-300px sm:w-500px h-300px sm:h-500px bg-emerald-600/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none' />

          <div className='max-w-5xl mx-auto text-center relative z-10'>

            <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 backdrop-blur-md text-blue-400 mb-8 shadow-lg'>
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-ping" />
              Intelligent Web-Based School ERP System
            </div>

            <h1 className='text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-4 uppercase'>
              Welcome To <br />
              <span className='text-transparent bg-clip-text bg-linear-to-r/decreasing from-blue-400 via-indigo-400 to-emerald-400 drop-shadow-[0_2px_20px_rgba(59,130,246,0.3)]'>
                MY-SCHOOL
              </span>
            </h1>

            <p className='text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-slate-500 mb-8'>
              The Smart Way to Manage Operations
            </p>

            <p className='text-slate-400 text-base sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium'>
              An ultra-fast client-side application carefully crafted with React and Tailwind to organize student directory, active faculties,
              class sessions, and secure multi-device evictions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link to="/login" className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-500/20 transition-all duration-200 transform hover:-translate-y-0.5 text-center tracking-wide">
                Open Dashboard
              </Link>
              <Link to="/features" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 px-8 py-4 rounded-2xl font-bold transition-all duration-200 transform hover:-translate-y-0.5 text-center backdrop-blur-md">
                Explore Features ↓
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto p-4 rounded-2xl bg-white/0.02 border border-white/5 backdrop-blur-sm">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl sm:text-2xl font-black text-white">{stat.value}</div>
                  <div className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>

        <div id="features-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-white/5 relative">
          <div className="absolute top-0 right-1/4 w-300px h-300px bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white uppercase">Designed for Peak Efficiency</h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-lg mx-auto">Everything you need to govern school tasks seamlessly with zero cloud configurations.</p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {features.map((f, i) => (
              <div key={i} className='group relative bg-white/0.02 hover:bg-white/0.04 border border-white/5 hover:border-blue-500/30 rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1'>
                <div className='text-xs font-mono font-bold text-blue-500 tracking-widest mb-3'>{f.number}</div>
                <h3 className='text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2'>{f.title}</h3>
                <p className='text-sm text-slate-400 leading-relaxed font-medium'>{f.desc}</p>
                <div className='absolute bottom-0 left-6 right-6 h-0.5 bg-linear-to-r/decreasing from-blue-500 to-emerald-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full' />
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-white/5 py-8 px-4 text-center text-[10px] sm:text-xs text-slate-500 font-medium tracking-wide leading-relaxed">
          &copy; {new Date().getFullYear()} MY-SCHOOL App. All operational rights reserved.
        </footer>
      </div >
    </>
  )
}

export default Home;
