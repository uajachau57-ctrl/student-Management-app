import React, { useEffect, useState } from 'react'

function Classes({ searchQuery }) {

   const [userRole, setUserRole] = useState('admin');
    const [classes, setClasses] = useState(() => {
        const saved = localStorage.getItem('school_classes');
        return saved ? JSON.parse(saved) : [
            { id: 1, name: 'Class 8 - Section A', studentsCount: 35, roomNo: '100' },
            { id: 2, name: 'Class 9 - Section B', studentsCount: 35, roomNo: '101' },
            { id: 3, name: 'Class 10 - Section A', studentsCount: 35, roomNo: '102' }
        ];
    });

    const [showModal, setShowModal] = useState(false);
    const [editingClass, setEditingClass] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        studentsCount: "",
        roomNo: ""
    });

    useEffect(() => {
        const role = localStorage.getItem('user_role') || 'admin';
        setUserRole(role);
    }, []);

    useEffect(() => {
        localStorage.setItem('school_classes', JSON.stringify(classes));
    }, [classes]);

    const handleOpenAdd = () => {
        if (userRole !== 'admin') return;
        setEditingClass(null);
        setFormData({ name: "", studentsCount: "", roomNo: "" });
        setShowModal(true);
    };

    const handleOpenEdit = (cls) => {
        if (userRole !== 'admin') return;
        setEditingClass(cls);
        setFormData({
            name: cls.name,
            studentsCount: cls.studentsCount,
            roomNo: cls.roomNo
        });
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (userRole !== 'admin') return;
        if (window.confirm("Are you sure you want to delete this class?")) {
            setClasses(classes.filter(c => c.id !== id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (userRole !== 'admin') return;
        if (editingClass) {
            setClasses(classes.map(c => c.id === editingClass.id ? { ...c, ...formData, studentsCount: Number(formData.studentsCount) } : c));
        } else {
            const newClass = {
                id: Date.now(),
                ...formData,
                studentsCount: Number(formData.studentsCount)
            };
            setClasses([...classes, newClass]);
        }
        setShowModal(false);
    };

    const filterClasses = classes.filter(c =>
        c.name.toLowerCase().includes(searchQuery?.toLowerCase() || '') ||
        c.roomNo.toString().includes(searchQuery || '')
    );
    return (
        <>
            <div className='space-y-8 p-4 md:p-6 max-w-7xl mx-auto'>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-xl shadow-slate-950/20'>
                    <div>
                        <h2 className='text-2xl font-black text-white tracking-tight'>Classes Overview</h2>
                        <p className='text-xs text-slate-400 mt-1 font-medium'>Manage schiil class structure, student limits, and classroom availability</p>
                    </div>

                    {userRole === 'admin' && (
                        <button onClick={handleOpenAdd}
                            className='bg-sky-600 hover:bg-sky-700 text-white px-5 py-3 rounded-2xl text-xs font-bold shadow-lg shadow-sky-600/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer'>
                            + Add New Class
                        </button>
                    )}
                </div>


                {filterClasses.length === 0 ? (
                    <div className='text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200'>
                        <p className='text-sm text-slate-400 font-medium'>No classes found matching your search.</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                        {filterClasses.map(c => (
                            <div key={c.id} className='bg-white rounded-3xl p-6 shadow-md shadow-slate-100/50 border border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60 group relative overflow-hidden'>
                                <div className='absolute top-0 left-0 w-2 h-full bg-sky-500 rounded-l-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-200'></div>

                                <div className='space-y-3 w-full sm:w-auto pl-1'>
                                    <div>
                                        <h3 className='font-bold text-slate-800 text-lg capitalize tracking-tight group-hover:text-sky-600 transition-colors duration-200'>{c.name}</h3>
                                        <span className='text-[10px] uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full mt-1.5 inline-block font-bold border border-sky-100'>
                                            Room No: {c.roomNo}
                                        </span>
                                    </div>

                                    <div className='flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500 pt-1 border-t border-slate-50'>
                                        <span className='flex items-center gap-1.5'>
                                            <span className='w-1.5 h-1.5 rounded-full bg-sky-500'></span>
                                            <strong>Total Students:</strong> {c.studentsCount}
                                        </span>
                                    </div>
                                </div>

                                {userRole === 'admin' && (
                                    <div className='flex sm:flex-col gap-2 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100 justify-end'>
                                        <button onClick={() => handleOpenEdit(c)}
                                            className='flex-1 sm:flex-initial text-xs font-bold text-sky-600 bg-sky-50 hover:bg-sky-100 px-4 py-2.5 rounded-xl transition-colors duration-150 text-center cursor-pointer'>
                                            Edit
                                        </button>

                                        <button onClick={() => handleDelete(c.id)}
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



            {showModal && userRole === 'admin' && (
                <div className='fixed inset-0 bg-slate-900/40 backdrop-blur-md flex items-center justify-center z-50 p-4 transition-all duration-300'>
                    <div className='bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200 transition-gpu'>
                        <div className='flex justify-between items-center mb-6 pb-2 border-b border-slate-50'>
                            <h3 className='text-xl font-black text-slate-800 tracking-tight'>
                                {editingClass ? '✨ Edit Details' : '📝 Add Class'}
                            </h3>
                            <button onClick={() => setShowModal(false)} className='text-gray-400 hover:text-gray-600 font-bold text-lg focus:outline-none cursor-pointer'>
                                ✖
                            </button>
                        </div>


                        <form onSubmit={handleSubmit} className='space-y-5'>
                            <div className='space-y-1.5'>
                                <label className='block text-[11px] font-bold text-slate-500 uppercase tracking-wider'>Class Name / Section</label>
                                <input type='text' required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder='e.g. Class 8 - Section A'
                                    className='w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all placeholder:text-slate-300'
                                />
                            </div>

                            <div className='space-y-1.5'>
                                <label className='block text-[11px] font-bold text-slate-500 uppercase tracking-wider'>Total Students</label>
                                <input type='number' required value={formData.studentsCount} onChange={(e) => setFormData({ ...formData, studentsCount: e.target.value })}
                                    placeholder='e.g. 35'
                                    className='w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all placeholder:text-slate-300'
                                />
                            </div>


                            <div className='space-y-1.5'>
                                <label className='block text-[11px] font-bold text-slate-500 uppercase tracking-wider'>Room Number</label>
                                <input type='text' required value={formData.roomNo} onChange={(e) => setFormData({ ...formData, roomNo: e.target.value })}
                                    placeholder='e.g. 101'
                                    className='w-full px-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all placeholder:text-slate-300'
                                />
                            </div>


                            <div className='flex justify-end space-x-3 pt-4 border-t border-slate-50'>
                                <button type='button' onClick={() => setShowModal(false)}
                                    className='px-5 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors'>
                                    Cancel
                                </button>
                                <button type='submit'
                                    className='px-5 py-3 bg-sky-600 text-white rounded-2xl text-xs font-bold shadow-md shadow-sky-600/10 hover:bg-sky-700 transition-all'>
                                    {editingClass ? 'Save Changes' : 'Create Class'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </>
    )
}

export default Classes
