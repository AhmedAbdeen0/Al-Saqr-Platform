import React, { useState } from 'react';
import { Search, Plus, Clock, Users, ArrowLeft, BookOpen, Trash2 } from 'lucide-react';

export default function GroupsList({ groups, onSelectGroup, onViewChange, onAddGroup, onDeleteGroup }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New group form fields
  const [name, setName] = useState('');
  const [time, setTime] = useState('04:00 PM - 05:30 PM');
  const [subject, setSubject] = useState('english');
  const [price, setPrice] = useState('250');

  const getSubjectIconColor = (subj) => {
    switch (subj) {
      case 'english': return { bg: '#EEECFC', text: '#4E36E2' };
      case 'chemistry': return { bg: '#E0F2FE', text: '#0369A1' };
      case 'math': return { bg: '#FEE2E2', text: '#B91C1C' };
      case 'physics': return { bg: '#F0FDF4', text: '#15803D' };
      default: return { bg: '#F1F5F9', text: '#475569' };
    }
  };

  const filteredGroups = groups.filter((g) => {
    const matchesSearch = g.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = filterSubject === 'all' || g.subject === filterSubject;
    return matchesSearch && matchesSubject;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddGroup({
      name,
      time,
      subject,
      price: parseFloat(price) || 250,
      students: []
    });
    setName('');
    setTime('04:00 PM - 05:30 PM');
    setSubject('english');
    setPrice('250');
    setShowAddModal(false);
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div className="page-title-section">
          <h2 className="page-title">الحصص والمجموعات</h2>
          <p className="page-subtitle">إدارة وتعديل مجموعات التدريس والحصص المجدولة.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} />
          <span>إضافة مجموعة جديدة</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="filters-bar">
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="ابحث عن اسم المجموعة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filters-actions">
          <select
            className="filter-select"
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
          >
            <option value="all">جميع المجموعات</option>
            <option value="english">اللغة الإنجليزية</option>
            <option value="chemistry">الكيمياء</option>
            <option value="math">الرياضيات</option>
            <option value="physics">الفيزياء</option>
          </select>
        </div>
      </div>

      {/* Groups Grid */}
      {filteredGroups.length === 0 ? (
        <div style={{ background: '#FFFFFF', padding: '60px', borderRadius: '16px', border: '1px solid var(--border-color)', textAlign: 'center', color: 'var(--text-muted)' }}>
          <BookOpen size={48} style={{ color: 'var(--text-light)', marginBottom: '16px' }} />
          <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1E293B', marginBottom: '4px' }}>لم يتم العثور على مجموعات</h4>
          <p style={{ fontSize: '13px' }}>جرب تعديل كلمات البحث أو أضف مجموعة جديدة الآن.</p>
        </div>
      ) : (
        <div className="grid-cols-3">
          {filteredGroups.map((group) => {
            const colors = getSubjectIconColor(group.subject);
            return (
              <div key={group.id} className="group-card">
                <div className="group-card-header">
                  <div className="group-meta">
                    <span className="group-name">{group.name}</span>
                    <span className="group-time">
                      <Clock size={13} />
                      {group.time}
                    </span>
                  </div>
                  <div className="group-subject-badge" style={{ backgroundColor: colors.bg, color: colors.text }}>
                    {group.subject === 'english' && <span style={{ fontSize: '20px', fontWeight: 'bold' }}>🇬🇧</span>}
                    {group.subject === 'chemistry' && <span style={{ fontSize: '20px', fontWeight: 'bold' }}>🧪</span>}
                    {group.subject === 'math' && <span style={{ fontSize: '20px', fontWeight: 'bold' }}>🧮</span>}
                    {group.subject === 'physics' && <span style={{ fontSize: '20px', fontWeight: 'bold' }}>⚛️</span>}
                  </div>
                </div>

                <div className="group-info-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="student-count">{group.students.length} طالب</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{group.price} ج.م/حصة</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      className="btn btn-outline btn-icon"
                      style={{ border: 'none', color: '#EF4444', backgroundColor: '#FEF2F2' }}
                      onClick={() => {
                        if (confirm(`هل أنت متأكد من حذف مجموعة "${group.name}"؟ سيتم حذف سجلات الحضور الخاصة بها.`)) {
                          onDeleteGroup(group.id);
                        }
                      }}
                    >
                      <Trash2 size={16} />
                    </button>
                    <button
                      className="view-btn"
                      onClick={() => {
                        onSelectGroup(group.id);
                        onViewChange('group-detail');
                      }}
                    >
                      <span>عرض الطلاب</span>
                      <ArrowLeft size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Group Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">إضافة مجموعة جديدة</h3>
              <button className="close-modal" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
             <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">اسم المجموعة</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="مثال: لغة إنجليزية - الصف الأول الثانوي"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">موعد الحصة</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="مثال: 04:00 PM - 05:30 PM"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">المادة الدراسية</label>
                  <select
                    className="form-input"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    <option value="english">اللغة الإنجليزية</option>
                    <option value="chemistry">الكيمياء</option>
                    <option value="math">الرياضيات</option>
                    <option value="physics">الفيزياء</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">سعر الحصة (جنيه)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-start' }}>
                <button type="submit" className="btn btn-primary">حفظ المجموعة</button>
                <button type="button" className="btn btn-outline" onClick={() => setShowAddModal(false)}>إلغاء</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
