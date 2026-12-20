import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TeacherList({ searchQuery }) {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState('admin');
  const [teachers, setTeacher] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [localSearch, setLocalSearch] = useState('');

  useEffect(() => {
    const role = localStorage.getItem('user_role') || 'admin';
    setUserRole(role);

    const saved = localStorage.getItem('school_teachers');
    if (saved) {
      setTeacher(JSON.parse(saved));
    } else {
      const defaultTeachers = [
        { id: 1, name: "Harsh Joshi", email: "harsh@gmail.com", password: "harsh123", subject: "Maths", classTeacher: "Class 10 - A", phone: "94260 20763" },
        { id: 2, name: "Bavanaben Vyas", email: "bavana@gmail.com", password: "bavana456", subject: "Science", classTeacher: "Class 9 - B", phone: "94265 75626" }
      ];
      setTeacher(defaultTeachers);
      localStorage.setItem('school_teachers', JSON.stringify(defaultTeachers));
    }
  }, []);

  const handleDelete = (id) => {
    if (userRole !== 'admin') return;
    if (window.confirm("Are you sure you want to delete this teacher?")) {
      const updatedList = teachers.filter(t => t.id !== id);
      setTeacher(updatedList);
      localStorage.setItem('school_teachers', JSON.stringify(updatedList));
    }
  };

  const combinedQuery = (localSearch || searchQuery || "").toLowerCase();

  const filterTeachers = teachers.filter(t => {
    const matchesSearch =
      t.name.toLowerCase().includes(combinedQuery) ||
      t.subject.toLowerCase().includes(combinedQuery) ||
      (t.classTeacher && t.classTeacher.toLowerCase().includes(combinedQuery));

    const matchesTab =
      activeTab === 'All' ||
      t.subject.toLowerCase() === activeTab.toLowerCase();

    return matchesSearch && matchesTab;
  });

  const uniqueSubjects = ['All', ...new Set(teachers.map(t => t.subject))];

  const stats = [
    { label: "Total teachers", value: teachers.length, icon: "👩‍🏫", bg: "bg-blue-50 text-blue-600" },
    { label: "Subjects covered", value: new Set(teachers.map(t => t.subject)).size, icon: "📚", bg: "bg-emerald-50 text-emerald-600" },
    { label: "Assigned classes", value: new Set(teachers.map(t => t.classTeacher)).size, icon: "🏫", bg: "bg-amber-50 text-amber-600" },
    { label: "Active status", value: teachers.length, icon: "✅", bg: "bg-purple-50 text-purple-600" }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] p-3 sm:p-5 md:p-8 max-w-7xl mx-auto space-y-5 sm:space-y-6 font-sans">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
          Teachers list
        </h2>
        {userRole === 'admin' && (
          <button
            onClick={() => navigate('/layout/teacherForm')}
            className="w-full sm:w-auto justify-center bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-lg text-sm font-semibold shadow-sm transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>+</span> Add teacher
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
              <p className="text-[11px] sm:text-xs font-medium text-slate-400 truncate">{stat.label}</p>
              <p className="text-xl sm:text-2xl font-bold text-slate-800 mt-0.5 sm:mt-1">{stat.value}</p>
            </div>
            <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0 ${stat.bg}`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 sm:gap-4 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-5 sm:gap-6 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          {uniqueSubjects.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs sm:text-sm font-semibold whitespace-nowrap pb-2.5 md:pb-3 -mb-13px border-b-2 transition-colors cursor-pointer capitalize ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab === 'All' ? 'All teachers' : tab}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 lg:w-72">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search teacher or subject..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-xl sm:rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
          <span className="absolute left-3 top-2.5 text-slate-400 text-xs">🔍</span>
        </div>
      </div>

      {/* Empty State */}
      {filterTeachers.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200/80 p-10 text-center text-slate-400 text-sm">
          No teachers found matching your filter.
        </div>
      ) : (
        <>
          {/* MOBILE VIEW: Clean Stacked Cards (Hidden on iPad/Desktop md+) */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filterTeachers.map((t, idx) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center shrink-0 uppercase">
                      {t.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-800 text-sm capitalize truncate">{t.name}</h3>
                      <p className="text-xs text-slate-400 truncate">{t.email || 'No email'}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-700 shrink-0">
                    Active
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Subject</span>
                    <span
                      className={`inline-block mt-0.5 px-2 py-0.5 rounded text-[11px] font-semibold ${
                        idx % 3 === 0
                          ? 'bg-amber-100 text-amber-800'
                          : idx % 3 === 1
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-teal-100 text-teal-800'
                      }`}
                    >
                      {t.subject}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Class</span>
                    <span className="font-bold text-slate-700 block mt-0.5">{t.classTeacher}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">Phone</span>
                    <span className="font-semibold text-slate-700 block mt-0.5 truncate">{t.phone}</span>
                  </div>
                </div>

                {userRole === 'admin' && (
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => navigate(`/layout/teacherForm/edit/${t.id}`)}
                      className="flex-1 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 py-2 rounded-lg transition-colors cursor-pointer text-center"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="flex-1 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 py-2 rounded-lg transition-colors cursor-pointer text-center"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* IPAD & DESKTOP VIEW: Structured Data Table (md and above) */}
          <div className="hidden md:block bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                    <th className="py-3.5 pl-6 pr-4">Teacher</th>
                    <th className="py-3.5 px-3 lg:px-4">Subject</th>
                    <th className="py-3.5 px-3 lg:px-4">Class Teacher</th>
                    <th className="py-3.5 px-3 lg:px-4">Phone</th>
                    <th className="py-3.5 px-3 lg:px-4">Status</th>
                    {userRole === 'admin' && <th className="py-3.5 pl-3 pr-6 text-right">Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filterTeachers.map((t, idx) => (
                    <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 pl-6 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center shrink-0 uppercase">
                            {t.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-800 capitalize">{t.name}</div>
                            <div className="text-xs text-slate-400">{t.email || 'No email'}</div>
                          </div>
                        </div>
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
                          {t.subject}
                        </span>
                      </td>

                      <td className="py-4 px-3 lg:px-4 text-slate-600 font-medium whitespace-nowrap">
                        {t.classTeacher}
                      </td>

                      <td className="py-4 px-3 lg:px-4 text-slate-600 whitespace-nowrap">
                        {t.phone}
                      </td>

                      <td className="py-4 px-3 lg:px-4 whitespace-nowrap">
                        <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-700">
                          Active
                        </span>
                      </td>

                      {userRole === 'admin' && (
                        <td className="py-4 pl-3 pr-6 text-right space-x-2 whitespace-nowrap">
                          <button
                            onClick={() => navigate(`/layout/teacherForm/edit/${t.id}`)}
                            className="text-xs font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(t.id)}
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

export default TeacherList;
