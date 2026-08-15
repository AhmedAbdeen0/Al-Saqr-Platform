import React, { useState } from 'react';
import { 
  ArrowRight, 
  Search, 
  Check, 
  X, 
  CreditCard, 
  UserPlus, 
  Trash2,
  AlertCircle
} from 'lucide-react';

export default function GroupDetail({ 
  groupId, 
  groups, 
  students, 
  attendanceRecords, 
  onViewChange, 
  onSelectStudent, 
  onAddStudentToGroup, 
  onRemoveStudentFromGroup,
  onUpdateAttendance
}) {
  const group = groups.find((g) => g.id === groupId);
  if (!group) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <AlertCircle size={48} style={{ color: '#EF4444', marginBottom: '16px' }} />
        <h3>المجموعة غير موجودة</h3>
        <button className="btn btn-primary" onClick={() => onViewChange('groups')} style={{ marginTop: '16px' }}>
          العودة للمجموعات
        </button>
      </div>
    );
  }

  // Today's date ISO
  const todayStr = '2024-05-21';

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [newStudentName, setNewStudentName] = useState('');

  // Get student objects in this group
  const groupStudents = students.filter(s => group.students.includes(s.id));

  // Helper to get attendance record for a student in this group today
  const getRecord = (studentId) => {
    return attendanceRecords.find(
      (r) => r.date === todayStr && r.groupId === group.id && r.studentId === studentId
    ) || { status: 'pending', paymentStatus: 'unpaid', amount: 0 };
  };

  // Calculations for stats
  const totalStudents = groupStudents.length;
  const presentCount = groupStudents.filter(s => getRecord(s.id).status === 'present').length;
  const absentCount = groupStudents.filter(s => getRecord(s.id).status === 'absent').length;
  const unpaidCount = groupStudents.filter(s => getRecord(s.id).paymentStatus === 'unpaid').length;
  const totalPrice = totalStudents * group.price;

  // Filter students
  const filteredStudents = groupStudents.filter((s) => {
    const record = getRecord(s.id);
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterStatus === 'all') return matchesSearch;
    if (filterStatus === 'present') return matchesSearch && record.status === 'present';
    if (filterStatus === 'absent') return matchesSearch && record.status === 'absent';
    if (filterStatus === 'paid') return matchesSearch && record.paymentStatus === 'paid';
    if (filterStatus === 'unpaid') return matchesSearch && record.paymentStatus === 'unpaid';
    if (filterStatus === 'deferred') return matchesSearch && record.paymentStatus === 'deferred';
    
    return matchesSearch;
  });

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    onAddStudentToGroup(group.id, newStudentName.trim());
    setNewStudentName('');
  };

  const handleMarkAllPresent = () => {
    groupStudents.forEach(s => {
      onUpdateAttendance(todayStr, group.id, s.id, { status: 'present', paymentStatus: 'paid', amount: group.price });
    });
  };

  const handleResetSelection = () => {
    groupStudents.forEach(s => {
      onUpdateAttendance(todayStr, group.id, s.id, { status: 'pending', paymentStatus: 'unpaid', amount: 0 });
    });
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            className="btn btn-outline btn-icon" 
            onClick={() => onViewChange('groups')}
            style={{ borderRadius: '50%', width: '40px', height: '40px' }}
          >
            <ArrowRight size={18} />
          </button>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '800' }}>{group.name} - {group.time.split(' ')[0]} {group.time.split(' ')[1]}</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
              الحصص والمجموعات / {group.name}
            </p>
          </div>
        </div>
        <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-muted)' }}>
          {todayStr}
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid-cols-4" style={{ marginBottom: '24px' }}>
        <div className="kpi-card" style={{ borderLeft: '4px solid #10B981' }}>
          <div className="kpi-content">
            <span className="kpi-title">إجمالي سعر الحصة</span>
            <span className="kpi-value" style={{ color: '#10B981' }}>{totalPrice} ج.م</span>
          </div>
          <div className="kpi-icon-container" style={{ backgroundColor: '#E6F8F1', color: '#10B981' }}>
            <span style={{ fontSize: '20px' }}>💰</span>
          </div>
        </div>

        <div className="kpi-card" style={{ borderLeft: '4px solid var(--primary-color)' }}>
          <div className="kpi-content">
            <span className="kpi-title">الحضور</span>
            <span className="kpi-value" style={{ color: 'var(--primary-color)' }}>{presentCount} طلاب</span>
          </div>
          <div className="kpi-icon-container" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)' }}>
            <span style={{ fontSize: '20px' }}>👥</span>
          </div>
        </div>

        <div className="kpi-card" style={{ borderLeft: '4px solid #EF4444' }}>
          <div className="kpi-content">
            <span className="kpi-title">الغياب</span>
            <span className="kpi-value" style={{ color: '#EF4444' }}>{absentCount} طلاب</span>
          </div>
          <div className="kpi-icon-container" style={{ backgroundColor: '#FEE2E2', color: '#EF4444' }}>
            <span style={{ fontSize: '20px' }}>🚫</span>
          </div>
        </div>

        <div className="kpi-card" style={{ borderLeft: '4px solid #F59E0B' }}>
          <div className="kpi-content">
            <span className="kpi-title">لم يدفعوا</span>
            <span className="kpi-value" style={{ color: '#F59E0B' }}>{unpaidCount} طلاب</span>
          </div>
          <div className="kpi-icon-container" style={{ backgroundColor: '#FEF3C7', color: '#F59E0B' }}>
            <span style={{ fontSize: '20px' }}>⚠️</span>
          </div>
        </div>
      </div>

      {/* Filters bar */}
      <div className="filters-bar">
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="ابحث عن اسم الطالب..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filters-actions">
          <select
            className="filter-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">جميع الطلاب</option>
            <option value="present">حاضر</option>
            <option value="absent">غائب</option>
            <option value="paid">دفع</option>
            <option value="unpaid">لم يدفع</option>
            <option value="deferred">مؤجل</option>
          </select>
          <button className="btn btn-outline" onClick={handleMarkAllPresent} style={{ fontSize: '13px' }}>
            تحديد الكل حاضر
          </button>
          <button className="btn btn-outline btn-danger-outline" onClick={handleResetSelection} style={{ fontSize: '13px' }}>
            مسح التحديد
          </button>
        </div>
      </div>

      {/* Students Table */}
      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>#</th>
              <th>اسم الطالب</th>
              <th>الحضور والغياب</th>
              <th>حالة الدفع</th>
              <th style={{ width: '80px', textAlign: 'center' }}>الخيارات</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                  لا يوجد طلاب في هذه المجموعة للفلتر المحدد.
                </td>
              </tr>
            ) : (
              filteredStudents.map((student, idx) => {
                const record = getRecord(student.id);
                return (
                  <tr key={student.id}>
                    <td>{idx + 1}</td>
                    <td>
                      <div className="user-cell">
                        <div className="user-cell-avatar">
                          {student.name[0]}
                        </div>
                        <div>
                          <span 
                            style={{ fontWeight: '700', color: 'var(--primary-color)', cursor: 'pointer', textDecoration: 'underline' }}
                            onClick={() => {
                              onSelectStudent(student.id);
                              onViewChange('student-detail');
                            }}
                          >
                            {student.name}
                          </span>
                          <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                            #STU-{student.id.slice(-4)}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <span 
                          className={`status-pill ${record.status === 'present' ? 'present' : ''}`}
                          style={{ border: record.status !== 'present' ? '1px solid var(--border-color)' : '' }}
                          onClick={() => onUpdateAttendance(todayStr, group.id, student.id, {
                            ...record,
                            status: record.status === 'present' ? 'pending' : 'present',
                            paymentStatus: record.status === 'present' ? 'unpaid' : 'paid',
                            amount: record.status === 'present' ? 0 : group.price
                          })}
                        >
                          <Check size={14} />
                          حاضر
                        </span>
                        <span 
                          className={`status-pill ${record.status === 'absent' ? 'absent' : ''}`}
                          style={{ border: record.status !== 'absent' ? '1px solid var(--border-color)' : '' }}
                          onClick={() => onUpdateAttendance(todayStr, group.id, student.id, {
                            ...record,
                            status: record.status === 'absent' ? 'pending' : 'absent',
                            paymentStatus: record.status === 'absent' ? 'unpaid' : 'unpaid',
                            amount: 0
                          })}
                        >
                          <X size={14} />
                          غائب
                        </span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <select
                          className={`filter-select status-pill ${
                            record.paymentStatus === 'paid' ? 'paid' : 
                            record.paymentStatus === 'unpaid' ? 'unpaid' : 'deferred'
                          }`}
                          value={record.paymentStatus}
                          onChange={(e) => onUpdateAttendance(todayStr, group.id, student.id, {
                            ...record,
                            paymentStatus: e.target.value,
                            amount: e.target.value === 'paid' ? group.price : 0
                          })}
                          style={{ border: 'none', height: 'auto', padding: '4px 10px' }}
                        >
                          <option value="paid" style={{ background: '#FFFFFF', color: 'var(--text-main)' }}>دفع</option>
                          <option value="unpaid" style={{ background: '#FFFFFF', color: 'var(--text-main)' }}>لم يدفع</option>
                          <option value="deferred" style={{ background: '#FFFFFF', color: 'var(--text-main)' }}>مؤجل</option>
                        </select>
                      </div>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        className="btn btn-outline btn-icon btn-danger-outline"
                        style={{ width: '32px', height: '32px' }}
                        onClick={() => {
                          if (confirm(`هل أنت متأكد من حذف الطالب "${student.name}" من هذه المجموعة؟`)) {
                            onRemoveStudentFromGroup(group.id, student.id);
                          }
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Add student bar at the bottom */}
      <div style={{ background: '#FFFFFF', padding: '16px 24px', borderRadius: '16px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', marginTop: '24px' }}>
        <form onSubmit={handleAddStudent} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <UserPlus size={18} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingRight: '42px' }}
              placeholder="اكتب اسم الطالب الجديد لإضافته للمجموعة..."
              value={newStudentName}
              onChange={(e) => setNewStudentName(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            <span>إضافة طالب</span>
          </button>
        </form>
      </div>
    </div>
  );
}
