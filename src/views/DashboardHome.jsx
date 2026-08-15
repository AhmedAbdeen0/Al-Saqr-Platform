import React, { useState } from 'react';
import { Calendar, Users, Clock, ArrowLeft, Bell } from 'lucide-react';

export default function DashboardHome({ groups, students, onViewChange, onSelectGroup }) {
  const daysOfWeek = [
    { name: 'السبت', code: 6 },
    { name: 'الأحد', code: 0 },
    { name: 'الاثنين', code: 1 },
    { name: 'الثلاثاء', code: 2 },
    { name: 'الأربعاء', code: 3 },
    { name: 'الخميس', code: 4 },
    { name: 'الجمعة', code: 5 }
  ];

  // Default to Tuesday as in the screenshots ("الثلاثاء، 21 مايو 2024")
  const [selectedDayCode, setSelectedDayCode] = useState(2);

  // Group days mappings
  const groupDaysMap = {
    'g1': 2, // Tuesday
    'g2': 2, // Tuesday
    'g3': 2, // Tuesday
    'g4': 1, // Monday
    'g5': 6, // Saturday
  };

  const getSubjectIconColor = (subject) => {
    switch (subject) {
      case 'english': return { bg: '#EEECFC', text: '#4E36E2' }; // purple
      case 'chemistry': return { bg: '#E0F2FE', text: '#0369A1' }; // blue
      case 'math': return { bg: '#FEE2E2', text: '#B91C1C' }; // red
      case 'physics': return { bg: '#F0FDF4', text: '#15803D' }; // green
      default: return { bg: '#F1F5F9', text: '#475569' };
    }
  };

  const todayGroups = groups.filter(g => {
    const dayCode = groupDaysMap[g.id] !== undefined ? groupDaysMap[g.id] : 2;
    return dayCode === selectedDayCode;
  });

  const getDayName = (code) => {
    return daysOfWeek.find(d => d.code === code)?.name || '';
  };

  return (
    <div>
      {/* Welcome Banner */}
      <div className="page-header" style={{ background: '#FFFFFF', padding: '24px', borderRadius: '16px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#1E293B' }}>مرحباً أستاذ أحمد 👋</h2>
            <p style={{ fontSize: '13.5px', color: '#64748B', marginTop: '4px' }}>أتمنى لك يوماً سعيداً وموفقاً.</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ background: '#F1F5F9', padding: '10px 16px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', fontWeight: '700', color: '#475569' }}>
              <Calendar size={18} />
              <span>الثلاثاء، 21 مايو 2024</span>
            </div>
            <button style={{ background: '#F1F5F9', border: 'none', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
              <Bell size={18} style={{ color: '#475569' }} />
              <span style={{ position: 'absolute', top: '10px', right: '10px', width: '8px', height: '8px', background: '#EF4444', borderRadius: '50%' }}></span>
            </button>
          </div>
        </div>
      </div>

      {/* Day Selector Carousel */}
      <div style={{ marginBottom: '12px' }}>
        <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#1E293B', marginBottom: '12px' }}>اختر اليوم</h3>
        <div className="day-carousel">
          {daysOfWeek.map((day) => (
            <div
              key={day.code}
              className={`day-card ${selectedDayCode === day.code ? 'active' : ''}`}
              onClick={() => setSelectedDayCode(day.code)}
            >
              <div className="day-name">{day.name}</div>
              <div className="day-date">{day.code === 2 ? '21 مايو' : 'متاح'}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Heading */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#1E293B' }}>مجموعات يوم {getDayName(selectedDayCode)}</h3>
        <button className="btn btn-outline" style={{ fontSize: '12px', padding: '6px 12px' }} onClick={() => onViewChange('groups')}>
          عرض كل المجموعات
        </button>
      </div>

      {/* Groups Grid */}
      {todayGroups.length === 0 ? (
        <div style={{ background: '#FFFFFF', padding: '60px', borderRadius: '16px', border: '1px solid var(--border-color)', textAlign: 'center', color: 'var(--text-muted)' }}>
          <BookOpen size={48} style={{ color: 'var(--text-light)', marginBottom: '16px' }} />
          <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#1E293B', marginBottom: '4px' }}>لا توجد حصص في هذا اليوم</h4>
          <p style={{ fontSize: '13px' }}>يمكنك إضافة أو جدولة مجموعات جديدة من صفحة الحصص والمجموعات.</p>
        </div>
      ) : (
        <div className="grid-cols-3">
          {todayGroups.map((group) => {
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
                  <span className="student-count">{group.students.length} طالب</span>
                  <button 
                    className="view-btn"
                    onClick={() => {
                      onSelectGroup(group.id);
                      onViewChange('group-detail');
                    }}
                  >
                    <span>عرض المجموعة</span>
                    <ArrowLeft size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
import { BookOpen } from 'lucide-react';
