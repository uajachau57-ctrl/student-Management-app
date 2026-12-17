import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function TeacherList({ searchQuery }) {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState('admin');
  const [teachers, setTeacher] = useState([]);

  useEffect(() => {
    const role = localStorage.getItem('user_role') || 'admin';
    setUserRole(role);

    const saved = localStorage.getItem('school_teachers');
    if (saved) {
      setTeacher(JSON.parse(saved));
    } else {
      const defaultTeachers = [
        { id: 1, name: "harsh Joshi", email: "harsh20@gmail.com", password: "harsh20", subject: "Maths", classTeacher: "class 10 - A", phone: "94260 20763" },
        { id: 2, name: "bavanaben vyas", email: "bavana45@gmail.com", password: "bavana45", subject: "Science", classTeacher: "class 9 - B", phone: "94265 75626" }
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

  const filterTeachers = teachers.filter(t =>
    t.name.toLowerCase().includes(searchQuery?.toLowerCase() || "") ||
    t.subject.toLowerCase().includes(searchQuery?.toLowerCase() || "")
  );

  return (
    <div className='space-y-8 p-4 md:p-6 max-w-7xl mx-auto'>
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 p-6 rounded-3xl border border-emerald-100/50 shadow-sm'>
        <div>
          <h2 className='text-2xl font-black text-white tracking-tight'>Teachers Directory</h2>
          <p className='text-xs text-gray-500 mt-1 font-medium'>View school faculty details</p>
        </div>
        {userRole === 'admin' && (
          <button onClick={() => navigate('/layout/teacherForm')}
            className='bg-sky-700 hover:bg-sky-900 text-white px-5 py-3 rounded-2xl text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer'>
            + Add New Teacher
          </button>
        )}
      </div>

      {filterTeachers.length === 0 ? (
        <div className='text-center py-16 bg-gray-50 rounded-3xl border border-dashed border-gray-200'>
          <p className='text-sm text-gray-400 font-medium'>No teachers found matching your search.</p>
        </div>
      ) : (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {filterTeachers.map(t => (
            <div key={t.id} className='bg-white rounded-3xl p-6 shadow-md shadow-gray-100/50 border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/60 group relative overflow-hidden'>
              <div className='absolute top-0 left-0 w-2 h-full bg-blue-500 rounded-l-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-200'></div>

              <div className='space-y-3 w-full sm:w-auto pl-1'>
                <div className='flex flex-col gap-1'>
                  <h3 className='font-bold text-gray-800 text-lg capitalize tracking-tight group-hover:text-blue-700 transition-colors duration-200'>{t.name}</h3>
                  <div className='flex flex-wrap gap-2 items-center'>
                    <span className='text-[10px] uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full inline-block font-bold border border-emerald-100'>
                      {t.subject}
                    </span>
                    <span className='text-[10px] tracking-wider text-slate-600 bg-slate-100 px-3 py-1 rounded-full font-medium'>
                      {t.email || 'No Email'}
                    </span>
                  </div>
                </div>

                <div className='flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-500 pt-1 border-t border-gray-50'>
                  <span className='flex items-center gap-1.5'>
                    <span className='w-1.5 h-1.5 rounded-full bg-blue-500'></span>
                    <strong>Class:</strong> {t.classTeacher}
                  </span>
                  <span className='flex items-center gap-1.5'>
                    <span className='w-1.5 h-1.5 rounded-full bg-indigo-500'></span>
                    <strong>Phone:</strong> {t.phone}
                  </span>
                </div>
              </div>

              {userRole === 'admin' && (
                <div className='flex sm:flex-col gap-2 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-gray-100 justify-end'>
                  <button onClick={() => navigate(`/layout/teacherForm/edit/${t.id}`)}
                    className='flex-1 sm:flex-initial text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-4 py-2.5 rounded-xl transition-colors duration-150 text-center cursor-pointer'>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(t.id)}
                    className='flex-1 sm:flex-initial text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 px-4 py-2.5 rounded-xl transition-colors duration-150 text-center cursor-pointer'>
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TeacherList;
