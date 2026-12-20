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
        { id: "Timetable", icon: "📅", label: "Timetable", path: "/layout/timetable" },
        { id: "Course Session", icon: "⏳", label: "Course Session", path: "/layout/sessions" },
        { id: "UploadMaterial", icon: "📤", label: "Upload Material", path: "/layout/uploadMaterial" },
        { id: "ShowMaterial", icon: "📚", label: "Show Material", path: "/layout/showMaterial" },
        { id: "Examination", icon: "📝", label: "Examinations", path: "/layout/examination" }
    ];

    const menuItems = allMenuItems.filter(item => {
        if (userRole === 'teacher') {
            return ["dashboard", "StudentList", "StudentForm", "Course Session", "Timetable", "Examination", "UploadMaterial", "ShowMaterial"].includes(item.id);
        }
        if (userRole === 'student') {
            return ["dashboard", "TeacherList", "Course Session", "Timetable", "Examination", "ShowMaterial"].includes(item.id);
        }
        if (userRole === 'admin') {
            return ["dashboard", "TeacherForm", "TeacherList", "StudentForm", "StudentList", "Course Session", "Timetable", "Examination"].includes(item.id);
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
            className={`fixed top-0 left-0 h-[calc(100vh-1rem)] sm:h-[calc(100vh-2rem)] bg-[#01949a] text-[#dbe8d8] border border-[#dbe8d8]/25 flex flex-col justify-between py-4 rounded-r-3xl my-2 sm:my-4 ml-2 sm:ml-4 shadow-2xl shadow-[#01949a]/30 z-30 transition-all duration-300 ease-in-out overflow-hidden shrink-0
            ${isOpen ? 'w-64 sm:w-72 pl-5 pr-0' : 'w-18 sm:w-20 px-2 items-center'}`}
        >
            <div className={isOpen ? 'pr-5 w-full overflow-y-auto' : 'w-full flex flex-col items-center'}>
                <div className={`text-xl font-bold flex items-center tracking-wide ${isOpen ? 'justify-between' : 'justify-center'}`}>
                    {isOpen ? (
                        <div className='flex flex-col items-start gap-1'>
                            <span className="flex items-center gap-2 text-2xl text-white font-black">
                                <span className="shrink-0">🎓</span>
                                <span>MySchool</span>
                            </span>
                            <span className='text-[10px] font-bold uppercase tracking-widest bg-[#dbe8d8]/15 px-2.5 py-0.5 rounded text-[#dbe8d8] border border-[#dbe8d8]/30'>
                                {userRole === 'teacher' ? 'Teacher Portal' : userRole === 'student' ? 'Student Portal' : 'Admin Portal'}
                            </span>
                        </div>
                    ) : (
                        <span className="text-2xl shrink-0 leading-none" title="MySchool">🎓</span>
                    )}

                    {isOpen && (
                        <button onClick={toggleSidebar} className='text-[#dbe8d8]/80 hover:text-white p-1.5 text-xl cursor-pointer shrink-0 transition-colors'>
                            ✕
                        </button>
                    )}
                </div>

                {!isOpen && (
                    <button 
                        onClick={toggleSidebar} 
                        className='mt-2 w-10 h-10 flex items-center justify-center text-[#dbe8d8] hover:text-[#01949a] bg-[#dbe8d8]/15 hover:bg-[#dbe8d8] rounded-xl text-lg cursor-pointer transition-colors shrink-0 border border-[#dbe8d8]/25'
                    >
                        ☰
                    </button>
                )}

                <nav className='space-y-1.5 mt-4 w-full flex flex-col items-center'>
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
                                        ? 'w-full text-left py-2.5 px-4 rounded-l-full gap-3 text-base' 
                                        : 'w-10 h-10 justify-center rounded-xl mx-auto'}
                                    ${isActive || isCustomActive
                                        ? 'bg-[#dbe8d8] text-[#01949a] font-bold shadow-md shadow-black/10'
                                        : 'hover:bg-[#dbe8d8]/15 text-[#dbe8d8] hover:text-white'}`
                                }
                            >
                                <span className={`${isOpen ? 'text-lg' : 'text-xl'} shrink-0 leading-none flex items-center justify-center`}>
                                    {item.icon}
                                </span>
                                {isOpen && <span className="truncate">{item.label}</span>}
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            <div className={`border-t border-[#dbe8d8]/20 pt-3 mt-2 space-y-1.5 w-full ${isOpen ? 'pr-5' : 'flex flex-col items-center'}`}>
                <NavLink
                    to="/layout/setting"
                    title={!isOpen ? "Setting" : ""}
                    onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                    className={`flex items-center transition-colors rounded-xl shrink-0 font-medium
                    ${isOpen ? 'w-full text-left py-2 px-3.5 gap-3 text-base' : 'w-10 h-10 justify-center'}
                    ${isSettingActive ? 'font-bold bg-[#dbe8d8] text-[#01949a] shadow-sm' : 'text-[#dbe8d8] hover:text-white hover:bg-[#dbe8d8]/15'}`}
                >
                    <span className={`${isOpen ? 'text-lg' : 'text-xl'} shrink-0 leading-none`}>⚙</span>
                    {isOpen && <span>Setting</span>}
                </NavLink>

                <NavLink
                    to="/layout/support"
                    title={!isOpen ? "Support" : ""}
                    onClick={() => window.innerWidth < 1024 && toggleSidebar()}
                    className={`flex items-center transition-colors rounded-xl shrink-0 font-medium
                    ${isOpen ? 'w-full text-left py-2 px-3.5 gap-3 text-base' : 'w-10 h-10 justify-center'}
                    ${isSupportActive ? 'font-bold bg-[#dbe8d8] text-[#01949a] shadow-sm' : 'text-[#dbe8d8] hover:text-white hover:bg-[#dbe8d8]/15'}`}
                >
                    <span className={`${isOpen ? 'text-lg' : 'text-xl'} shrink-0 leading-none`}>💬</span>
                    {isOpen && <span>Support</span>}
                </NavLink>

                <button
                    onClick={handleLogout}
                    title={!isOpen ? "Logout" : ""}
                    className={`flex items-center bg-rose-500/20 hover:bg-rose-500 text-rose-100 hover:text-white font-semibold transition-colors cursor-pointer rounded-xl shrink-0 border border-rose-300/25
                    ${isOpen ? 'w-full text-left py-2 px-3.5 gap-3 text-base' : 'w-10 h-10 justify-center'}`}
                >
                    <span className={`${isOpen ? 'text-lg' : 'text-xl'} shrink-0 leading-none`}>🚪</span>
                    {isOpen && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
