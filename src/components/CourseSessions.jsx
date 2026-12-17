import React, { useEffect, useState } from 'react'

function CourseSessions() {
    const [userRole, setUserRole] = useState('admin');
    const [sessions, setSessions] = useState(() => {
        const savedSessions = localStorage.getItem('course_sessions');
        return savedSessions ? JSON.parse(savedSessions) : [
            { id: 1, time: "09:00 AM", subject: "Maths", className: "Class 10", status: "Live" },
            { id: 2, time: "10:00 AM", subject: "Science", className: "Class 9", status: "Up Next" }
        ];
    });

    const [showForm, setShowForm] = useState(false);
    const [newTime, setNewTime] = useState("");
    const [newSubject, setNewSubject] = useState("");
    const [newClass, setNewClass] = useState("");
    const [newStatus, setNewStatus] = useState("Up Next");

    useEffect(() => {
        const role = localStorage.getItem('user_role') || 'admin';
        setUserRole(role);
    }, []);

    useEffect(() => {
        localStorage.setItem('course_sessions', JSON.stringify(sessions));
    }, [sessions]);

    const canManage = userRole === 'admin' || userRole === 'teacher';

    const formatTime12Hour = (time24) => {
        if (!time24) return "";
        if (time24.includes('AM') || time24.includes('PM')) return time24;
        const [hours, minutes] = time24.split(':');
        let h = parseInt(hours, 10);
        const ampm = h >= 12 ? 'PM' : 'AM';
        h = h % 12 || 12;
        return `${h.toString().padStart(2, '0')}:${minutes} ${ampm}`;
    };

    const handleAddSession = (e) => {
        e.preventDefault();
        if (!canManage) return;
        if (!newTime.trim() || !newSubject.trim() || !newClass.trim()) return;

        const newSession = {
            id: Date.now(),
            time: formatTime12Hour(newTime),
            subject: newSubject.trim(),
            className: newClass.trim(),
            status: newStatus
        };

        setSessions([...sessions, newSession]);
        setNewTime("");
        setNewSubject("");
        setNewClass("");
        setNewStatus("Up Next");
        setShowForm(false);
    };

    const handleStatusToggle = (id) => {
        if (!canManage) return;
        setSessions(sessions.map(session => 
            session.id === id 
                ? { ...session, status: session.status === 'Live' ? 'Up Next' : 'Live' } 
                : session
        ));
    };

    const handleDeleteSession = (id) => {
        if (!canManage) return;
        if (window.confirm("Are you sure you want to delete this session?")) {
            setSessions(sessions.filter(session => session.id !== id));
        }
    };

    return (
        <div className='space-y-6 p-4 md:p-6 max-w-7xl mx-auto w-full box-border'>
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 p-5 md:p-6 rounded-3xl border border-slate-800 shadow-xl shadow-slate-950/20 w-full'>
                <div>
                    <h2 className='text-xl md:text-2xl font-black text-white tracking-tight'>Course Sessions</h2>
                    <p className='text-xs md:text-sm text-slate-400 mt-1 font-medium'>Schedule, monitor and manage daily live classes and upcoming lectures</p>
                </div>

                {canManage && (
                    <button 
                        onClick={() => setShowForm(!showForm)}
                        className={`w-full sm:w-auto px-5 py-3 text-xs font-bold rounded-2xl transition-all duration-200 shadow-lg flex items-center justify-center gap-2 cursor-pointer shrink-0 ${
                            showForm
                                ? "bg-rose-500 text-white hover:bg-rose-600 shadow-rose-600/10"
                                : "bg-sky-600 text-white hover:bg-sky-700 shadow-sky-600/20"
                        }`}
                    >
                        {showForm ? '✖ Cancel' : '+ Add Session'}
                    </button>
                )}
            </div>

            {showForm && canManage && (
                <form onSubmit={handleAddSession} className='bg-white p-5 md:p-6 rounded-3xl border border-slate-200 space-y-5 shadow-xl shadow-slate-100/50 w-full'>
                    <div className='border-b border-slate-100 pb-3'>
                        <h3 className='text-base md:text-lg font-black text-slate-800'>Schedule New Session</h3>
                        <p className='text-xs text-slate-400'>Enter class time, subject, and batch details.</p>
                    </div>

                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5'>
                        <div className='space-y-1.5'>
                            <label className='block text-[11px] font-bold text-slate-500 uppercase tracking-wider'>Time *</label>
                            <input 
                                type='time'
                                value={newTime}
                                onChange={(e) => setNewTime(e.target.value)}
                                className='w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all'
                                required
                            />
                        </div>

                        <div className='space-y-1.5'>
                            <label className='block text-[11px] font-bold text-slate-500 uppercase tracking-wider'>Subject *</label>
                            <input 
                                type='text'
                                placeholder='e.g., Maths'
                                value={newSubject}
                                onChange={(e) => setNewSubject(e.target.value)}
                                className='w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
                                required
                            />
                        </div>

                        <div className='space-y-1.5'>
                            <label className='block text-[11px] font-bold text-slate-500 uppercase tracking-wider'>Class *</label>
                            <input 
                                type='text'
                                placeholder='e.g., Class 10'
                                value={newClass}
                                onChange={(e) => setNewClass(e.target.value)}
                                className='w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
                                required
                            />
                        </div>

                        <div className='space-y-1.5'>
                            <label className='block text-[11px] font-bold text-slate-500 uppercase tracking-wider'>Status</label>
                            <select
                                value={newStatus}
                                onChange={(e) => setNewStatus(e.target.value)}
                                className='w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all'
                            >
                                <option value="Up Next">Up Next</option>
                                <option value="Live">Live</option>
                            </select>
                        </div>
                    </div>

                    <div className='flex flex-col sm:flex-row justify-end gap-3 pt-2'>
                        <button 
                            type='button'
                            onClick={() => setShowForm(false)}
                            className='w-full sm:w-auto px-5 py-3 bg-slate-100 text-slate-600 text-xs font-bold rounded-2xl hover:bg-slate-200 transition uppercase tracking-wider cursor-pointer'
                        >
                            Cancel
                        </button>
                        <button 
                            type='submit'
                            className='w-full sm:w-auto px-6 py-3 bg-sky-600 text-white text-xs font-bold rounded-2xl hover:bg-sky-700 transition shadow-md shadow-sky-600/10 uppercase tracking-wider cursor-pointer'
                        >
                            Save Session Details
                        </button>
                    </div>
                </form>
            )}

            <div className='space-y-4 w-full'>
                {sessions.length === 0 ? (
                    <div className='text-center py-16 bg-white rounded-3xl border border-dashed border-slate-200'>
                        <p className='text-sm text-slate-400 font-medium'>No Sessions scheduled yet.</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 gap-4'>
                        {sessions.map((session) => (
                            <div 
                                key={session.id} 
                                className='bg-white rounded-3xl p-4 sm:p-5 shadow-sm border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group hover:shadow-md hover:shadow-slate-100/80 hover:border-slate-200/60 transition-all duration-200'
                            >
                                <div className='flex items-center gap-3.5 sm:gap-4'>
                                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-lg shrink-0 ${
                                        session.status === 'Live' ? 'bg-sky-50 text-sky-600' : 'bg-slate-50 text-slate-500'
                                    }`}>
                                        ⏰
                                    </div>

                                    <div>
                                        <div className='flex flex-wrap items-center gap-2'>
                                            <span className='font-bold text-slate-800 text-base tracking-tight'>{session.subject}</span>
                                            <span className='text-[10px] font-bold text-sky-700 bg-sky-50/70 border border-sky-100 px-2 py-0.5 rounded-md'>
                                                {session.className}
                                            </span>
                                        </div>
                                        <p className='text-xs text-slate-400 font-medium mt-0.5'>Scheduled Time: {session.time}</p>
                                    </div>
                                </div>

                                <div className='flex items-center justify-between sm:justify-end w-full sm:w-auto gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0'>
                                    <button
                                        type='button'
                                        onClick={() => handleStatusToggle(session.id)}
                                        disabled={!canManage}
                                        title={canManage ? "Click to toggle Live / Up Next" : ""}
                                        className={`text-[10px] uppercase tracking-wider font-extrabold px-3.5 py-2 rounded-xl border transition-all ${
                                            canManage ? 'cursor-pointer' : 'cursor-default'
                                        } ${
                                            session.status === 'Live'
                                                ? 'bg-sky-500 text-white border-sky-500 shadow-sm'
                                                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200/70'
                                        }`}
                                    >
                                        {session.status}
                                    </button>
                                    
                                    {canManage && (
                                        <button 
                                            onClick={() => handleDeleteSession(session.id)}
                                            title="Delete Session"
                                            className='p-2 rounded-xl text-rose-500 hover:bg-rose-50 transition-all duration-200 cursor-pointer sm:opacity-0 sm:group-hover:opacity-100'
                                        >
                                            🗑
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default CourseSessions;
