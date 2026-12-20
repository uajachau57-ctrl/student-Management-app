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
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#dbe8d8] p-6 rounded-3xl border border-[#01949a]/20 shadow-lg shadow-[#01949a]/10'>
                    <div>
                        <h2 className='text-2xl font-black text-slate-900 tracking-tight'>Show Material (Student View)</h2>
                        <p className='text-xs text-slate-600 mt-1 font-medium'>View, open and download all uploaded syllabus materials</p>
                    </div>

                    {(userRole === 'teacher') && (
                        <button
                            type='button'
                            onClick={() => navigate('/layout/uploadMaterial')}
                            className='bg-[#01949a] hover:bg-[#017a7f] text-white px-5 py-3 rounded-2xl text-xs font-bold shadow-lg shadow-[#01949a]/25 transition-all flex items-center gap-2 cursor-pointer'>
                            + Upload New Material
                        </button>
                    )}
                </div>

                {materials.length === 0 ? (
                    <div className='text-center py-16 bg-[#dbe8d8]/25 rounded-3xl border border-dashed border-[#01949a]/30'>
                        <p className='text-sm text-slate-500 font-medium'>No materials found.</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {materials.map((m) => (
                            <div key={m.id} className='bg-white rounded-3xl p-5 border border-[#01949a]/20 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-lg hover:shadow-[#01949a]/10 hover:border-[#01949a]/50 transition-all duration-200 pl-6 relative overflow-hidden group'>
                                <div className='absolute top-0 left-0 w-1.5 h-full bg-[#01949a] rounded-l-3xl'></div>
                                <div className='flex items-center gap-4 pl-1'>
                                    <div className='w-11 h-11 rounded-2xl bg-[#dbe8d8]/70 text-[#01949a] flex items-center justify-center text-2xl shrink-0'>
                                        {m.type === 'pdf' ? '📄' : '🖼️'}
                                    </div>
                                    <div>
                                        <h4 onClick={() => handleOpenPreview(m.fileData)} className='font-bold text-slate-800 text-base tracking-tight hover:text-[#01949a] cursor-pointer transition-colors capitalize'>{m.title}</h4>
                                        <p className='text-[10px] text-slate-400 font-medium mt-1'>
                                            By: <span className='text-slate-600 font-semibold'>{m.uploadedBy}</span> • {m.date}
                                        </p>
                                    </div>
                                </div>

                                <div className='flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100'>
                                    {m.fileData && (
                                        <>
                                            <button
                                                type='button'
                                                onClick={() => handleOpenPreview(m.fileData)}
                                                className='text-xs font-bold text-[#01949a] bg-[#dbe8d8]/70 hover:bg-[#01949a] hover:text-white px-3 py-2 rounded-xl transition-colors text-center cursor-pointer'>
                                                📂 Open
                                            </button>

                                            <a href={m.fileData} download={m.title || "material"}
                                                className='text-xs font-bold text-white bg-[#01949a] hover:bg-[#017a7f] px-3 py-2 rounded-xl transition-colors text-center cursor-pointer shadow-sm shadow-[#01949a]/20'>
                                                📥 Download
                                            </a>
                                        </>
                                    )}

                                    {(userRole === 'teacher') && (
                                        <button
                                            type='button'
                                            onClick={() => handleDelete(m.id)}
                                            className='text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-600 hover:text-white px-3 py-2 rounded-xl transition-colors cursor-pointer'>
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
