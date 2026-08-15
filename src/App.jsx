import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DashboardHome from './views/DashboardHome';
import GroupsList from './views/GroupsList';
import GroupDetail from './views/GroupDetail';
import StudentsList from './views/StudentsList';
import StudentDetail from './views/StudentDetail';
import Reports from './views/Reports';
import Settings from './views/Settings';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [selectedStudentId, setSelectedStudentId] = useState(null);

  // Core app states loaded from localStorage
  const [groups, setGroups] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [teacherInfo, setTeacherInfo] = useState({});

  useEffect(() => {
    // -------------------------------------------------------------
    // Initializing State with high-fidelity Mock Data if empty
    // -------------------------------------------------------------
    const storedGroups = localStorage.getItem('teacher_dashboard_groups');
    const storedStudents = localStorage.getItem('teacher_dashboard_students');
    const storedAttendance = localStorage.getItem('teacher_dashboard_attendance');
    const storedTeacher = localStorage.getItem('teacher_dashboard_teacher');

    if (storedGroups && storedStudents && storedAttendance && storedTeacher) {
      const parsedTeacher = JSON.parse(storedTeacher);
      if (parsedTeacher.subject === 'الكيمياء') {
        // Clear local storage and reload to force English mock data
        localStorage.clear();
        window.location.reload();
        return;
      }
      setGroups(JSON.parse(storedGroups));
      setStudents(JSON.parse(storedStudents));
      setAttendanceRecords(JSON.parse(storedAttendance));
      setTeacherInfo(JSON.parse(storedTeacher));
    } else {
      // Mock Students (Matching Screen 3 & 4)
      const mockStudents = [
        { id: 's1', name: 'أحمد محمد علي', phone: '01012345678', email: 'ahmed.student@example.com', joinDate: '12 سبتمبر 2023', notes: 'طالب ممتاز وملتزم بالواجبات.' },
        { id: 's2', name: 'محمد علي حسن', phone: '01298765432', email: 'mohamed.hassan@example.com', joinDate: '15 سبتمبر 2023', notes: 'يتأخر أحياناً عن بدء الحصة.' },
        { id: 's3', name: 'كريم محمود أحمد', phone: '01144445555', email: 'karim.mahmoud@example.com', joinDate: '18 سبتمبر 2023', notes: 'يحتاج لمراجعة الوحدة الأولى.' },
        { id: 's4', name: 'يوسف خالد محمد', phone: '01566667777', email: 'youssef.khaled@example.com', joinDate: '20 سبتمبر 2023', notes: 'مستواه الدراسي في تقدم مستمر.' },
        { id: 's5', name: 'علي طارق إبراهيم', phone: '01055551111', email: 'ali.tarek@example.com', joinDate: '22 سبتمبر 2023', notes: 'يغيب بعذر طبي أحياناً.' },
        { id: 's6', name: 'خالد عبد الرحمن', phone: '01022223333', email: 'khaled.abdo@example.com', joinDate: '01 أكتوبر 2023', notes: '' },
        { id: 's7', name: 'مصطفى محمود علي', phone: '01288889999', email: 'mostafa.ali@example.com', joinDate: '05 أكتوبر 2023', notes: '' },
        { id: 's8', name: 'منى أحمد السيد', phone: '01122334455', email: 'mona.ahmed@example.com', joinDate: '10 أكتوبر 2023', notes: '' },
        { id: 's9', name: 'فاطمة محمد إبراهيم', phone: '01088776655', email: 'fatima@example.com', joinDate: '12 أكتوبر 2023', notes: '' },
        { id: 's10', name: 'سارة خالد يوسف', phone: '01511223344', email: 'sara.khaled@example.com', joinDate: '15 أكتوبر 2023', notes: '' }
      ];

      // Mock Groups (English Language Levels)
      const mockGroups = [
        { id: 'g1', name: 'لغة إنجليزية - الصف الأول الثانوي', time: '04:00 PM - 05:30 PM', subject: 'english', price: 250, students: ['s1', 's2', 's3', 's4', 's5'] },
        { id: 'g2', name: 'لغة إنجليزية - الصف الثاني الثانوي', time: '06:00 PM - 07:30 PM', subject: 'english', price: 250, students: ['s1', 's3', 's6', 's7', 's8'] },
        { id: 'g3', name: 'لغة إنجليزية - الصف الثالث الثانوي', time: '08:00 PM - 09:30 PM', subject: 'english', price: 250, students: ['s2', 's4', 's9', 's10'] }
      ];

      // Mock Attendance Records
      const mockAttendance = [
        // Attendance for English on 21 May 2024
        { date: '2024-05-21', groupId: 'g1', studentId: 's1', status: 'present', paymentStatus: 'paid', amount: 250 },
        { date: '2024-05-21', groupId: 'g1', studentId: 's2', status: 'absent', paymentStatus: 'deferred', amount: 0 },
        { date: '2024-05-21', groupId: 'g1', studentId: 's3', status: 'present', paymentStatus: 'paid', amount: 250 },
        { date: '2024-05-21', groupId: 'g1', studentId: 's4', status: 'present', paymentStatus: 'unpaid', amount: 0 },
        { date: '2024-05-21', groupId: 'g1', studentId: 's5', status: 'absent', paymentStatus: 'deferred', amount: 0 },

        // History for student 1 (أحمد محمد علي)
        { date: '2024-05-19', groupId: 'g1', studentId: 's1', status: 'present', paymentStatus: 'paid', amount: 250 },
        { date: '2024-05-14', groupId: 'g1', studentId: 's1', status: 'absent', paymentStatus: 'paid', amount: 0 },
        { date: '2024-05-12', groupId: 'g1', studentId: 's1', status: 'present', paymentStatus: 'paid', amount: 250 },
        { date: '2024-05-07', groupId: 'g1', studentId: 's1', status: 'present', paymentStatus: 'paid', amount: 250 },
        { date: '2024-05-05', groupId: 'g1', studentId: 's1', status: 'present', paymentStatus: 'paid', amount: 250 }
      ];

      // Mock Teacher Info (English Teacher)
      const mockTeacher = {
        name: 'أستاذ أحمد',
        role: 'معلم لغة إنجليزية',
        email: 'ahmed.teacher@example.com',
        phone: '01012345678',
        subject: 'اللغة الإنجليزية',
        defaultPrice: 250,
        about: 'معلم مادة اللغة الإنجليزية بخبرة أكثر من 8 سنوات في التدريس للمرحلتين الإعدادية والثانوية.'
      };

      setGroups(mockGroups);
      setStudents(mockStudents);
      setAttendanceRecords(mockAttendance);
      setTeacherInfo(mockTeacher);

      localStorage.setItem('teacher_dashboard_groups', JSON.stringify(mockGroups));
      localStorage.setItem('teacher_dashboard_students', JSON.stringify(mockStudents));
      localStorage.setItem('teacher_dashboard_attendance', JSON.stringify(mockAttendance));
      localStorage.setItem('teacher_dashboard_teacher', JSON.stringify(mockTeacher));
    }
  }, []);

  // Sync state changes with localStorage
  const saveStateToStorage = (g, s, a, t) => {
    localStorage.setItem('teacher_dashboard_groups', JSON.stringify(g));
    localStorage.setItem('teacher_dashboard_students', JSON.stringify(s));
    localStorage.setItem('teacher_dashboard_attendance', JSON.stringify(a));
    localStorage.setItem('teacher_dashboard_teacher', JSON.stringify(t));
  };

  // -------------------------------------------------------------
  // Event Handlers for UI modifications
  // -------------------------------------------------------------
  const handleUpdateTeacherInfo = (newInfo) => {
    setTeacherInfo(newInfo);
    saveStateToStorage(groups, students, attendanceRecords, newInfo);
  };

  const handleAddGroup = (newGroup) => {
    const freshGroup = {
      ...newGroup,
      id: 'g_' + Date.now()
    };
    const updated = [...groups, freshGroup];
    setGroups(updated);
    saveStateToStorage(updated, students, attendanceRecords, teacherInfo);
  };

  const handleDeleteGroup = (gId) => {
    const updatedGroups = groups.filter((g) => g.id !== gId);
    const updatedAttendance = attendanceRecords.filter((r) => r.groupId !== gId);
    setGroups(updatedGroups);
    setAttendanceRecords(updatedAttendance);
    saveStateToStorage(updatedGroups, students, updatedAttendance, teacherInfo);
    if (selectedGroupId === gId) setSelectedGroupId(null);
  };

  const handleAddStudent = (newStudent) => {
    const freshStudent = {
      ...newStudent,
      id: 's_' + Date.now()
    };
    const updated = [...students, freshStudent];
    setStudents(updated);
    saveStateToStorage(groups, updated, attendanceRecords, teacherInfo);
  };

  const handleDeleteStudent = (sId) => {
    const updatedStudents = students.filter((s) => s.id !== sId);
    // Remove student from all groups
    const updatedGroups = groups.map((g) => ({
      ...g,
      students: g.students.filter((id) => id !== sId)
    }));
    // Remove student's attendance history
    const updatedAttendance = attendanceRecords.filter((r) => r.studentId !== sId);

    setStudents(updatedStudents);
    setGroups(updatedGroups);
    setAttendanceRecords(updatedAttendance);
    saveStateToStorage(updatedGroups, updatedStudents, updatedAttendance, teacherInfo);
    if (selectedStudentId === sId) setSelectedStudentId(null);
  };

  const handleAddStudentToGroup = (gId, sName) => {
    // 1. Create student globally
    const sId = 's_' + Date.now();
    const freshStudent = {
      id: sId,
      name: sName,
      phone: '01012345678',
      email: 'student@example.com',
      joinDate: '21 مايو 2024',
      notes: ''
    };
    
    // 2. Add student to group student list
    const updatedGroups = groups.map((g) => {
      if (g.id === gId) {
        return { ...g, students: [...g.students, sId] };
      }
      return g;
    });

    const updatedStudents = [...students, freshStudent];
    setStudents(updatedStudents);
    setGroups(updatedGroups);
    saveStateToStorage(updatedGroups, updatedStudents, attendanceRecords, teacherInfo);
  };

  const handleRemoveStudentFromGroup = (gId, sId) => {
    const updatedGroups = groups.map((g) => {
      if (g.id === gId) {
        return { ...g, students: g.students.filter((id) => id !== sId) };
      }
      return g;
    });
    setGroups(updatedGroups);
    saveStateToStorage(updatedGroups, students, attendanceRecords, teacherInfo);
  };

  const handleUpdateAttendance = (date, gId, sId, updatedRecord) => {
    const idx = attendanceRecords.findIndex(
      (r) => r.date === date && r.groupId === gId && r.studentId === sId
    );

    let updated = [...attendanceRecords];
    if (idx !== -1) {
      updated[idx] = { ...updated[idx], ...updatedRecord };
    } else {
      updated.push({
        date,
        groupId: gId,
        studentId: sId,
        ...updatedRecord
      });
    }
    setAttendanceRecords(updated);
    saveStateToStorage(groups, students, updated, teacherInfo);
  };

  const onViewChange = (view) => {
    setCurrentView(view);
  };

  return (
    <div className="app-container">
      {/* Right Sidebar */}
      <Sidebar 
        currentView={currentView} 
        onViewChange={onViewChange} 
        teacherInfo={teacherInfo} 
      />

      {/* Left Main Content */}
      <main className="main-content">
        {currentView === 'dashboard' && (
          <DashboardHome 
            groups={groups} 
            students={students} 
            onViewChange={onViewChange} 
            onSelectGroup={setSelectedGroupId} 
          />
        )}
        
        {currentView === 'groups' && (
          <GroupsList 
            groups={groups} 
            onSelectGroup={setSelectedGroupId} 
            onViewChange={onViewChange} 
            onAddGroup={handleAddGroup}
            onDeleteGroup={handleDeleteGroup}
          />
        )}

        {currentView === 'group-detail' && (
          <GroupDetail 
            groupId={selectedGroupId} 
            groups={groups} 
            students={students} 
            attendanceRecords={attendanceRecords} 
            onViewChange={onViewChange} 
            onSelectStudent={setSelectedStudentId}
            onAddStudentToGroup={handleAddStudentToGroup}
            onRemoveStudentFromGroup={handleRemoveStudentFromGroup}
            onUpdateAttendance={handleUpdateAttendance}
          />
        )}

        {currentView === 'students' && (
          <StudentsList 
            students={students} 
            onSelectStudent={setSelectedStudentId} 
            onViewChange={onViewChange} 
            onAddStudent={handleAddStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        )}

        {currentView === 'student-detail' && (
          <StudentDetail 
            studentId={selectedStudentId} 
            students={students} 
            groups={groups} 
            attendanceRecords={attendanceRecords} 
            onViewChange={onViewChange} 
          />
        )}

        {currentView === 'reports' && (
          <Reports 
            groups={groups} 
            students={students} 
            attendanceRecords={attendanceRecords} 
          />
        )}

        {currentView === 'settings' && (
          <Settings 
            teacherInfo={teacherInfo} 
            onUpdateTeacherInfo={handleUpdateTeacherInfo} 
          />
        )}
      </main>
    </div>
  );
}
