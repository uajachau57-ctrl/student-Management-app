import React, { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'

function Sidebar({ isOpen, toggleSidebar }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [userRole, setUserRole] = useState('admin');

    useEffect(() => {
        const savedRole = localStorage.getItem('user_role') || 'admin';
        setUserRole(savedRole);
    }, [location.pathname]);

    const allMenuItems = [
        { id: "dashboard", icon: "📊", label: "Dashboard", path: "/layout/dashboard" },
        { id: "TeacherForm", icon: "📝", label: "Teacher Form", path: "/layout/teacherForm" },
        { id: "TeacherList", icon: "👩‍🏫", label: "Teachers List", path: "/layout/teacherList" },
        { id: "StudentForm", icon: "📝", label: "Student Form", path: "/layout/studentForm" },
        { id: "StudentList", icon: "🎓", label: "Students List", path: "/layout/studentList" },
        { id: "Classes", icon: "👩‍💻", label: "Classes", path: "/layout/classes" },
        { id: "Course Session", icon: "⏳", label: "Course Session", path: "/layout/sessions" },
        { id: "UploadMaterial", icon: "📤", label: "Upload Material", path: "/layout/uploadMaterial" },
        { id: "ShowMaterial", icon: "📚", label: "Show Material", path: "/layout/showMaterial" },
        { id: "Examination", icon: "📝", label: "Examinations", path: "/layout/examination" }
    ];

    const menuItems = allMenuItems.filter(item => {
        if (userRole === 'teacher') {
            return ["dashboard", "StudentList", "StudentForm", "Classes", "Course Session", "Examination", "UploadMaterial", "ShowMaterial"].includes(item.id);
        }
        if (userRole === 'student') {
            return ["dashboard", "TeacherList", "Classes", "Course Session", "Examination", "ShowMaterial"].includes(item.id);
        }
        if (userRole === 'admin') {
            return ["dashboard", "TeacherForm", "TeacherList", "StudentForm", "StudentList", "Classes", "Course Session", "Examination"].includes(item.id);
        }
        return true;
    });

    const isSettingActive = location.pathname === "/layout/setting";
    const isSupportActive = location.pathname === "/layout/support";

    const handleLogout = (e) => {
        e.preventDefault();
        alert("You have been logged out successfully!");
        localStorage.removeItem('user_role');
        localStorage.removeItem('school_user');
        if (toggleSidebar && isOpen) toggleSidebar();
        navigate("/");
    };

    return (
        <aside 
            className={`fixed top-0 left-0 h-[calc(100vh-1rem)] sm:h-[calc(100vh-2rem)] bg-slate-900 text-white flex flex-col justify-between py-5 sm:py-6 rounded-r-3xl my-2 sm:my-4 ml-2 sm:ml-4 shadow-2xl z-30 transition-all duration-300 ease-in-out overflow-y-auto overflow-x-hidden shrink-0
            ${isOpen ? 'w-64 pl-5 sm:pl-6 pr-0' : 'w-72px sm:w-20 px-2 items-center'}`}
        >
            <div className={isOpen ? 'pr-5 sm:pr-6 w-full' : 'w-full flex flex-col items-center'}>
                <div className={`text-2xl font-bold mb-2 flex items-center tracking-wide ${isOpen ? 'justify-between' : 'justify-center'}`}>
                    {isOpen ? (
                        <div className='flex flex-col items-start gap-1'>
                            <span className="flex items-center gap-2">
                                <span className="text-2xl shrink-0">🎓</span>
                                <span>MySchool</span>
                            </span>
                            <span className='text-[10px] font-bold uppercase tracking-widest bg-sky-500/20 px-2 py-0.5 rounded text-sky-400 border border-sky-500/10'>
                                {userRole === 'teacher' ? 'Teacher Portal' : userRole === 'student' ? 'Student Portal' : 'Admin Portal'}
                            </span>
                        </div>
                    ) : (
                        <span className="text-3xl shrink-0 leading-none" title="MySchool">🎓</span>
                    )}

                    {isOpen && (
                        <button onClick={toggleSidebar} className='text-gray-400 hover:text-white p-1.5 text-xl cursor-pointer shrink-0'>
                            ✕
                        </button>
                    )}
                </div>

                {!isOpen && (
                    <button 
                        onClick={toggleSidebar} 
                        className='mt-3 w-11 h-11 flex items-center justify-center text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl text-xl cursor-pointer transition-colors shrink-0'
                    >
                        ☰
                    </button>
                )}

                <nav className='space-y-2 mt-6 w-full flex flex-col items-center'>
                    {menuItems.map((item) => {
                        const isTeacherActive = item.id === "TeacherForm" && location.pathname.startsWith("/layout/teacherForm");
                        const isTeacherListActive = item.id === "TeacherList" && location.pathname.startsWith("/layout/teacherList");
                        const isStudentActive = item.id === "StudentForm" && location.pathname.startsWith("/layout/studentForm");
                        const isStudentListActive = item.id === "StudentList" && location.pathname.startsWith("/layout/studentList");
                        const isCustomActive = isTeacherActive || isTeacherListActive || isStudentActive || isStudentListActive;

                        return (
                            <NavLink
                                key={item.id}
                                to={item.path}
                                title={!isOpen ? item.label : ""}
                                onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                                className={({ isActive }) =>
                                    `flex items-center transition-all duration-200 font-semibold tracking-wide shrink-0
                                    ${isOpen 
                                        ? 'w-full text-left py-2.5 px-4 rounded-l-full gap-3 text-sm' 
                                        : 'w-12 h-12 justify-center rounded-2xl mx-auto'}
                                    ${isActive || isCustomActive
                                        ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                                        : 'hover:bg-white/5 text-slate-300 hover:text-white'}`
                                }
                            >
                                <span className={`${isOpen ? 'text-lg' : 'text-2xl'} shrink-0 leading-none flex items-center justify-center`}>
                                    {item.icon}
                                </span>
                                {isOpen && <span className="truncate">{item.label}</span>}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            <div className={`border-t border-slate-800 pt-4 mt-6 space-y-2 w-full ${isOpen ? 'pr-5 sm:pr-6' : 'flex flex-col items-center'}`}>
                <NavLink
                    to="/layout/setting"
                    title={!isOpen ? "Setting" : ""}
                    onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                    className={`flex items-center transition-colors rounded-xl shrink-0
                    ${isOpen ? 'w-full text-left py-2.5 px-3 gap-3 text-sm' : 'w-12 h-12 justify-center'}
                    ${isSettingActive ? 'font-bold bg-white/10 text-sky-400' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                >
                    <span className={`${isOpen ? 'text-lg' : 'text-2xl'} shrink-0 leading-none`}>⚙</span>
                    {isOpen && <span>Setting</span>}
                </NavLink>

                <NavLink
                    to="/layout/support"
                    title={!isOpen ? "Support" : ""}
                    onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                    className={`flex items-center transition-colors rounded-xl shrink-0
                    ${isOpen ? 'w-full text-left py-2.5 px-3 gap-3 text-sm' : 'w-12 h-12 justify-center'}
                    ${isSupportActive ? 'font-bold bg-white/10 text-sky-400' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
                >
                    <span className={`${isOpen ? 'text-lg' : 'text-2xl'} shrink-0 leading-none`}>💬</span>
                    {isOpen && <span>Support</span>}
                </NavLink>

                <button
                    onClick={handleLogout}
                    title={!isOpen ? "Logout" : ""}
                    className={`flex items-center hover:bg-rose-950/50 text-rose-400 font-semibold mt-2 transition-colors cursor-pointer rounded-xl shrink-0
                    ${isOpen ? 'w-full text-left py-2.5 px-3 gap-3 text-sm' : 'w-12 h-12 justify-center'}`}
                >
                    <span className={`${isOpen ? 'text-lg' : 'text-2xl'} shrink-0 leading-none`}>🚪</span>
                    {isOpen && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
