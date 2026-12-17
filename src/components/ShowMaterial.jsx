import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function ShowMaterial() {
    const navigate = useNavigate();
    const [userRole, setUserRole] = useState('teacher');
    const [materials, setMaterials] = useState([]);

    useEffect(() => {
        const role = localStorage.getItem('user_role') || 'teacher';
        setUserRole(role);

        const saved = localStorage.getItem('school_materials');
        if (saved) {
            setMaterials(JSON.parse(saved));
        }
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this material?")) {
            const updated = materials.filter(m => m.id !== id);
            setMaterials(updated);
            localStorage.setItem('school_materials', JSON.stringify(updated));
        }
    };

    const handleOpenPreview = (fileData) => {
        if (!fileData) return;
        const newWindow = window.open();
        if (newWindow) {
            newWindow.document.write(`<iframe src="${fileData}" style="border:none; width:100%; height:100vh;"></iframe>`);
        }
    };




    return (
        <>
            <div className='space-y-8 p-4 md:p-6 max-w-7xl mx-auto'>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-xl text-white'>
                    <div>
                        <h2 className='text-2xl font-black tracking-tight'>Show Material (Student View)</h2>
                        <p className='text-xs text-slate-400 mt-1 font-medium'>View, open and download all uploaded syllabus materials</p>
                    </div>

                    {(userRole === 'teacher') && (
                        <button onClick={() => navigate('/layout/uploadMaterial')}
                            className='bg-sky-600 hover:bg-sky-700 text-white px-5 py-3 rounded-2xl text-xs font-bold shadow-lg transition-all flex items-center gap-2 cursor-pointer'>
                            + Upload New Material
                        </button>
                    )}
                </div>



                {materials.length === 0 ? (
                    <div className='text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200'>
                        <p className='text-sm text-slate-400 font-medium'>No materials found.</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {materials.map((m) => (
                            <div key={m.id} className='bg-white rounded-3xl p-5 border border-slate-100 flex justify-between items-center hover:shadow-md transition-all duration-200 pl-6 relative overflow-hidden group'>
                                <div className='absolute top-0 left-0 w-1.5 h-full bg-sky-500 rounded-l-3xl'></div>
                                <div className='flex items-center gap-4 pl-1'>
                                    <div className='text-2xl'>{m.type === 'pdf' ? '📄' : '🖼️'}</div>
                                    <div>
                                        <h4 onClick={() => handleOpenPreview(m.fileData)} className='font-bold text-slate-800 text-base tracking-tight hover:text-sky-600 cursor-pointer transition-colors capitalize'>{m.title}</h4>
                                        <p className='text-[10px] text-slate-400 font-medium mt-1'>
                                            By: <span className='text-slate-600 font-semibold'>{m.uploadedBy}</span> • {m.date}
                                        </p>
                                    </div>
                                </div>


                                <div className='flex items-center gap-2 shrink-0'>
                                    {m.fileData && (
                                        <>
                                            <button onClick={() => handleOpenPreview(m.fileData)}
                                                className='text-xs font-bold text-sky-600 bg-sky-50 hover:bg-sky-100 px-3 py-2 rounded-xl transition-colors text-center cursor-pointer'>
                                                📂 Open
                                            </button>

                                            <a href={m.fileData} download={m.title || "material"}
                                                className='text-xs font-bold text-emerald-600 bg-emerald-50 hover:bg-emerald-100 px-3 py-2 rounded-xl transition-colors text-center cursor-pointer'>
                                                📥 Download
                                            </a>
                                        </>
                                    )}

                                    {(userRole === 'teacher') && (
                                        <button onClick={() => handleDelete(m.id)}
                                            className='text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 px-3 py-2 rounded-xl transition-colors cursor-pointer'>
                                            🗑️
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    )
}

export default ShowMaterial
