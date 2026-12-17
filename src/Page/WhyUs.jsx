import React from 'react'

function WhyUs() {

    const advancedpecs = [
        {
            num: "01",
            label: "Zero Setup & Configuration",
            detail: "No complex server setups or databases resquired. Oen the link in your browser and start managing your school oerations instantly."
        },
        {
            num: "02",
            label: "100% Client-Side Privacy",
            detail: "Your school and student records stay strictly inside your device's browser. Absolute rotection from data breaches and third-party tracking."
        },
        {
            num: "03",
            label: "One-Click Snashot Backup",
            detail: "Easily exort your entire school directory, teacher roster, and records into a neat JSON or spreadsheet backup file with a single click."
        },
        {
            num: "04",
            label: "Lightning Fast Resonsiveness",
            detail: "Optimized with state-of-the-art React components to render thousands of rofiles within milliseconds without any server lag."
        }
    ];

    return (
        <>
            <div className='py-20 bg-slate-900 text-white min-h-[calc(100vh-5rem)] flex items-center justify-center relative overflow-hidden'>
                <div className='absolute top-10 right-10 w-300px h-300px bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none' />
                <div className='absolute bottom-10 left-10 w-300px h-300px bg-blue-500/5 rounded-full blur-[100px] pointer-events-none' />

                <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10'>

                    <div className='text-center mb-16 space-y-3'>
                        <div className='text-xs font-black uppercase tracking-[0.2em] text-emerald-400'>Beyond Standard Features</div>
                        <h2 className='text-4xl sm:text-5xl font-black tracking-tight uppercase'>
                            Why Choose <span className='text-transparent bg-clip-text bg-linear-to-r/decreasing from-blue-400 to-emerald-400'>MySchool?</span>
                        </h2>
                        <p className='text-sm text-slate-400 max-w-md mx-auto'>Discover the ultimate design paradigms that make our platform faster, private, and seamlessly productive.</p>
                    </div>

                    <div className='space-y-5'>
                        {advancedpecs.map((item, idx) => (
                            <div key={idx} className='flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-emerald-500/20 transition-all duration-300 backdrop-blur-md group relative overflow-hidden'>
                                <div className='absolute top-0 left-0 bottom-0 w-0.5 bg-emerald-400 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-200' />
                                <div className='text-3xl font-mono font-black text-slate-700 group-hover:text-emerald-400/80 transition-colors shrink-0 pl-2'>
                                    {item.num}
                                </div>

                                <div className='hidden sm:block h-10 w-px bg-white/10 shrink-0' />

                                <div>
                                    <h3 className='text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-1'>{item.label}</h3>
                                    <p className='text-sm text-slate-400 leading-relaxed font-medium'>{item.detail}</p>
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

export default WhyUs;
