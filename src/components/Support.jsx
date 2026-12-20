import React from 'react'

function Support() {
    return (
        <>
            <div className='space-y-8 p-4 md:p-6 max-w-7xl mx-auto w-full box-border'>
                <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#dbe8d8] p-6 rounded-3xl border border-[#01949a]/20 shadow-lg shadow-[#01949a]/10 w-full box-border'>
                    <div>
                        <h2 className='text-2xl font-black text-slate-900 tracking-tight'>Help & Support</h2>
                        <p className='text-xs text-slate-600 mt-1 font-medium'>Get in touch with our team for any technical assistance or queries.</p>
                    </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-4xl w-full'>
                    <div className='bg-white p-5 md:p-6 rounded-3xl border border-[#01949a]/20 shadow-md shadow-[#01949a]/5 flex items-start gap-4 hover:shadow-xl hover:shadow-[#01949a]/15 hover:border-[#01949a]/50 transition-all duration-300 w-full box-border group'>
                        <div className='bg-[#dbe8d8]/80 text-[#01949a] p-3.5 rounded-2xl text-xl md:text-2xl font-semibold shrink-0 group-hover:bg-[#01949a] group-hover:text-white transition-colors duration-200'>
                            📧
                        </div>

                        <div className='space-y-1 pl-1'>
                            <h3 className='text-[10px] font-black text-[#01949a] uppercase tracking-wider'>Email Support</h3>
                            <p className='text-sm md:text-base font-bold text-slate-800 tracking-tight'>support@myschool.com</p>
                            <p className='text-xs text-slate-500 font-medium'>Response within 24 hours</p>
                        </div>
                    </div>

                    <div className='bg-white p-5 md:p-6 rounded-3xl border border-[#01949a]/20 shadow-md shadow-[#01949a]/5 flex items-start gap-4 hover:shadow-xl hover:shadow-[#01949a]/15 hover:border-[#01949a]/50 transition-all duration-300 w-full box-border group'>
                        <div className='bg-[#dbe8d8]/80 text-[#01949a] p-3.5 rounded-2xl text-xl md:text-2xl font-semibold shrink-0 group-hover:bg-[#01949a] group-hover:text-white transition-colors duration-200'>
                            📞
                        </div>

                        <div className='space-y-1 pl-1'>
                            <h3 className='text-[10px] font-black text-[#01949a] uppercase tracking-wider'>Helpline</h3>
                            <p className='text-sm md:text-base font-bold text-slate-800 tracking-tight'>+91 98765 20625</p>
                            <p className='text-xs text-slate-500 font-medium'>Available Mon-Sat, 9AM - 6PM</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Support
