import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function TeacherForm() {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [userRole, setUserRole] = useState('admin');
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    maritalStatus: "",
    birthday: "",
    phone: "",
    streetAddress: "",
    streetAddress2: "",
    city: "",
    region: "",
    postalCode: "",
    country: "India",
    email: "",
    password: "",
    subject: "",
    classTeacher: "",
    qualification: "",
    joiningDate: ""
  });

  useEffect(() => {
    const role = localStorage.getItem('user_role') || 'admin';
    setUserRole(role);
    
    if (role === 'teacher') {
      navigate('/layout/teacherlist'); 
    }

    if (id) {
      const saved = localStorage.getItem('school_teachers');
      if (saved) {
        const list = JSON.parse(saved);
        const currentTeacher = list.find(t => t.id === parseInt(id));
        if (currentTeacher) {
          const nameParts = currentTeacher.name ? currentTeacher.name.split(' ') : [];

          setFormData({
            firstName: currentTeacher.firstName || nameParts[0] || "",
            lastName: currentTeacher.lastName || nameParts.slice(1).join(' ') || "",
            gender: currentTeacher.gender || "",
            maritalStatus: currentTeacher.maritalStatus || "",
            birthday: currentTeacher.birthday || "",
            phone: currentTeacher.phone || "",
            streetAddress: currentTeacher.streetAddress || currentTeacher.address || "",
            streetAddress2: currentTeacher.streetAddress2 || "",
            city: currentTeacher.city || "",
            region: currentTeacher.region || "",
            postalCode: currentTeacher.postalCode || "",
            country: currentTeacher.country || "India",
            email: currentTeacher.email || "",
            password: currentTeacher.password || "",
            subject: currentTeacher.subject || "",
            classTeacher: currentTeacher.classTeacher || "",
            qualification: currentTeacher.qualification || "",
            joiningDate: currentTeacher.joiningDate || ""
          });
        }
      }
    }
  }, [id, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (userRole === 'teacher') return;

    if (formData.phone.length !== 10) {
      setError('Contact Number બરાબર 10 આંકડાનો હોવો જોઈએ.');
      return;
    }

    const saved = localStorage.getItem('school_teachers');
    let list = saved ? JSON.parse(saved) : [];

    const fullAddress = [
      formData.streetAddress,
      formData.streetAddress2,
      formData.city,
      formData.region,
      formData.postalCode,
      formData.country
    ].filter(Boolean).join(', ');

    const teacherData = {
      ...formData,
      name: `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim(),
      address: fullAddress
    };

    if (id) {
      list = list.map(t => t.id === parseInt(id) ? { ...t, ...teacherData } : t);
    } else {
      const newTeacher = { id: Date.now(), ...teacherData };
      list.push(newTeacher);
    }

    localStorage.setItem('school_teachers', JSON.stringify(list));
    navigate('/layout/teacherlist'); 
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
              {id ? 'Edit Teacher Profile' : 'Create Teacher Profile'}
            </h3>
            <p className='text-xs sm:text-sm text-slate-400 mt-1'>
              Fill in the details below to {id ? 'update existing' : 'register a new'} faculty member.
            </p>
          </div>
          
          <button 
            type='button' 
            onClick={() => navigate('/layout/teacherlist')} 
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
                First Name *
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
                Last Name *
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
                Marital Status *
              </label>
              <select 
                required 
                value={formData.maritalStatus} 
                onChange={(e) => setFormData({ ...formData, maritalStatus: e.target.value })}
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all'
              >
                <option value="">Select Status</option>
                <option value="Married">Married</option>
                <option value="Unmarried">Unmarried</option>
              </select>
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Birthday *
              </label>
              <input 
                type='date' 
                required 
                value={formData.birthday} 
                onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Contact Number *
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
                placeholder='9876543210'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Email Address *
              </label>
              <input 
                type='email' 
                required 
                value={formData.email} 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder='john@school.com'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Security Password {id ? '' : '*'}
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
                Qualification *
              </label>
              <input 
                type='text' 
                required 
                value={formData.qualification} 
                onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                placeholder='e.g. M.Sc, B.Ed'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Joining Date *
              </label>
              <input 
                type='date' 
                required 
                value={formData.joiningDate} 
                onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all'
              />
            </div>

            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Assigned Subject *
              </label>
              <input 
                type='text' 
                required 
                value={formData.subject} 
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder='e.g. Physics'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>
            
            <div className='space-y-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Class Incharge *
              </label>
              <input 
                type='text' 
                required 
                value={formData.classTeacher} 
                onChange={(e) => setFormData({ ...formData, classTeacher: e.target.value })}
                placeholder='e.g. Grade 11-B'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />
            </div>

            <div className='space-y-3 md:col-span-2 lg:col-span-3 pt-2'>
              <label className='block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider pl-1'>
                Address *
              </label>
              
              <input 
                type='text' 
                required 
                value={formData.streetAddress} 
                onChange={(e) => setFormData({ ...formData, streetAddress: e.target.value })}
                placeholder='Street Address'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />

              <input 
                type='text' 
                value={formData.streetAddress2} 
                onChange={(e) => setFormData({ ...formData, streetAddress2: e.target.value })}
                placeholder='Street Address Line 2'
                className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
              />

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3.5'>
                <input 
                  type='text' 
                  required 
                  value={formData.city} 
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder='City'
                  className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
                />
                <input 
                  type='text' 
                  required 
                  value={formData.region} 
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  placeholder='Region'
                  className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
                />
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3.5'>
                <input 
                  type='text' 
                  required 
                  value={formData.postalCode} 
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  placeholder='Pin Code'
                  className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all placeholder:text-slate-400'
                />
                <select 
                  value={formData.country} 
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  className='w-full px-4 py-3 sm:py-3.5 bg-slate-50/70 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 focus:bg-white transition-all'
                >
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="Romania">Romania</option>
                </select>
              </div>
            </div>

          </div>

          <div className='pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3'>
            <button 
              type='button'
              onClick={() => navigate('/layout/teacherlist')}
              className='w-full sm:w-auto px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl text-xs uppercase tracking-wider transition-all cursor-pointer'
            >
              Cancel
            </button>
            <button 
              type='submit'
              className='w-full sm:w-auto sm:min-w-200px py-3.5 px-8 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-2xl text-xs uppercase tracking-widest shadow-lg shadow-sky-600/20 active:scale-[0.99] transition-all cursor-pointer'
            >
              {id ? '⚡ Save Changes' : '✨ Add Teacher'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TeacherForm;
