import React, { useState, useEffect } from 'react';

function Examinations() {
  const userRole = localStorage.getItem('user_role') || 'admin';
  const canManageExams = userRole === 'admin' || userRole === 'teacher';

  const defaultExams = [
    {
      id: 1,
      title: 'First Semester Timetable',
      startDate: '14 December, 2026',
      schedule: [
        { date: '14-12-2026', day: 'Monday', time: '10:00 AM - 12:00 PM', subject: 'Maths' },
        { date: '15-12-2026', day: 'Tuesday', time: '10:00 AM - 12:00 PM', subject: 'Gujarati' },
        { date: '16-12-2026', day: 'Wednesday', time: '10:00 AM - 12:00 PM', subject: 'Science' },
        { date: '17-12-2026', day: 'Thursday', time: '10:00 AM - 12:00 PM', subject: 'English' },
        { date: '18-12-2026', day: 'Friday', time: '10:00 AM - 12:00 PM', subject: 'Hindi' }
      ]
    }
  ];

  const [examinationsData, setExaminationsData] = useState(() => {
    const saved = localStorage.getItem('school_exams');
    return saved ? JSON.parse(saved) : defaultExams;
  });

  useEffect(() => {
    localStorage.setItem('school_exams', JSON.stringify(examinationsData));
  }, [examinationsData]);

  const [selectedExamId, setSelectExamId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingExamId, setEditingExamId] = useState(null);

  const [title, setTitle] = useState('');
  const [startDate, setStartDate] = useState('');
  const [scheduleRows, setScheduleRows] = useState([
    { date: '', day: '', time: '', subject: '' }
  ]);

  const activeExam = examinationsData.find(exam => exam.id === selectedExamId);

  const handleRowChange = (index, field, value) => {
    const updatedRows = [...scheduleRows];
    updatedRows[index][field] = value;

    if (field === 'date' && value) {
      const dateObj = new Date(value);
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      updatedRows[index].day = days[dateObj.getDay()];
    }

    setScheduleRows(updatedRows);
  };

  const addScheduleRow = () => {
    setScheduleRows([...scheduleRows, { date: '', day: '', time: '', subject: '' }]);
  };

  const removeScheduleRow = (index) => {
    if (scheduleRows.length > 1) {
      setScheduleRows(scheduleRows.filter((_, i) => i !== index));
    }
  };

  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}-${month}-${year}`;
  };

  const formatInputDate = (displayDateStr) => {
    if (!displayDateStr) return '';
    const parts = displayDateStr.split('-');
    if (parts.length !== 3) return '';
    const [day, month, year] = parts;
    return `${year}-${month}-${day}`;
  };

  const resetForm = () => {
    setTitle('');
    setStartDate('');
    setScheduleRows([{ date: '', day: '', time: '', subject: '' }]);
    setEditingExamId(null);
    setShowAddForm(false);
  };

  const handleEditClick = (exam) => {
    if (!canManageExams) return;
    setEditingExamId(exam.id);
    setTitle(exam.title);
    setStartDate(exam.startDate);
    setScheduleRows(
      exam.schedule.map(row => ({
        date: formatInputDate(row.date),
        day: row.day,
        time: row.time,
        subject: row.subject
      }))
    );
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveExam = (e) => {
    e.preventDefault();
    if (!canManageExams || !title.trim() || !startDate.trim()) return;

    const formattedSchedule = scheduleRows
      .filter(row => row.date && row.subject)
      .map(row => ({
        date: formatDisplayDate(row.date),
        day: row.day,
        time: row.time || '10:00 AM - 12:00 PM',
        subject: row.subject
      }));

    if (formattedSchedule.length === 0) {
      alert('Please add at least one subject schedule.');
      return;
    }

    if (editingExamId) {
      setExaminationsData(
        examinationsData.map(exam =>
          exam.id === editingExamId
            ? {
                ...exam,
                title: title.trim(),
                startDate: startDate.trim(),
                schedule: formattedSchedule
              }
            : exam
        )
      );
    } else {
      const newExam = {
        id: Date.now(),
        title: title.trim(),
        startDate: startDate.trim(),
        schedule: formattedSchedule
      };
      setExaminationsData([...examinationsData, newExam]);
    }

    resetForm();
  };

  const handleDeleteExam = (id) => {
    if (!canManageExams) return;
    setExaminationsData(examinationsData.filter(exam => exam.id !== id));
    if (selectedExamId === id) setSelectExamId(null);
    if (editingExamId === id) resetForm();
  };

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-7xl mx-auto w-full box-border">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#dbe8d8] p-5 md:p-6 rounded-3xl border border-[#01949a]/20 shadow-lg shadow-[#01949a]/10 w-full">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">Examinations</h2>
          <p className="text-xs md:text-sm text-slate-600 mt-1 font-medium">
            {canManageExams 
              ? 'Manage and view all upcoming exam schedules and timetables.' 
              : 'View all upcoming exam schedules and timetables.'}
          </p>
        </div>

        {canManageExams && (
          <button
            onClick={() => (showAddForm ? resetForm() : setShowAddForm(true))}
            className="bg-[#01949a] hover:bg-[#017a7f] text-white text-xs md:text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-[#01949a]/30 cursor-pointer shrink-0"
          >
            {showAddForm ? '✕ Close Form' : '+ Add New Exam'}
          </button>
        )}
      </div>

      {canManageExams && showAddForm && (
        <form onSubmit={handleSaveExam} className="bg-white p-5 md:p-6 rounded-3xl border border-[#01949a]/20 shadow-xl space-y-5">
          <div className="border-b border-[#dbe8d8] pb-3">
            <h3 className="text-base md:text-lg font-black text-slate-800">
              {editingExamId ? 'Edit Exam Timetable' : 'Create Exam Timetable'}
            </h3>
            <p className="text-xs text-slate-400">
              {editingExamId ? 'Update exam details and subject-wise dates.' : 'Enter exam details and add subject-wise dates.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">Exam Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Second Semester Timetable"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#01949a]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">Start Date Label *</label>
              <input
                type="text"
                required
                placeholder="e.g. 15 March, 2027"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#01949a]"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Subject Schedule</label>
              <button
                type="button"
                onClick={addScheduleRow}
                className="text-xs font-bold text-[#01949a] hover:text-[#017a7f] bg-[#dbe8d8]/60 hover:bg-[#dbe8d8] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                + Add Subject Row
              </button>
            </div>

            {scheduleRows.map((row, index) => (
              <div key={index} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 bg-[#dbe8d8]/25 p-3 rounded-2xl border border-[#01949a]/15 items-center">
                <div className="sm:col-span-3">
                  <input
                    type="date"
                    required
                    value={row.date}
                    onChange={(e) => handleRowChange(index, 'date', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-[#01949a]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <input
                    type="text"
                    readOnly
                    placeholder="Day"
                    value={row.day}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-100 text-slate-500 text-xs focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-3">
                  <input
                    type="text"
                    placeholder="10:00 AM - 12:00 PM"
                    value={row.time}
                    onChange={(e) => handleRowChange(index, 'time', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-[#01949a]"
                  />
                </div>

                <div className="sm:col-span-3">
                  <input
                    type="text"
                    required
                    placeholder="Subject Name"
                    value={row.subject}
                    onChange={(e) => handleRowChange(index, 'subject', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:border-[#01949a]"
                  />
                </div>

                <div className="sm:col-span-1 flex justify-end">
                  {scheduleRows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeScheduleRow(index)}
                      className="text-rose-500 hover:bg-rose-50 p-2 rounded-xl text-xs font-bold cursor-pointer"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold bg-[#01949a] hover:bg-[#017a7f] text-white shadow-md shadow-[#01949a]/20 cursor-pointer"
            >
              {editingExamId ? 'Update Exam Timetable' : 'Save Exam Timetable'}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 w-full">
        {examinationsData.map((exam) => (
          <div 
            key={exam.id} 
            className={`group relative bg-white p-5 md:p-6 rounded-3xl border transition-all duration-300 w-full ${
              selectedExamId === exam.id 
                ? 'border-[#01949a] shadow-xl shadow-[#01949a]/10 ring-1 ring-[#01949a]' 
                : 'border-slate-100 shadow-md shadow-slate-100/50 hover:shadow-xl hover:shadow-[#01949a]/10 hover:border-[#01949a]/40'
            }`}
          >
            <div className="flex flex-col h-full justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="text-base md:text-lg font-bold text-slate-800 tracking-tight group-hover:text-[#01949a] transition-colors duration-200">
                    {exam.title}
                  </h3>
                  {canManageExams && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleEditClick(exam)}
                        className="text-xs text-slate-400 hover:text-[#01949a] transition-colors cursor-pointer px-1.5 py-0.5 rounded hover:bg-[#dbe8d8]/50"
                        title="Edit Exam"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDeleteExam(exam.id)}
                        className="text-xs text-slate-400 hover:text-rose-500 transition-colors cursor-pointer px-1.5 py-0.5 rounded hover:bg-rose-50"
                        title="Delete Exam"
                      >
                        🗑
                      </button>
                    </div>
                  )}
                </div>
                <span className="text-[10px] uppercase tracking-wider text-[#01949a] bg-[#dbe8d8]/70 px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 font-bold border border-[#01949a]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#01949a] animate-pulse"></span>
                  Starts: {exam.startDate}
                </span>
              </div>

              <div className="pt-3 border-t border-slate-50 flex justify-end">
                <button 
                  onClick={() => setSelectExamId(selectedExamId === exam.id ? null : exam.id)}
                  className={`text-xs font-bold px-3.5 py-2 rounded-xl transition-all duration-200 w-full sm:w-auto text-center cursor-pointer ${
                    selectedExamId === exam.id
                      ? 'bg-[#01949a] text-white hover:bg-[#017a7f]'
                      : 'bg-[#dbe8d8]/60 text-[#01949a] hover:bg-[#dbe8d8]'
                  }`}
                >
                  {selectedExamId === exam.id ? 'Hide Timetable ↑' : 'View Timetable →'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeExam && (
        <div className="bg-white rounded-3xl border border-[#01949a]/20 shadow-xl shadow-[#01949a]/5 overflow-hidden animate-in fade-in zoom-in-95 duration-200 transform-gpu w-full">
          <div className="bg-[#dbe8d8]/60 px-5 md:px-6 py-4 border-b border-[#01949a]/15 flex justify-between items-center gap-4">
            <div>
              <h3 className="font-black text-slate-800 text-sm md:text-base tracking-tight">{activeExam.title}</h3>
              <p className="text-[10px] md:text-[11px] text-slate-600 font-medium mt-0.5">Detailed examination schedule per subject</p>
            </div>
            <button 
              onClick={() => setSelectExamId(null)}
              className="text-xs font-bold text-[#01949a] hover:text-white bg-white hover:bg-[#01949a] px-3 py-1.5 rounded-xl transition-colors shrink-0 cursor-pointer border border-[#01949a]/20"
            >
              Close
            </button>
          </div>

          <div className="w-full overflow-x-auto scrollbar-thin">
            <table className="min-w-full divide-y divide-slate-100 text-left text-xs">
              <thead className="bg-[#dbe8d8]/30 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-4 md:px-6 py-3.5 whitespace-nowrap">Date</th>
                  <th className="px-4 md:px-6 py-3.5 whitespace-nowrap">Day</th>
                  <th className="px-4 md:px-6 py-3.5 whitespace-nowrap">Time</th>
                  <th className="px-4 md:px-6 py-3.5 whitespace-nowrap">Subject</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-50 text-slate-600 font-medium">
                {activeExam.schedule.map((row, index) => (
                  <tr key={index} className="hover:bg-[#dbe8d8]/20 transition-colors group">
                    <td className="px-4 md:px-6 py-3.5 text-slate-900 whitespace-nowrap font-semibold">{row.date}</td>
                    <td className="px-4 md:px-6 py-3.5 whitespace-nowrap text-slate-500">{row.day}</td>
                    <td className="px-4 md:px-6 py-3.5 whitespace-nowrap text-slate-400 font-normal">
                      <span className="inline-block bg-[#dbe8d8]/50 text-slate-700 px-2.5 py-1 rounded-lg text-[11px] whitespace-nowrap font-medium">
                        {row.time}
                      </span>
                    </td>
                    <td className="px-4 md:px-6 py-3.5 font-bold text-[#01949a] whitespace-nowrap text-sm tracking-tight group-hover:text-[#017a7f]">
                      {row.subject}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Examinations;
