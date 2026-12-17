import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './Sidebar';
import Header from './Header';
import Dashboard from './Dashboard';
import StudentList from './StudentList';
import StudentForm from './StudentForm';
import Classes from './Classes';
import CourseSessions from './CourseSessions';
import Examinations from './Examinations';
import Settings from './Settings';
import Support from './Support';
import TeacherList from './TeacherList';
import TeacherForm from './TeacherForm';
import UploadMaterial from './UploadMaterial';
import ShowMaterial from './ShowMaterial';

function Layout() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const savedStudents = localStorage.getItem('school_students')
  const studentList = savedStudents ? JSON.parse(savedStudents) : []

  const savedTeachers = localStorage.getItem('school_teachers')
  const teachersList = savedTeachers ? JSON.parse(savedTeachers) : []

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <>
      <div className='flex h-screen bg-gray-50 font-sans antialiased overflow-hidden relative'>
        
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

        <main className={`flex-1 flex flex-col overflow-y-auto p-4 lg:p-6 w-full max-w-full transition-all duration-300
          ${isSidebarOpen ? 'ml-24 lg:ml-72' : 'ml-24 lg:ml-28'}`}
        >
          <div className='flex items-center gap-3 sm:gap-4 w-full'>
            <div className='flex-1 min-w-0'>
              <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            </div>
          </div>

          <div className='mt-2 sm:mt-4 w-full overflow-x-hidden'>
            <Routes>
              <Route path="/" element={<Navigate to="dashboard" replace />} />
              <Route
                path="dashboard"
                element = {
                  <Dashboard
                    studentCount={studentList.length}
                    teacherCount={teachersList.length}
                  />
                }
              />
              <Route path="teacherForm" element={<TeacherForm />} />
              <Route path="teacherForm/edit/:id" element={<TeacherForm />} />
              <Route path="teacherList" element={<TeacherList searchQuery={searchQuery} />} />
              
              <Route path="studentForm" element={<StudentForm />} />
              <Route path="studentForm/edit/:id" element={<StudentForm />} />
              <Route path="studentList" element={<StudentList searchQuery={searchQuery} />} />
              
              <Route path="classes" element={<Classes searchQuery={searchQuery} />} />
              <Route path="sessions" element={<CourseSessions />} />
              <Route path="uploadMaterial" element={<UploadMaterial />} />
              <Route path="showMaterial" element={<ShowMaterial />} />
              <Route path="examination" element={<Examinations />} />
              <Route path="setting" element={<Settings />} />
              <Route path="support" element={<Support />} />
             </Routes>
          </div>
        </main>
      </div>
    </>
  )
}

export default Layout;
