import React from 'react';

function AboutUs() {
  const stats = [
    { value: "0ms", label: "Data Latency" },
    { value: "100%", label: "Offline Reliable" },
    { value: "0₹", label: "Cloud Server Fee" }
  ];

  const values = [
    { icon: "🎯", title: "Our Mission", desc: "To democratize school management by providing lightning-fast administrative tools that require zero budget and complex server knowledge." },
    { icon: "🛡", title: "Absolute Privacy", desc: "Your data never leaves your computer. We respect your institution's confidentiality by keeping 100% of files inside LocalStorage." },
    { icon: "🌱", title: "Eco Efficient", desc: "By elimination of heavy cloud computation, this software runs smoothly even on ten-year-old low-spec systems in remote locations." }
  ];

  return (
    <>
      <div className="py-20 bg-slate-950 text-white min-h-[calc(100vh-5rem)] flex flex-col justify-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md shadow-xl">
                <div className="text-2xl mb-2">⚡</div>
                <h4 className="text-base font-bold text-white mb-1">Zero Latency Engine</h4>
                <p className="text-xs text-slate-400">Processes and updates structured indexes locally under 0ms delay without database stress.</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md shadow-xl">
                <div className="text-2xl mb-2">🔒</div>
                <h4 className="text-base font-bold text-white mb-1">Privacy Encrypted</h4>
                <p className="text-xs text-slate-400">Keeps student profiles and evaluation records fully localized inside your safe device space.</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="text-xs font-bold uppercase tracking-widest text-blue-400">Our Identity</div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                We build swift client tools to bypass slow admin interfaces.
              </h2>
              <p className="text-slate-400 leading-relaxed">
                MySchool was built to replace slow, heavy traditional school software. We removed server delay bottlenecks completely by designing an optimized LocalStorage caching layer.
              </p>
              <p className="text-slate-400 leading-relaxed">
                From continuous lecture schedules to real-time admission statuses, our system keeps the workflow fast, lightweight, and efficient for administrators.
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-16 mb-20">
            {values.map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-6 transition-all duration-300 hover:bg-white/6">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-linear-to-r/decreasing from-blue-400 to-emerald-400">{stat.value}</div>
                <div className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
          
        </div>
      </div>

      <footer className="border-t border-white/5 py-8 px-4 text-center text-[10px] sm:text-xs text-slate-500 font-medium tracking-wide leading-relaxed bg-slate-950">
        &copy; {new Date().getFullYear()} MY-SCHOOL App. All operational rights reserved.
      </footer>
    </>
  );
}

export default AboutUs;