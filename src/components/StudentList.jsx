import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function StudentList({ searchQuery }) {
  const navigate = useNavigate();
  const [userRole, setUserRole] = useState('admin');
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const role = localStorage.getItem('user_role') || 'admin';
    setUserRole(role);

    const saved = localStorage.getItem('school_students');
    if (saved) {
      setStudents(JSON.parse(saved));
    } else {
      const defaultStudents = [
        { id: 1, name: 'Aarav patel', email: "aaravpatel15@gmail.com", password: "aarav15", roll: '12', class: 'Class 10 - B', attendance: '95%' },
        { id: 2, name: 'diya shah', email: "diyashah36@gmail.com", password: "diya36", roll: '05', class: 'Class 9 - A', attendance: '92%' }
      ];
      setStudents(defaultStudents);
      localStorage.setItem('school_students', JSON.stringify(defaultStudents));
    }
  }, []);

  const handleDelete = (id) => {
    if (userRole !== 'admin') return;
    if (window.confirm('Are you sure you want to delete this student?')) {
      const updatedList = students.filter(s => s.id !== id);
      setStudents(updatedList);
      localStorage.setItem('school_students', JSON.stringify(updatedList));
    }
  };

  const filterStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchQuery?.toLowerCase() || '') ||
    s.class.toLowerCase().includes(searchQuery?.toLowerCase() || '')
  );

  return (
    <div className='space-y-8 p-4 md:p-6 max-w-7xl mx-auto'>
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-xl shadow-slate-950/20'>
        <div>
          <h2 className='text-2xl font-black text-white tracking-tight'>Students Management</h2>
          <p className='text-xs text-slate-400 mt-1 font-medium'>Manage school student directory, rolls, and attendance tracking</p>
        </div>
        {(userRole === 'admin' || userRole === 'teacher') && (
          <button onClick={() => navigate('/layout/studentForm')}
            className='bg-sky-600 hover:bg-sky-700 text-white px-5 py-3 rounded-2xl text-xs font-bold shadow-lg shadow-sky-600/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer'>
            + Add New Student
          </button>
        )}
      </div>

      {filterStudents.length === 0 ? (
        <div className='text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200'>
          <p className='text-sm text-slate-400 font-medium'>No students found matching your search.</p>
        </div>
      ) : (
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
          {filterStudents.map(s => (
            <div key={s.id} className='bg-white rounded-3xl p-6 shadow-md shadow-slate-100/50 border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60 group relative overflow-hidden'>
              <div className='absolute top-0 left-0 w-2 h-full bg-sky-500 rounded-l-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-200'></div>

              <div className='space-y-3 w-full sm:w-auto pl-1'>
                <div>
                  <h3 className='font-bold text-slate-800 text-lg capitalize tracking-tight group-hover:text-sky-600 transition-colors duration-200'>{s.name}</h3>
                  <div className='flex flex-wrap gap-2 items-center mt-1.5'>
                    <span className='text-[10px] uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full inline-block font-bold border border-sky-100'>
                      Roll No: {s.roll}
                    </span>
                    <span className='text-[10px] tracking-wider text-slate-600 bg-slate-100 px-3 py-1 rounded-full font-medium border border-slate-200'>
                      {s.email || 'No Email'}
                    </span>
                  </div>
                </div>

                <div className='flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500 pt-1 border-t border-slate-50'>
                  <span className='flex items-center gap-1.5'>
                    <span className='w-1.5 h-1.5 rounded-full bg-sky-500'></span>
                    <strong>Class:</strong> {s.class}
                  </span>
                  <span className='flex items-center gap-1.5'>
                    <span className='w-1.5 h-1.5 rounded-full bg-emerald-500'></span>
                    <strong className="text-emerald-700">Attendance:</strong> {s.attendance}
                  </span>
                </div>
              </div>

              {(userRole === 'admin' || userRole === 'teacher') && (
                <div className='flex sm:flex-col gap-2 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100 justify-end'>
                  <button onClick={() => navigate(`/layout/studentForm/edit/${s.id}`)}
                    className='flex-1 sm:flex-initial text-xs font-bold text-sky-600 bg-sky-50 hover:bg-sky-100 px-4 py-2.5 rounded-xl transition-colors duration-150 text-center cursor-pointer'>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(s.id)}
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


export default StudentList;
