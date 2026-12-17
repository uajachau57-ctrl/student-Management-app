import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all required fields.");
      return;
    }
    alert("Message Sent Successfully!");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <div className="py-20 bg-slate-900 text-white min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-300px h-300px bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-300px h-300px bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl w-full bg-slate-950/40 rounded-3xl shadow-2xl overflow-hidden p-6 md:p-10 border border-white/5 backdrop-blur-md relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            <div className="lg:col-span-7 flex flex-col justify-between pr-0 lg:pr-4">
              <div>
                <h2 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe" 
                      className="w-full p-3.5 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all text-white placeholder:text-slate-600" 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com" 
                      className="w-full p-3.5 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all text-white placeholder:text-slate-600" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Subject</label>
                    <input 
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?" 
                      className="w-full p-3.5 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all text-white placeholder:text-slate-600" 
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Message</label>
                    <textarea 
                      rows="4" 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..." 
                      className="w-full p-3.5 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none transition-all text-white placeholder:text-slate-600"
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full sm:w-auto bg-indigo-700 hover:bg-indigo-900 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer text-sm tracking-wide">
                    <span>✈</span> Send Message
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className='bg-indigo-700 text-white p-5 sm:p-6 rounded-2xl shadow-xl flex flex-col h-full min-h-400px'>
                <h3 className='text-xl font-black uppercase tracking-tight mb-4 flex items-center gap-2'>
                  <span>📍</span> Get in Touch
                </h3>

                <div className='overflow-hidden rounded-xl border border-white/20 w-full flex-1 min-h-280px relative shadow-inner pb-[56.25%] md:pb-[50%] lg:pb-[40%]'>
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3711.1204286950647!2d70.45586847509563!3d21.542145880238714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3958023dbc0323a5%3A0xb52862d4c551654a!2sDr.%20Subhash%20Academy!5e0!3m2!1sen!2sin!4v1796816532696!5m2!1sen!2sin"
                    className='absolute inset-0 w-full h-full'
                    style={{ border: 0}}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  >  
                  </iframe>
                </div>
              </div>
              
              <div className="px-2">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Connect With Us</p>
                <p className="text-xs text-slate-500 mb-4">Follow us on social media</p>
                
                <div className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-400">
                    <a href='#' className='flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200 border-white/5 shadow-md'>
                                <i class="fa-brands fa-x-twitter"></i>
                                <span>Twitter</span>
                            </a>

                            <a href='#' className='flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200 border-white/5 shadow-md'>
                                <i class="fa-brands fa-linkedin-in"></i>
                                <span>LinkedIn</span>
                            </a>

                            <a href='#' className='flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200 border-white/5 shadow-md'>
                                <i class="fa-brands fa-youtube"></i>
                                <span>Youtube</span>
                            </a>

                            <a href='#' className='flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-200 border-white/5 shadow-md'>
                                <i class="fa-brands fa-github"></i>
                                <span>GitHub</span>
                            </a>    
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <footer className="border-t border-white/5 py-8 px-4 text-center text-[10px] sm:text-xs text-slate-500 font-medium tracking-wide leading-relaxed bg-slate-900">
        &copy; {new Date().getFullYear()} MY-SCHOOL App. All operational rights reserved.
      </footer>
    </>
  );
}

export default Contact;
