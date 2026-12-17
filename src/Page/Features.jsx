import React from 'react'

function Features() {

    const modules = [
        { badge: "Analytics", icon: "📊", 
          title: "Overview Dashboard", 
          desc: "Monitors overall telemetry including student -teacher proportios, custom revenue, and upcoming events layout."  
        },
        { badge: "Profiles", icon: "🎓",
          title: "Student Directory",
          desc: "Granular entry portal to catalog names, configure auto-assigned roll numbers, and process removals."
        },
        { badge: "Faculty", icon: "👩‍🏫",
          title: "Teacher Workspces",
          desc: "Inline editable profiles tracking specific primary subjects, dedicated contact nodes, and cards." 
        },
        { badge: "Structure", icon: "👩‍💻",
          title: "Class Architecture",
          desc: "Standardized room mappings dividing cohorts into streamlined blocks (e.g. class 8 section B)."
        },
        { badge: "Live Tracking", icon: "⏳",
          title: "Course Sessions",
          desc: "Live dynamic timeline showing current running sessions versus up-next lectures chronologically."
        },
        { badge: "Workflows", icon: "📝",
          title: "Admissions Pipeline",
          desc: "Tracks documentation queues prooviding toggle options to flag inputs as Approved or Pending."
        },
        { badge: "Evaluation", icon: "✍",
          title: "Examination Hub",
          desc: "Centralized scheduling space to design semester test routines and room supervisor mappings."
        },
        { badge: "Security", icon: "🚪",
          title: "Multi-Device Terminations",
          desc: "Safely evict session tokens from foreigb browsers instantly using reactive auth clears."
        }
    ];

    return (
        <>
            <div className='py-20 bg-slate-900 text-white min-h-[calc(100vh-5rem)] relative overflow-hidden flex items-center justify-center'>
                
                <div className='absolute top-10 right-10 w-300px h-300px bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none' />
                <div className='absolute bottom-10 left-10 w-300px h-300px bg-blue-500/5 rounded-full blur-[100px] pointer-events-none' />

                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10'>

                    <div className='text-center max-w-2xl mx-auto mb-16 space-y-3'>
                        <div className='text-xs font-black uppercase tracking-[0.2em] text-emerald-400'>Core System Modules</div>
                        <h2 className='text-4xl sm:text-5xl font-black tracking-tight uppercase text-white'>
                            Engineered Component <span className='text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400'>Architecture</span>
                        </h2>
                        <p className='text-slate-400 text-sm max-w-md mx-auto'>Explore the built-in modules designed to eliminate manual administration delays completely.</p>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                        {modules.map((m, i) => (
                            <div key={i} className='bg-white/5 rounded-2xl p-6 border border-white/5 hover:border-emerald-500/20 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden backdrop-blur-md'>
                                
                                <div className='absolute top-0 left-0 bottom-0 w-0.5 bg-emerald-400 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-200' />
                                
                                <div>
                                    <div className='flex justify-between items-start mb-4'>
                                        <span className='text-3xl bg-white/5 p-2.5 rounded-xl group-hover:bg-emerald-500/10 group-hover:scale-110 transition-all duration-300'>{m.icon}</span>
                                        <span className='text-[10px] uppercase font-bold tracking-wide text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/5'>{m.badge}</span>
                                    </div>

                                    <h3 className='text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors'>{m.title}</h3>
                                    <p className='text-sm text-slate-400 leading-relaxed font-medium'>{m.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <footer className="border-t border-white/5 py-8 px-4 text-center text-[10px] sm:text-xs text-slate-500 font-medium tracking-wide leading-relaxed bg-slate-900">
                &copy; {new Date().getFullYear()} MY-SCHOOL App. All operational rights reserved.
            </footer>
        </>
    )
}

export default Features
