import React, { useState } from 'react'

function Settings() {

    const [notifications, setNotifications] = useState(true);
    const [emailUpdates, setEmailUpdates] = useState(true);

    return (
        <>
            <div className='space-y-8 md:p-6 max-w-7xl mx-auto w-full box-border'>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-xl shadow-slate-950/20 w-full box-border'>
                    <div>
                        <h2 className='text-2xl font-black text-white tracking-tight'>Settings</h2>
                        <p className='text-xs text-slate-400 mt-1 font-medium'>Manage your application preferences and notification controls.</p>
                    </div>
                </div>

                <div className='bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 max-w-2xl overflow-hidden w-full'>
                    <div className='px-6 py-4 border-b border-slate-50 bg-slate-50/70'>
                        <h3 className='text-[10px] font-black text-slate-400 uppercase tracking-wider'>Preferences</h3>
                    </div>

                    <div className='divide-y-divide-slate-100 px-6 text-sm text-slate-700'>
                        <div className='flex justify-between items-center py-5 gap-4'>
                            <div className='space-y-1 pl-1'>
                                <span className='font-bold text-slate-800 text-sm md:text-base tracking-tight flex items-center gap-2'>
                                    <span className='text-base md:text-lg'>🔔</span>
                                    Enable Notifications
                                </span>
                                <p className='text-xs text-slate-400 font-medium leading-relaxed max-w-md'>Receive alerts about exam schedules, new admissions and system announcements.</p>
                            </div>

                            <button onClick={() => setNotifications(!notifications)}
                                className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 focus:outline-none shrink-0 ${notifications ? 'bg-sky-600' : 'bg-slate-200'
                                    }`}
                            >
                                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${notifications ? 'translate-x-5' : 'translate-x-0'
                                    }`}
                                />
                            </button>
                        </div>

                        <div className='flex justify-between items-center py-5 gap-4'>
                            <div className='space-y-1 pl-1'>
                                <span className='font-bold text-slate-800 text-sm md:text-base tracking-tight flex items-center gap-2'>
                                    <span className='text-base md:text-lg'>📩</span>
                                    Email Updates
                                </span>
                                <p className='text-xs text-slate-400 font-medium leading-relaxed max-w-md'>Get weekly summary reports, student metrics, and updates straight to your inbox.</p>
                            </div>

                            <button onClick={() => setEmailUpdates(!emailUpdates)}
                                className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 focus:outline-none shrink-0 ${emailUpdates ? 'bg-sky-600' : 'bg-slate-200'
                                    }`}
                            >
                                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${emailUpdates ? 'translate-x-5' : 'translate-x-0'
                                    }`}
                                />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Settings
