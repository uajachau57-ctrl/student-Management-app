import React from 'react';

function Dashboard({ studentCount, teacherCount }) {
  const savedStudents = localStorage.getItem('school_students');
  const studentList = savedStudents ? JSON.parse(savedStudents) : [];

  const savedTeacher = localStorage.getItem('school_teachers');
  const teachersList = savedTeacher ? JSON.parse(savedTeacher) : [];

  return (
    <div className="space-y-8 p-2 max-w-[1600px] mx-auto">
      <div className="relative overflow-hidden rounded-3xl bg-[#dbe8d8] border border-[#01949a]/20 shadow-xl shadow-[#01949a]/10 p-6 md:p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-10 w-72 h-72 bg-[#01949a]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
              Application Dashboard
            </h2>

            <p className="text-sm text-slate-700 max-w-xl leading-relaxed font-medium">
              Monitors and compiles daily operational counts, current cash logs, active teacher profiles, and real-time student databases seamlessly.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {[
          { title: "✔ Attendance", value: "98%", desc: "Today's average record" },
          { title: "🔥 Fee Collection", value: "₹ 85,500", desc: "Current month revenue" },
          { title: "👩‍💻 Total Classes", value: "12", desc: "Active academic classes" },
          { title: "🎓 Total Students", value: studentCount, desc: "Enrolled student profiles" },
          { title: "👩‍🏫 Total Teachers", value: teacherCount, desc: "Active faculty registries" }
        ].map((card, idx) => (
          <div 
            key={idx} 
            className="group relative bg-white rounded-2xl border border-[#01949a]/20 shadow-sm p-6 overflow-hidden transition-all duration-300 hover:shadow-md hover:shadow-[#01949a]/10 hover:border-[#01949a]/50 hover:-translate-y-0.5"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#01949a]" />
            
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md inline-block bg-[#dbe8d8]/80 text-[#01949a]">
                {card.title}
              </span>
              <div className="text-3xl font-black text-slate-900 tracking-tight transition-transform duration-300 group-hover:translate-x-1">
                {card.value}
              </div>
              <p className="text-[11px] text-slate-500 font-medium">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-[#01949a]/20 shadow-md shadow-[#01949a]/5 overflow-hidden">
          <div className="p-5 border-b border-[#01949a]/15 flex justify-between items-center bg-[#dbe8d8]/55">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-[#01949a] text-[#dbe8d8] flex items-center justify-center font-bold text-base shadow-sm">
                🎓
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Recent Students</h3>
                <p className="text-[11px] text-slate-600 font-medium">Newly created enrollment profiles</p>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-2xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#dbe8d8]/25 border-b border-slate-100 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                    <th className="p-3.5 pl-4 w-24">Roll No.</th>
                    <th className="p-3.5">Full Name</th>
                    <th className="p-3.5 pr-4 text-right">Class / Section</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-600">
                  {studentList.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="p-8 text-center text-slate-400 font-normal">
                        No active student profiles stored inside the device viewport.
                      </td>
                    </tr>
                  ) : (
                    studentList.slice(0, 5).map((student) => (
                      <tr key={student.id} className="border-b border-gray-100 hover:bg-[#dbe8d8]/20 transition-colors">
                        <td className="p-3 pl-4 text-slate-600 font-medium">
                          {student.rollNo || student.roll || 'N/A'}
                        </td>

                        <td className="p-3 text-slate-900 font-semibold">
                          {student.name}
                        </td>

                        <td className="p-3 pr-4 text-right text-[#01949a] font-bold">
                          {student.class}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#01949a]/20 shadow-md shadow-[#01949a]/5 overflow-hidden">
          <div className="p-5 border-b border-[#01949a]/15 flex justify-between items-center bg-[#dbe8d8]/55">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-[#01949a] text-[#dbe8d8] flex items-center justify-center font-bold text-base shadow-sm">
                👨‍🏫
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Active Faculty Members</h3>
                <p className="text-[11px] text-slate-600 font-medium">Currently assigned academic teachers</p>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="overflow-x-auto rounded-xl border border-slate-100 shadow-2xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#dbe8d8]/25 border-b border-slate-100 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                    <th className="p-3.5 pl-4">Teacher Name</th>
                    <th className="p-3.5 pr-4 text-right">Core Subject Specialty</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-600">
                  {teachersList.length === 0 ? (
                    <tr>
                      <td colSpan="2" className="p-8 text-center text-slate-400 font-normal">
                        No active teacher profiles stored inside the device viewport.
                      </td>
                    </tr>
                  ) : (
                    teachersList.slice(0, 5).map((teacher) => (
                      <tr key={teacher.id} className="hover:bg-[#dbe8d8]/20 transition-colors">
                        <td className="p-3.5 pl-4 font-bold text-slate-900">{teacher.name}</td>
                        <td className="p-3.5 pr-4 text-right">
                          <span className="inline-block px-2.5 py-0.5 bg-[#dbe8d8]/75 text-[#01949a] border border-[#01949a]/25 rounded-full font-bold text-[10px]">
                            {teacher.subject}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
