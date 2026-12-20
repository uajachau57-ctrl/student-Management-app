import React, { useState, useEffect } from 'react';

function Timetable() {
  const [userRole, setUserRole] = useState('admin');
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const [classes] = useState(() => {
    const saved = localStorage.getItem('school_classes');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Class 8 - Section A', roomNo: '100' },
      { id: 2, name: 'Class 9 - Section B', roomNo: '101' },
      { id: 3, name: 'Class 10 - Section A', roomNo: '102' }
    ];
  });

  const [teachers] = useState(() => {
    const saved = localStorage.getItem('school_teachers');
    return saved ? JSON.parse(saved) : [];
  });

  const [timetables, setTimetables] = useState(() => {
    const saved = localStorage.getItem('school_timetables');
    return saved ? JSON.parse(saved) : [
      { id: 1, className: 'Class 8 - Section A', day: 'Monday', startTime: '10:00 AM', endTime: '11:00 AM', subject: 'Science Lab', teacher: 'Ms. Patel', room: 'Lab-2', type: 'Practical' },
      { id: 2, className: 'Class 8 - Section A', day: 'Monday', startTime: '11:00 AM', endTime: '11:30 AM', subject: 'Recess / Lunch Break', teacher: '-', room: 'Canteen', type: 'Break' }
    ];
  });

  const [selectedClass, setSelectedClass] = useState(classes[0]?.name || 'Class 8 - Section A');
  const [selectedDay, setSelectedDay] = useState('Monday');

  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
    subject: '',
    teacher: '',
    room: '',
    type: 'Lecture'
  });

  const daysOfWeek = [
    { short: 'MON', full: 'Monday' },
    { short: 'TUE', full: 'Tuesday' },
    { short: 'WED', full: 'Wednesday' },
    { short: 'THU', full: 'Thursday' },
    { short: 'FRI', full: 'Friday' },
    { short: 'SAT', full: 'Saturday' }
  ];

  useEffect(() => {
    const role = localStorage.getItem('user_role') || 'admin';
    setUserRole(role);
  }, []);

  useEffect(() => {
    localStorage.setItem('school_timetables', JSON.stringify(timetables));
  }, [timetables]);

  const handleAddLecture = (e) => {
    e.preventDefault();
    if (userRole !== 'admin') return;

    const currentClassObj = classes.find(c => c.name === selectedClass);

    const newLecture = {
      id: Date.now(),
      className: selectedClass,
      day: selectedDay,
      startTime: formData.startTime,
      endTime: formData.endTime,
      subject: formData.subject,
      teacher: formData.type === 'Break' ? '-' : formData.teacher,
      room: formData.room || currentClassObj?.roomNo || 'N/A',
      type: formData.type
    };

    setTimetables([...timetables, newLecture]);
    setFormData({ startTime: '', endTime: '', subject: '', teacher: '', room: '', type: 'Lecture' });
    setIsFormOpen(false);
  };

  const handleDeleteLecture = (id) => {
    if (userRole !== 'admin') return;
    if (window.confirm('Are you sure you want to remove this slot?')) {
      setTimetables(timetables.filter(item => item.id !== id));
    }
  };

  const filteredLectures = timetables.filter(
    item => item.className === selectedClass && item.day === selectedDay
  );

  const getTypeStyle = (type) => {
    if (type === 'Break') {
      return {
        badge: 'bg-amber-100 text-amber-800 border-amber-200',
        dot: 'bg-amber-500 ring-amber-100',
        card: 'bg-amber-50/50 border-amber-200/80'
      };
    }
    if (type === 'Practical') {
      return {
        badge: 'bg-[#01949a]/15 text-[#01949a] border-[#01949a]/30',
        dot: 'bg-[#01949a] ring-[#dbe8d8]',
        card: 'bg-[#dbe8d8]/20 border-[#01949a]/25 hover:border-[#01949a]/60'
      };
    }
    return {
      badge: 'bg-[#dbe8d8] text-[#01949a] border-[#01949a]/25',
      dot: 'bg-[#01949a] ring-[#dbe8d8]',
      card: 'bg-white border-slate-200/80 hover:border-[#01949a]/50'
    };
  };

  return (
    <div className='p-3 sm:p-5 md:p-6 max-w-7xl mx-auto space-y-4 sm:space-y-6'>
      
      <div className='relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#dbe8d8] border border-[#01949a]/20 p-5 sm:p-7 md:p-8 text-slate-900 shadow-lg shadow-[#01949a]/10'>
        <div className='relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sm:gap-6'>
          <div>
            <span className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-widest bg-[#01949a]/15 text-[#01949a] border border-[#01949a]/30 mb-2 sm:mb-3'>
              ✨ Academic Schedule
            </span>
            <h1 className='text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-slate-900'>
              Weekly Class Timetable
            </h1>
            <p className='text-xs sm:text-sm text-slate-600 mt-1 max-w-xl font-medium'>
              {userRole === 'admin' 
                ? 'Design daily lecture timelines, practical labs, and break intervals.' 
                : 'Check your daily class timings, rooms, and faculty details.'}
            </p>
          </div>

          <div className='w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0'>
            <div className='bg-white/70 backdrop-blur-md p-1.5 sm:p-2 rounded-xl sm:rounded-2xl border border-[#01949a]/20 inline-flex sm:flex flex-nowrap lg:flex-wrap gap-1.5 sm:gap-2 min-w-max'>
              {classes.map(cls => (
                <button
                  key={cls.id}
                  onClick={() => setSelectedClass(cls.name)}
                  className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    selectedClass === cls.name
                      ? 'bg-[#01949a] text-white shadow-md shadow-[#01949a]/25'
                      : 'text-slate-700 hover:text-[#01949a] hover:bg-[#dbe8d8]/60'
                  }`}
                >
                  {cls.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {userRole === 'admin' && (
        <div className='lg:hidden'>
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className='w-full py-3.5 px-4 bg-[#01949a] hover:bg-[#017a7f] text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-md shadow-[#01949a]/20 flex items-center justify-between transition-all cursor-pointer'
          >
            <span className='flex items-center gap-2'>
              <span className='w-6 h-6 rounded-lg bg-[#dbe8d8] text-[#01949a] flex items-center justify-center text-sm'>
                ⚡
              </span>
              {isFormOpen ? 'Close Schedule Builder' : `Add Time Slot (${selectedDay})`}
            </span>
            <span className='text-sm font-black'>{isFormOpen ? '✕' : '+'}</span>
          </button>
        </div>
      )}

      <div className={`grid grid-cols-1 ${userRole === 'admin' ? 'lg:grid-cols-12' : 'lg:grid-cols-1'} gap-4 sm:gap-6 items-start`}>
        
        {userRole === 'admin' && (
          <div className={`${isFormOpen ? 'block' : 'hidden'} lg:block lg:col-span-4 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-[#01949a]/20 shadow-sm lg:sticky lg:top-6`}>
            <div className='flex items-center justify-between pb-4 mb-5 border-b border-[#dbe8d8]'>
              <div className='flex items-center gap-3'>
                <div className='w-10 h-10 rounded-2xl bg-[#dbe8d8] text-[#01949a] flex items-center justify-center text-lg font-bold shrink-0'>
                  ⚡
                </div>
                <div>
                  <h3 className='text-base font-black text-slate-800'>Add Time Slot</h3>
                  <p className='text-[11px] font-semibold text-slate-500'>
                    {selectedClass} • {selectedDay}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsFormOpen(false)} 
                className='lg:hidden text-slate-400 hover:text-[#01949a] p-1 text-sm font-bold'
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddLecture} className='space-y-4'>
              <div>
                <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1.5'>
                  Slot Type
                </label>
                <div className='grid grid-cols-3 gap-2'>
                  {['Lecture', 'Practical', 'Break'].map(t => (
                    <button
                      type='button'
                      key={t}
                      onClick={() => setFormData({ ...formData, type: t, subject: t === 'Break' ? 'Recess Break' : '' })}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        formData.type === t
                          ? 'bg-[#01949a] text-white border-[#01949a] shadow-sm'
                          : 'bg-[#dbe8d8]/30 text-slate-700 border-[#01949a]/20 hover:bg-[#dbe8d8]/60'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                <div>
                  <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1'>
                    Start Time *
                  </label>
                  <input
                    type='text'
                    required
                    placeholder='09:00 AM'
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className='w-full px-3.5 py-2.5 bg-[#dbe8d8]/25 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#01949a] focus:bg-white'
                  />
                </div>
                <div>
                  <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1'>
                    End Time *
                  </label>
                  <input
                    type='text'
                    required
                    placeholder='10:00 AM'
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className='w-full px-3.5 py-2.5 bg-[#dbe8d8]/25 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#01949a] focus:bg-white'
                  />
                </div>
              </div>

              <div>
                <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1'>
                  {formData.type === 'Break' ? 'Break Title *' : 'Subject Name *'}
                </label>
                <input
                  type='text'
                  required
                  placeholder={formData.type === 'Break' ? 'e.g. Lunch Break' : 'e.g. Mathematics'}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className='w-full px-3.5 py-2.5 bg-[#dbe8d8]/25 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#01949a] focus:bg-white'
                />
              </div>

              {formData.type !== 'Break' && (
                <div>
                  <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1'>
                    Assign Teacher *
                  </label>
                  {teachers.length > 0 ? (
                    <select
                      required
                      value={formData.teacher}
                      onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                      className='w-full px-3.5 py-2.5 bg-[#dbe8d8]/25 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#01949a] focus:bg-white'
                    >
                      <option value="">-- Select Teacher --</option>
                      {teachers.map(t => (
                        <option key={t.id} value={t.name || `${t.firstName} ${t.lastName}`}>
                          {t.name || `${t.firstName} ${t.lastName}`} ({t.subject})
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type='text'
                      required
                      placeholder='Enter Teacher Name'
                      value={formData.teacher}
                      onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                      className='w-full px-3.5 py-2.5 bg-[#dbe8d8]/25 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#01949a] focus:bg-white'
                    />
                  )}
                </div>
              )}

              <div>
                <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-1'>
                  Room / Location
                </label>
                <input
                  type='text'
                  placeholder='e.g. Room 101 or Science Lab'
                  value={formData.room}
                  onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                  className='w-full px-3.5 py-2.5 bg-[#dbe8d8]/25 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#01949a] focus:bg-white'
                />
              </div>

              <button
                type='submit'
                className='w-full py-3.5 bg-[#01949a] hover:bg-[#017a7f] text-white font-bold text-xs uppercase tracking-widest rounded-2xl shadow-lg shadow-[#01949a]/25 transition-all cursor-pointer mt-2'
              >
                + Add to {selectedDay}
              </button>
            </form>
          </div>
        )}

        <div className={`${userRole === 'admin' ? 'lg:col-span-8' : 'w-full'} space-y-4 sm:space-y-5`}>
          
          <div className='bg-white p-1.5 sm:p-2 rounded-2xl border border-[#01949a]/20 shadow-sm overflow-x-auto'>
            <div className='grid grid-cols-6 gap-1.5 sm:gap-2 min-w-96 sm:min-w-0'>
              {daysOfWeek.map(d => (
                <button
                  key={d.full}
                  onClick={() => setSelectedDay(d.full)}
                  className={`py-2 sm:py-2.5 px-2 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer ${
                    selectedDay === d.full
                      ? 'bg-[#01949a] text-white shadow-md shadow-[#01949a]/20'
                      : 'text-slate-600 hover:bg-[#dbe8d8]/60 hover:text-[#01949a]'
                  }`}
                >
                  <span className='text-[10px] font-extrabold tracking-widest opacity-80'>{d.short}</span>
                  <span className='text-[11px] sm:text-xs font-bold mt-0.5'>{d.full}</span>
                </button>
              ))}
            </div>
          </div>

          <div className='bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-[#01949a]/20 shadow-sm'>
            <div className='flex flex-wrap justify-between items-center gap-2 pb-4 sm:pb-5 mb-5 sm:mb-6 border-b border-[#dbe8d8]'>
              <div>
                <h2 className='text-lg sm:text-xl font-black text-slate-800'>{selectedDay}'s Timeline</h2>
                <p className='text-[11px] sm:text-xs font-semibold text-slate-500 mt-0.5'>
                  Showing schedule for {selectedClass}
                </p>
              </div>
              <span className='px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold bg-[#dbe8d8] text-[#01949a] border border-[#01949a]/20'>
                {filteredLectures.length} {filteredLectures.length === 1 ? 'Slot' : 'Slots'}
              </span>
            </div>

            {filteredLectures.length === 0 ? (
              <div className='text-center py-12 sm:py-16 px-4 bg-[#dbe8d8]/25 rounded-2xl sm:rounded-3xl border border-dashed border-[#01949a]/30'>
                <div className='text-3xl sm:text-4xl mb-3'>📭</div>
                <p className='text-sm font-bold text-slate-700'>No Schedule Found</p>
                <p className='text-xs text-slate-500 mt-1 max-w-xs mx-auto'>
                  No lectures or activities added for {selectedClass} on {selectedDay}.
                </p>
              </div>
            ) : (
              <div className='relative pl-5 sm:pl-8 border-l-2 border-[#01949a]/30 space-y-4 sm:space-y-6 ml-1.5 sm:ml-2'>
                {filteredLectures.map((lec) => {
                  const style = getTypeStyle(lec.type);
                  return (
                    <div key={lec.id} className='relative group'>
                      <span className={`absolute -left-7 sm:-left-10 top-4 sm:top-5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full ring-4 ${style.dot} transition-transform group-hover:scale-125`}></span>

                      <div className={`p-4 sm:p-5 rounded-xl sm:rounded-2xl border transition-all shadow-sm hover:shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 ${style.card}`}>
                        <div className='space-y-2'>
                          <div className='flex flex-wrap items-center gap-1.5 sm:gap-2'>
                            <span className='text-[11px] sm:text-xs font-black text-slate-800 bg-[#dbe8d8]/70 px-2.5 sm:px-3 py-1 rounded-lg'>
                              🕒 {lec.startTime} - {lec.endTime}
                            </span>
                            <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 sm:px-2.5 py-1 rounded-lg border ${style.badge}`}>
                              {lec.type || 'Lecture'}
                            </span>
                            <span className='text-[10px] sm:text-[11px] font-bold text-slate-600 bg-slate-100/90 px-2 sm:px-2.5 py-1 rounded-lg'>
                              📍 {lec.room}
                            </span>
                          </div>

                          <h4 className='text-base sm:text-lg font-black text-slate-800 tracking-tight'>
                            {lec.subject}
                          </h4>

                          {lec.type !== 'Break' && (
                            <p className='text-xs font-bold text-slate-500 flex items-center gap-1.5'>
                              <span className='w-5 h-5 rounded-full bg-[#dbe8d8] text-[#01949a] inline-flex items-center justify-center text-[10px] shrink-0'>
                                👩‍🏫
                              </span>
                              <span className='truncate'>Faculty: <strong className='text-slate-700'>{lec.teacher}</strong></span>
                            </p>
                          )}
                        </div>

                        {userRole === 'admin' && (
                          <button
                            onClick={() => handleDeleteLecture(lec.id)}
                            className='w-full sm:w-auto text-center text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-600 hover:text-white px-4 py-2 rounded-xl transition-colors cursor-pointer shrink-0 mt-1 sm:mt-0'
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Timetable;
