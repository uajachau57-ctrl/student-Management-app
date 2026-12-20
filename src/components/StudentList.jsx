import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function StudentList({ searchQuery }) {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState('admin');
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  useEffect(() => {
    const role = localStorage.getItem('user_role') || 'admin';
    setUserRole(role);

    const saved = localStorage.getItem('school_students');
    if (saved) {
      setStudents(JSON.parse(saved));
    } else {
      const defaultStudents = [
        { id: 1, name: 'Aarav Patel', email: 'aaravpatel15@gmail.com', password: 'aarav15', roll: '12', class: 'Class 10 - B', attendance: '95%' },
        { id: 2, name: 'Diya Shah', email: 'diyashah36@gmail.com', password: 'diya36', roll: '05', class: 'Class 9 - A', attendance: '92%' }
      ];
      setStudents(defaultStudents);
      localStorage.setItem('school_students', JSON.stringify(defaultStudents));
    }
  }, []);

  const handleDelete = (id) => {
    if (userRole !== 'admin') return;
    if (window.confirm('Are you sure you want to delete this student?')) {
      const updatedList = students.filter((s) => s.id !== id);
      setStudents(updatedList);
      localStorage.setItem('school_students', JSON.stringify(updatedList));
    }
  };

  const combinedQuery = (localSearch || searchQuery || '').toLowerCase();

  const filterStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(combinedQuery) ||
      s.class.toLowerCase().includes(combinedQuery) ||
      String(s.roll).toLowerCase().includes(combinedQuery);

    const matchesTab =
      activeTab === 'All' || s.class.toLowerCase() === activeTab.toLowerCase();

    return matchesSearch && matchesTab;
  });

  const uniqueClasses = ['All', ...new Set(students.map((s) => s.class))];

  const avgAttendance =
    students.length > 0
      ? Math.round(
          students.reduce((acc, s) => acc + (parseInt(s.attendance, 10) || 0), 0) /
            students.length
        ) + '%'
      : '0%';

  const stats = [
    { label: 'Total students', value: students.length, icon: '🎓', bg: 'bg-blue-50 text-blue-600' },
    { label: 'Active classes', value: new Set(students.map((s) => s.class)).size, icon: '🏫', bg: 'bg-emerald-50 text-emerald-600' },
    { label: 'Avg. attendance', value: avgAttendance, icon: '📊', bg: 'bg-amber-50 text-amber-600' },
    { label: 'Enrolled status', value: students.length, icon: '✅', bg: 'bg-purple-50 text-purple-600' }
  ];

  const canManage = userRole === 'admin' || userRole === 'teacher';

  return (
    <div className="min-h-screen bg-[#f8fafc] p-3 sm:p-5 md:p-8 max-w-7xl mx-auto space-y-5 sm:space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
          Students list
        </h2>
        {canManage && (
          <button
            onClick={() => navigate('/layout/studentForm')}
            className="w-full sm:w-auto justify-center bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-lg text-sm font-semibold shadow-sm transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>+</span> Add student
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-2xs flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-medium text-slate-400 truncate">
                {stat.label}
              </p>
              <p className="text-xl sm:text-2xl font-bold text-slate-800 mt-0.5 sm:mt-1">
                {stat.value}
              </p>
            </div>
            <div
              className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0 ${stat.bg}`}
            >
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 sm:gap-4 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-5 sm:gap-6 overflow-x-auto pb-1 md:pb-0">
          {uniqueClasses.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs sm:text-sm font-semibold whitespace-nowrap pb-2.5 md:pb-3 -mb-13px border-b-2 transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab === 'All' ? 'All students' : tab}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 lg:w-72">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search student, roll, or class..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-xl sm:rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
          <span className="absolute left-3 top-2.5 text-slate-400 text-xs">🔍</span>
        </div>
      </div>

      {filterStudents.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200/80 p-10 text-center text-slate-400 text-sm">
          No students found matching your filter.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filterStudents.map((s, idx) => (
              <div
                key={s.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center shrink-0 uppercase">
                      {s.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-800 text-sm capitalize truncate">
                        {s.name}
                      </h3>
                      <p className="text-xs text-slate-400 truncate">
                        {s.email || 'No email'}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-700 shrink-0">
                    Active
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                      Roll No.
                    </span>
                    <span className="font-bold text-slate-700">{s.roll}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                      Class
                    </span>
                    <span
                      className={`inline-block mt-0.5 px-2 py-0.5 rounded text-[11px] font-semibold ${
                        idx % 3 === 0
                          ? 'bg-amber-100 text-amber-800'
                          : idx % 3 === 1
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-teal-100 text-teal-800'
                      }`}
                    >
                      {s.class}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                      Attendance
                    </span>
                    <span className="font-bold text-slate-700">{s.attendance}</span>
                  </div>
                </div>

                {canManage && (
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => navigate(`/layout/studentForm/edit/${s.id}`)}
                      className="flex-1 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 py-2 rounded-lg transition-colors cursor-pointer text-center"
                    >
                      Edit
                    </button>
                      <button
                        onClick={() => handleDelete(s.id)}
                        className="flex-1 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 py-2 rounded-lg transition-colors cursor-pointer text-center"
                      >
                        Delete
                      </button>
                
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:block bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                    <th className="py-3.5 pl-6 pr-4">Student</th>
                    <th className="py-3.5 px-3 lg:px-4">Roll No.</th>
                    <th className="py-3.5 px-3 lg:px-4">Class</th>
                    <th className="py-3.5 px-3 lg:px-4">Attendance</th>
                    <th className="py-3.5 px-3 lg:px-4">Status</th>
                    {canManage && (
                      <th className="py-3.5 pl-3 pr-6 text-right">Actions</th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filterStudents.map((s, idx) => (
                    <tr key={s.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 pl-6 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0 uppercase">
                            {s.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800 capitalize">
                              {s.name}
                            </div>
                            <div className="text-xs text-slate-400">
                              {s.email || 'No email'}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-3 lg:px-4 font-semibold text-slate-600 whitespace-nowrap">
                        {s.roll}
                      </td>

                      <td className="py-4 px-3 lg:px-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-3 py-1 rounded-md text-xs font-semibold ${
                            idx % 3 === 0
                              ? 'bg-amber-100 text-amber-800'
                              : idx % 3 === 1
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-teal-100 text-teal-800'
                          }`}
                        >
                          {s.class}
                        </span>
                      </td>

                      <td className="py-4 px-3 lg:px-4 text-slate-700 font-semibold whitespace-nowrap">
                        {s.attendance}
                      </td>

                      <td className="py-4 px-3 lg:px-4 whitespace-nowrap">
                        <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-700">
                          Active
                        </span>
                      </td>

                      {canManage && (
                        <td className="py-4 pl-3 pr-6 text-right space-x-2 whitespace-nowrap">
                          <button
                            onClick={() => navigate(`/layout/studentForm/edit/${s.id}`)}
                            className="text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                          >
                            Edit
                          </button>
                            <button
                              onClick={() => handleDelete(s.id)}
                              className="text-xs font-semibold text-rose-600 hover:text-rose-800 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                            >
                              Delete
                            </button>
                    
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default StudentList;
