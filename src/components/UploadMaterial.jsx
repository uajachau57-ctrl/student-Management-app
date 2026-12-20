import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function UploadMaterial() {
    const navigate = useNavigate();
    const [userRole, setUserRole] = useState('teacher');
    const [title, setTitle] = useState("");
    const [fileType, setFileType] = useState("pdf");
    const [fileBase64, setFileBase64] = useState("");

    useEffect(() => {
        const role = localStorage.getItem('user_role') || 'teacher';
        setUserRole(role);
        if (role !== 'teacher') {
            navigate('/layout/showMaterial')
        }
    }, [navigate]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setFileBase64(reader.result);
        }
        reader.readAsDataURL(file);
    };

    const handleUpload = (e) => {
        e.preventDefault();
        if (!title || !fileBase64) {
            alert("Please fill all details and select a file!");
            return;
        }

        const saved = localStorage.getItem('school_materials');
        const list = saved ? JSON.parse(saved) : [];

        const newMaterial = {
            id: Date.now(),
            title: title,
            type: fileType,
            date: new Date().toLocaleDateString('en-GB'),
            uploadedBy : localStorage.getItem('school_user') || 'Teacher',
            fileData: fileBase64
        };

        localStorage.setItem('school_materials', JSON.stringify([newMaterial, ...list]));
        alert("Material uploaded successfully!");
        navigate('/layout/showMaterial');
    };

  return (
    <>
      <div className='max-w-2xl mx-auto p-4 md:p-8 min-h-[85vh] flex items-center justify-center bg-transparent'>
        <div className='w-full bg-[#01949a] rounded-[2.5rem] p-8 md:p-10 shadow-[0_30px_100px_rgba(1,148,154,0.25)] border border-[#dbe8d8]/25 relative overflow-hidden text-[#dbe8d8]'>
            
            <div className='absolute -top-24 -right-24 w-48 h-48 bg-[#dbe8d8]/15 rounded-full blur-3xl pointer-events-none'></div>
            <div className='absolute -bottom-24 -left-24 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none'></div>

            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-[#dbe8d8]/20'>
                <div>
                    <div className='flex items-center gap-2'>
                        <span className='text-xs font-bold px-2.5 py-1 bg-[#dbe8d8] rounded-lg text-[#01949a] tracking-wider uppercase'>
                            Storage
                        </span>
                    </div>
                    <h3 className='text-2xl font-black text-white tracking-tight mt-2'>
                        📤 Upload Material
                    </h3>
                </div>
                <button 
                    type='button' 
                    onClick={() => navigate('/layout/showMaterial')} 
                    className='text-xs font-bold text-[#01949a] bg-[#dbe8d8] hover:bg-white border border-[#dbe8d8] px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm'
                >
                    View All Materials
                </button>
            </div>

            <form onSubmit={handleUpload} className='space-y-6'>
                <div className='space-y-2 relative group'>
                    <label className='block text-[10px] font-extrabold text-[#dbe8d8] uppercase tracking-widest pl-1'>Material Title</label>
                    <input 
                        type='text' 
                        required 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder='e.g., Chapter 1 Notes'
                        className='w-full px-5 py-3.5 bg-[#017a7f]/60 border border-[#dbe8d8]/30 rounded-2xl text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-[#dbe8d8]/50 focus:border-[#dbe8d8] focus:bg-[#017a7f]/90 transition-all placeholder:text-[#dbe8d8]/50'
                    />
                </div>

                <div className='space-y-2'>
                    <label className='block text-[10px] font-extrabold text-[#dbe8d8] uppercase tracking-widest pl-1'>File Type</label>
                    <select 
                        value={fileType} 
                        onChange={(e) => { setFileType(e.target.value); setFileBase64(""); }}
                        className='w-full px-5 py-3.5 bg-[#017a7f]/60 border border-[#dbe8d8]/30 rounded-2xl text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-[#dbe8d8]/50 focus:border-[#dbe8d8] focus:bg-[#017a7f]/90 transition-all cursor-pointer'
                    >
                        <option value="pdf" className="bg-[#017a7f] text-white">PDF Document</option>
                        <option value="image" className="bg-[#017a7f] text-white">Image (PNG / JPG)</option>
                    </select>
                </div>

                <div className='space-y-2'>
                    <label className='block text-[10px] font-extrabold text-[#dbe8d8] uppercase tracking-widest pl-1'>Select File</label>
                    <input 
                        type='file' 
                        required 
                        onChange={handleFileChange} 
                        accept={fileType === 'pdf' ? '.pdf' : 'image/*'}
                        className='w-full text-xs text-[#dbe8d8] file:mr-4 file:py-2.5 file:px-5 file:rounded-xl file:border file:border-[#dbe8d8]/40 file:text-xs file:font-bold file:bg-[#dbe8d8] file:text-[#01949a] hover:file:bg-white file:transition-colors file:cursor-pointer bg-[#017a7f]/40 border border-[#dbe8d8]/30 p-2 rounded-2xl cursor-pointer'
                    />
                </div>

                <div className='pt-6 mt-4 border-t border-[#dbe8d8]/20'>
                    <button 
                        type='submit'
                        className='w-full py-4 bg-[#dbe8d8] hover:bg-white text-[#01949a] font-black rounded-2xl text-xs uppercase tracking-widest shadow-xl shadow-black/15 active:scale-[0.99] transition-all cursor-pointer'
                    >
                        🚀 Upload Material
                    </button>
                </div>
            </form>
        </div>
      </div>
    </>
  )
}

export default UploadMaterial
