import React, { useState } from 'react';
import { Search, Plus, User, Phone, Mail, ArrowLeft, Trash2 } from 'lucide-react';

export default function StudentsList({ students, onSelectStudent, onViewChange, onAddStudent, onDeleteStudent }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New student form
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.phone.includes(searchTerm)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddStudent({
      name: name.trim(),
      phone: phone.trim() || '01012345678',
      email: email.trim() || 'student@example.com',
      notes: notes.trim(),
      joinDate: '16 أغسطس 2026'
    });
    setName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setShowAddModal(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div className="page-title-section">
          <h2 className="page-title">الطلاب</h2>
          <p className="page-subtitle">إدارة سجلات الطلاب، أرقام الهواتف والتفاصيل الشخصية.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          <span>إضافة طالب جديد</span>
        </button>
      </div>

      {/* Filter bar */}
      <div className="filters-bar">
        <div className="search-input-wrapper" style={{ maxWidth: '100%' }}>
          <Search className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="ابحث عن اسم الطالب أو رقم الهاتف..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Students Table */}
      <div className="table-container">
        <table className="custom-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>#</th>
              <th>الاسم الكامل</th>
              <th>رقم الهاتف</th>
              <th>البريد الإلكتروني</th>
              <th>تاريخ التسجيل</th>
              <th style={{ width: '120px', textAlign: 'center' }}>الخيارات</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  لم يتم العثور على طلاب مطابخين للبحث.
                </td>
              </tr>
            ) : (
              filteredStudents.map((student, idx) => (
                <tr key={student.id}>
                  <td>{idx + 1}</td>
                  <td>
                    <div className="user-cell">
                      <div className="user-cell-avatar">
                        {student.name[0]}
                      </div>
                      <div>
                        <span 
                          style={{ fontWeight: '700', color: 'var(--primary-color)', cursor: 'pointer' }}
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
                  <td>{student.phone}</td>
                  <td>{student.email}</td>
                  <td>{student.joinDate || '12 سبتمبر 2023'}</td>
                  <td style={{ textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                      <button
                        className="btn btn-outline btn-icon btn-danger-outline"
                        style={{ width: '32px', height: '32px' }}
                        onClick={() => {
                          if (confirm(`هل أنت متأكد من حذف الطالب "${student.name}" نهائياً من النظام؟`)) {
                            onDeleteStudent(student.id);
                          }
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                      <button
                        className="btn btn-outline btn-icon"
                        style={{ width: '32px', height: '32px' }}
                        onClick={() => {
                          onSelectStudent(student.id);
                          onViewChange('student-detail');
                        }}
                      >
                        <ArrowLeft size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">إضافة طالب جديد</h3>
              <button className="close-modal" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">الاسم الكامل للطالب</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="اكتب الاسم رباعي"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">رقم الهاتف</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="مثال: 01012345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">البريد الإلكتروني</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">ملاحظات إضافية</label>
                <textarea
                  className="form-input"
                  style={{ minHeight: '80px', resize: 'vertical' }}
                  placeholder="اكتب أي ملاحظات دراسية أو طبية..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-start' }}>
                <button type="submit" className="btn btn-primary">إضافة الطالب</button>
                <button type="button" className="btn btn-outline" onClick={() => setShowAddModal(false)}>إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
