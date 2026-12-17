import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Features', path: '/features' },
        { name: 'About Us', path: '/about' },
        { name: 'Why Us', path: '/whyus' },
        { name: 'Contact', path: '/contact' },
    ];

    const activeClass = ({ isActive }) =>
        isActive
            ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
            : "text-slate-50 hover:text-blue-600 transition-colors duration-200";

    return (
        <>
            <nav className='bg-slate-800 text-white shadow-md fixed top-0 left-0 right-0 z-50 h-20 flex items-center'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full'>
                    <div className='flex justify-between h-16 items-center'>

                        <div>
                            <Link to="/" className='text-3xl font-bold text-blue-400 tracking-wide'>
                                <i class="fa-solid fa-graduation-cap"></i> MySchool
                            </Link>
                        </div>

                        <div className='hidden md:flex space-x-8 items-center'>
                            {navLinks.map((link) => (
                                <NavLink key={link.path} to={link.path} className={activeClass}>
                                    {link.name}
                                </NavLink>
                            ))}
                        </div>

                        <div className='hidden md:flex items-center space-x-4'>
                            <Link to="/login" className='text-blue-600 hover:text-blue-700 font-medium transition-colors'>
                                Login
                            </Link>
                            <Link to="/register" className='bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium shadow-sm transition-colors'>
                                Register
                            </Link>
                        </div>

                        <div className='flex md:hidden'>
                            <button onClick={() => setIsOpen(!isOpen)} type="button" className='text-slate-600 text-2xl hover:text-blue-600 focus:outline-none'>
                                ☰
                            </button>
                        </div>
                    </div>
                </div>

                {isOpen && (
                    <div className='md:hidden absolute top-20 left-0 right-0 bg-slate-50 border-b border-slate-200 shadow-lg'>
                        <div className='px-2 pt-2 pb-4 space-y-1 sm:px-3'>
                            {navLinks.map((link) => (
                                <NavLink key={link.path} to={link.path} onClick={() => setIsOpen(false)} className='block px-3 py-2 rounded-md text-base font-medium text-slate-600 hover:bg-slate-100'>
                                    {link.name}
                                </NavLink>
                            ))}

                            <div className='pt-4 border-t border-slate-200 flex flex-col px-3 space-y-2'>
                                <Link to="/login" onClick={() => setIsOpen(false)} className='text-center text-blue-600 py-2 font-medium'>
                                    Login
                                </Link>   
                                <Link to="/register" onClick={() => setIsOpen(false)} className='text-center bg-blue-600 text-white py-2 rounded-lg font-medium shadow-sm'>
                                    Register
                                </Link>   
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}

export default Navbar;
