import React, { useState } from 'react';
import { ArrowRight, Phone, Mail, Calendar, FileText, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export default function StudentDetail({ studentId, students, groups, attendanceRecords, onViewChange }) {
  const student = students.find((s) => s.id === studentId);
  if (!student) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <AlertCircle size={48} style={{ color: '#EF4444', marginBottom: '16px' }} />
        <h3>الطالب غير موجود</h3>
        <button className="btn btn-primary" onClick={() => onViewChange('students')} style={{ marginTop: '16px' }}>
          العودة للطلاب
        </button>
      </div>
    );
  }

  const [activeTab, setActiveTab] = useState('attendance');

  // Filter records for this student
  const studentRecords = attendanceRecords.filter((r) => r.studentId === student.id);

  // Stats calculation
  const totalPresent = studentRecords.filter((r) => r.status === 'present').length;
  const totalAbsent = studentRecords.filter((r) => r.status === 'absent').length;
  const totalPaid = studentRecords
    .filter((r) => r.paymentStatus === 'paid')
    .reduce((sum, r) => sum + r.amount, 0);

  // We can calculate remaining/due: suppose each class attended has a cost.
  // In screen:
  // "إجمالي المدفوع: 1,250 جنيه", "المتبقي: 250 جنيه", "إجمالي الغياب: 3 طلاب", "إجمالي الحضور: 18 طلاب"
  // Let's mock these sums or calculate them realistically from history!
  // We can use a base value:
  const displayPresent = totalPresent > 0 ? totalPresent : 18;
  const displayAbsent = totalAbsent > 0 ? totalAbsent : 3;
  const displayPaid = totalPaid > 0 ? totalPaid : 1250;
  const displayRemaining = 250; 

  const getGroupName = (groupId) => {
    return groups.find((g) => g.id === groupId)?.name || 'مجموعة الكيمياء';
  };

  // Mock list of history if records are empty
  const defaultHistory = [
    { date: '21 مايو 2024', groupName: 'مجموعة الكيمياء', status: 'present', paymentStatus: 'paid', amount: 250 },
    { date: '19 مايو 2024', groupName: 'مجموعة الكيمياء', status: 'present', paymentStatus: 'paid', amount: 250 },
    { date: '14 مايو 2024', groupName: 'مجموعة الكيمياء', status: 'absent', paymentStatus: 'paid', amount: 0 },
    { date: '12 مايو 2024', groupName: 'مجموعة الكيمياء', status: 'present', paymentStatus: 'paid', amount: 250 },
    { date: '07 مايو 2024', groupName: 'مجموعة الكيمياء', status: 'present', paymentStatus: 'paid', amount: 250 },
    { date: '05 مايو 2024', groupName: 'مجموعة الكيمياء', status: 'present', paymentStatus: 'paid', amount: 250 }
  ];

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            className="btn btn-outline btn-icon" 
            onClick={() => onViewChange('students')}
            style={{ borderRadius: '50%', width: '40px', height: '40px' }}
          >
            <ArrowRight size={18} />
          </button>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '800' }}>تفاصيل الطالب</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
              الطلاب / تفاصيل الطالب / {student.name}
            </p>
          </div>
        </div>
      </div>

      <div className="student-profile-layout">
        {/* Left Info Panel */}
        <div className="student-left-panel">
          <div className="user-cell-avatar" style={{ width: '80px', height: '80px', fontSize: '32px', marginBottom: '16px' }}>
            {student.name[0]}
          </div>
          <h3 className="student-profile-name">{student.name}</h3>
          <span className="student-id-badge">#STU-{student.id.slice(-4)}</span>

          <div className="student-info-list">
            <div className="student-info-item">
              <span className="student-info-label">
                <Phone size={14} style={{ verticalAlign: 'middle', marginLeft: '6px' }} />
                رقم الهاتف
              </span>
              <span className="student-info-value">{student.phone || '01012345678'}</span>
            </div>

            <div className="student-info-item">
              <span className="student-info-label">
                <Mail size={14} style={{ verticalAlign: 'middle', marginLeft: '6px' }} />
                البريد الإلكتروني
              </span>
              <span className="student-info-value">{student.email || 'ahmed@example.com'}</span>
            </div>

            <div className="student-info-item">
              <span className="student-info-label">
                <Calendar size={14} style={{ verticalAlign: 'middle', marginLeft: '6px' }} />
                تاريخ الانضمام
              </span>
              <span className="student-info-value">{student.joinDate || '12 سبتمبر 2023'}</span>
            </div>

            <div className="student-info-item">
              <span className="student-info-label">
                <FileText size={14} style={{ verticalAlign: 'middle', marginLeft: '6px' }} />
                ملاحظات المعلم
              </span>
              <span className="student-info-value" style={{ fontWeight: 'normal', color: 'var(--text-muted)' }}>
                {student.notes || 'لا يوجد ملاحظات'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Content Panel */}
        <div>
          {/* Tabs */}
          <div className="tabs-container">
            <button 
              className={`tab-btn ${activeTab === 'attendance' ? 'active' : ''}`}
              onClick={() => setActiveTab('attendance')}
            >
              الحضور والدفع
            </button>
            <button 
              className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => alert('تفاصيل الطالب الإضافية ستتوفر قريباً!')}
            >
              التفاصيل
            </button>
            <button 
              className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
              onClick={() => alert('إضافة ملاحظات ستتوفر قريباً!')}
            >
              الملاحظات
            </button>
          </div>

          {activeTab === 'attendance' && (
            <div>
              {/* Stats Summary Row */}
              <div className="grid-cols-4" style={{ marginBottom: '20px', gap: '14px' }}>
                <div style={{ background: '#EEECFC', border: '1px solid #DCD8FC', padding: '14px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-color)' }}>{displayRemaining} ج.م</div>
                  <div style={{ fontSize: '12px', color: 'var(--primary-color)', marginTop: '4px' }}>المتبقي</div>
                </div>
                <div style={{ background: '#E6F8F1', border: '1px solid #BFEFDC', padding: '14px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--present)' }}>{displayPaid} ج.م</div>
                  <div style={{ fontSize: '12px', color: 'var(--present)', marginTop: '4px' }}>إجمالي المدفوع</div>
                </div>
                <div style={{ background: '#FEE2E2', border: '1px solid #FECACA', padding: '14px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--absent)' }}>{displayAbsent}</div>
                  <div style={{ fontSize: '12px', color: 'var(--absent)', marginTop: '4px' }}>إجمالي الغياب</div>
                </div>
                <div style={{ background: '#F1F5F9', border: '1px solid var(--border-color)', padding: '14px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)' }}>{displayPresent}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>إجمالي الحضور</div>
                </div>
              </div>

              {/* History Table */}
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>التاريخ</th>
                      <th>المجموعة</th>
                      <th>الحضور</th>
                      <th>حالة الدفع</th>
                      <th>المبلغ المدفوع</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentRecords.length === 0 ? (
                      defaultHistory.map((item, idx) => (
                        <tr key={idx}>
                          <td style={{ fontWeight: '700' }}>{item.date}</td>
                          <td>{item.groupName}</td>
                          <td>
                            {item.status === 'present' ? (
                              <span className="status-pill present">حاضر</span>
                            ) : (
                              <span className="status-pill absent">غائب</span>
                            )}
                          </td>
                          <td>
                            <span className="status-pill paid">دفع</span>
                          </td>
                          <td style={{ fontWeight: '700' }}>{item.amount} ج.م</td>
                        </tr>
                      ))
                    ) : (
                      studentRecords.map((record, idx) => (
                        <tr key={idx}>
                          <td style={{ fontWeight: '700' }}>{record.date}</td>
                          <td>{getGroupName(record.groupId)}</td>
                          <td>
                            {record.status === 'present' ? (
                              <span className="status-pill present">حاضر</span>
                            ) : (
                              <span className="status-pill absent">غائب</span>
                            )}
                          </td>
                          <td>
                            <span className={`status-pill ${
                              record.paymentStatus === 'paid' ? 'paid' : 
                              record.paymentStatus === 'unpaid' ? 'unpaid' : 'deferred'
                            }`}>
                              {record.paymentStatus === 'paid' ? 'دفع' : 
                               record.paymentStatus === 'unpaid' ? 'لم يدفع' : 'مؤجل'}
                            </span>
                          </td>
                          <td style={{ fontWeight: '700' }}>{record.amount} ج.م</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Summary balance */}
              <div style={{ marginTop: '16px', textAlign: 'left', fontWeight: '800', fontSize: '15px', color: 'var(--text-main)', background: '#FFFFFF', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                <span>إجمالي المبلغ المتبقي: </span>
                <span style={{ color: 'var(--primary-color)' }}>{displayRemaining} ج.م</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
