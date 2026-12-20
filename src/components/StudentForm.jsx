import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function StudentForm() {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [userRole, setUserRole] = useState('admin');
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    birthday: "",
    parentFirstName: "",
    parentLastName: "",
    phone: "",
    address: "",
    email: "",
    password: "",
    currentClass: "",
    rollNo: "",
    attendance: ""
  });

  useEffect(() => {
    const role = localStorage.getItem('user_role') || 'admin';
    setUserRole(role);
    
    if (role !== 'admin' && role !== 'teacher') {
      navigate('/layout/studentList'); 
    }

    if (id) {
      const saved = localStorage.getItem('school_students');
      if (saved) {
        const list = JSON.parse(saved);
        const currentStudent = list.find(s => s.id === parseInt(id));
        if (currentStudent) {
          const nameParts = currentStudent.name ? currentStudent.name.split(' ') : [];
          setFormData({
            firstName: currentStudent.firstName || nameParts[0] || "",
            lastName: currentStudent.lastName || nameParts.slice(1).join(' ') || "",
            gender: currentStudent.gender || "",
            birthday: currentStudent.birthday || "",
            parentFirstName: currentStudent.parentFirstName || "", 
            parentLastName: currentStudent.parentLastName || "",
            phone: currentStudent.phone || "",
            address: currentStudent.address || "",
            email: currentStudent.email || "",
            password: currentStudent.password || "",
            currentClass: currentStudent.currentClass || currentStudent.class || "",
            rollNo: currentStudent.rollNo || currentStudent.roll || "",
            attendance: currentStudent.attendance || ""
          });
        }
      }
    }
  }, [id, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (userRole !== 'admin' && userRole !== 'teacher') return;

    if (formData.phone.length !== 10) {
      setError('Phone Number બરાબર 10 આંકડાનો હોવો જોઈએ.');
      return;
    }

    const saved = localStorage.getItem('school_students');
    let list = saved ? JSON.parse(saved) : [];

    const studentData = {
      ...formData,
      name: `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim(),
      parentName: `${formData.parentFirstName.trim()} ${formData.parentLastName.trim()}`.trim(),
      class: formData.currentClass,
      roll: formData.rollNo
    };

    if (id) {
      list = list.map(s => s.id === parseInt(id) ? { ...s, ...studentData } : s);
    } else {
      const newStudent = { id: Date.now(), ...studentData };
      list.push(newStudent);
    }

    localStorage.setItem('school_students', JSON.stringify(list));
    navigate('/layout/studentList'); 
  };

  return (
    <div className='w-full min-h-[calc(100vh-6rem)] bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm border border-slate-200/80 flex flex-col justify-between'>
      <div className='w-full'>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-8 pb-5 border-b border-slate-100'>
          <div>
            <div className='flex items-center gap-2'>
              <span className='text-[11px] font-extrabold px-2.5 py-1 bg-sky-50 text-sky-600 border border-sky-100 rounded-lg tracking-wider uppercase'>
                {id ? 'Update' : 'New'}
              </span>
            </div>
            <h3 className='text-xl sm:text-2xl md:text-3xl font-black text-slate-800 tracking-tight mt-2'>
              {id ? 'Edit Student Profile' : 'Create Student Profile'}
            </h3>
            <p className='text-xs sm:text-sm text-slate-400 mt-1'>
              Fill in the details below to {id ? 'update existing' : 'register a new'} student record.
            </p>
          </div>
          
          <button 
            type='button' 
            onClick={() => navigate('/layout/studentList')} 
            className='w-full sm:w-auto text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 px-4 py-2.5 rounded-xl transition-all cursor-pointer text-center'
          >
            ← Cancel & Go Back
          </button>
        </div>

        {error && (
          <p className='text-red-600 bg-red-50 border border-red-200 px-4 py-3 rounded-xl text-sm font-semibold mb-5'>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className='space-y-5 md:space-y-6 w-full'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6'>
            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Student First Name *
              </label>
              <input 
                type='text' 
                required 
                value={formData.firstName} 
                onChange={(e) => {
                  const val = e.target.value;
                  const isValidName = val
                    .split('')
                    .every((ch) => (ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === ' ');
                  if (isValidName) {
                    setFormData({ ...formData, firstName: val });
                  }
                }}
                placeholder='Enter first name'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Student Last Name *
              </label>
              <input 
                type='text'
                required
                value={formData.lastName}
                onChange={(e) => {
                  const val = e.target.value;
                  const isValidName = val
                    .split('')
                    .every((ch) => (ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === ' ');
                  if (isValidName) {
                    setFormData({ ...formData, lastName: val });
                  }
                }}
                placeholder='Enter last name'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Gender *
              </label>
              <div className='grid grid-cols-2 gap-3'>
                <label
                  className={`flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 border rounded-2xl text-sm font-bold cursor-pointer transition-all ${
                    formData.gender === 'Male'
                      ? 'bg-sky-50 border-sky-500 text-sky-700 ring-2 ring-sky-500/20' 
                      : 'bg-slate-50/70 border-slate-200 text-slate-600 hover:bg-slate-100/70'
                  }`}
                >
                  <input 
                    type='radio'
                    name='gender'
                    value='Male'
                    required
                    checked={formData.gender === 'Male'}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className='accent-sky-600 w-4 h-4 cursor-pointer'
                  />
                  <span>Male</span>
                </label>

                <label 
                  className={`flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 border rounded-2xl text-sm font-bold cursor-pointer transition-all ${
                    formData.gender === 'Female' 
                      ? 'bg-pink-50 border-pink-500 text-pink-700 ring-2 ring-pink-500/20' 
                      : 'bg-slate-50/70 border-slate-200 text-slate-600 hover:bg-slate-100/70'
                  }`}
                >
                  <input
                    type='radio'
                    name='gender'
                    value='Female'
                    required
                    checked={formData.gender === 'Female'}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className='accent-pink-600 w-4 h-4 cursor-pointer'
                  />
                  <span>Female</span>
                </label>
              </div>
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Student Birthday *
              </label>
              <input 
                type='date' 
                required 
                value={formData.birthday} 
                onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all '
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Parent First Name *
              </label>
              <input 
                type='text' 
                required 
                value={formData.parentFirstName} 
                onChange={(e) => {
                  const val = e.target.value;
                  const isValidName = val
                    .split('')
                    .every((ch) => (ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === ' ');
                  if (isValidName) {
                    setFormData({ ...formData, parentFirstName: val });
                  }
                }}
                placeholder='Enter parent first name'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Parent Last Name *
              </label>
              <input 
                type='text' 
                required 
                value={formData.parentLastName} 
                onChange={(e) => {
                  const val = e.target.value;
                  const isValidName = val
                    .split('')
                    .every((ch) => (ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === ' ');
                  if (isValidName) {
                    setFormData({ ...formData, parentLastName: val });
                  }
                }}
                placeholder='Enter parent last name'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Phone Number *
              </label>
              <input 
                type='tel' 
                required 
                value={formData.phone} 
                onChange={(e) => {
                  const val = e.target.value;
                  const isValidPhone = val.length <= 10 && val.split('').every((ch) => ch >= '0' && ch <= '9');
                  if (isValidPhone) {
                    setFormData({ ...formData, phone: val });
                  }
                }}
                placeholder='e.g. 9876543210'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Class *
              </label>
              <input 
                type='text' 
                required 
                value={formData.currentClass} 
                onChange={(e) => setFormData({ ...formData, currentClass: e.target.value })}
                placeholder='e.g. Class 10 - A'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Roll Number *
              </label>
              <input 
                type='text' 
                required 
                value={formData.rollNo} 
                onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                placeholder='e.g. 15'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>
                
            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Login Email *
              </label>
              <input 
                type='email' 
                required 
                value={formData.email} 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder='student@example.com'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Password {id ? '' : '*'}
              </label>
              <input 
                type='password' 
                required={!id} 
                value={formData.password} 
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder='••••••••'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Attendance (%) *
              </label>
              <input 
                type='text' 
                required 
                value={formData.attendance} 
                onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                placeholder='e.g. 95%'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2 md:col-span-2 lg:col-span-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Address *
              </label>
              <textarea 
                rows='1'
                required 
                value={formData.address} 
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder='Enter full residential address'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400 resize-none'
              />
            </div>
            
          </div>

          <div className='pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3'>
            <button 
              type='button'
              onClick={() => navigate('/layout/studentList')}
              className='w-full sm:w-auto px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl text-xs uppercase tracking-wider transition-all cursor-pointer'
            >
              Cancel
            </button>
            <button 
              type='submit'
              className='w-full sm:w-auto sm:min-w-200px py-3.5 px-8 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl text-xs uppercase tracking-widest shadow-lg shadow-sky-600/20 active:scale-[0.99] transition-all cursor-pointer'
            >
              {id ? '⚡ Save Changes' : '✨ Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
