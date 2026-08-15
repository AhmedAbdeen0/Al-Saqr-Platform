import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  HelpCircle,
  CreditCard
} from 'lucide-react';

export default function Sidebar({ currentView, onViewChange, teacherInfo }) {
  const menuItems = [
    { id: 'dashboard', name: 'الرئيسية', icon: LayoutDashboard },
    { id: 'groups', name: 'الحصص والمجموعات', icon: BookOpen },
    { id: 'students', name: 'الطلاب', icon: Users },
    { id: 'reports', name: 'التقارير', icon: BarChart3 },
    { id: 'settings', name: 'الإعدادات', icon: Settings },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="teacher-avatar-container">
          <div className="user-cell-avatar" style={{ width: '48px', height: '48px', fontSize: '18px' }}>
            {teacherInfo.name ? teacherInfo.name[0] : 'أ'}
          </div>
        </div>
        <div className="teacher-info">
          <span className="teacher-name">{teacherInfo.name || 'أستاذ أحمد'}</span>
          <span className="teacher-role">{teacherInfo.role || 'معلم'}</span>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id || 
                           (item.id === 'groups' && currentView === 'group-detail') ||
                           (item.id === 'students' && currentView === 'student-detail');
          return (
            <div
              key={item.id}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
              onClick={() => onViewChange(item.id)}
            >
              <Icon className="sidebar-item-icon" />
              <span className="sidebar-item-text">{item.name}</span>
            </div>
          );
        })}
        
        {/* Support items */}
        <div className="sidebar-item" onClick={() => alert('ميزة مساعدة ستتوفر قريباً!')}>
          <HelpCircle className="sidebar-item-icon" />
          <span className="sidebar-item-text">مساعدة</span>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={() => alert('تم تسجيل الخروج بنجاح!')}>
          <LogOut className="sidebar-item-icon" />
          <span>تسجيل خروج</span>
        </button>
      </div>
    </aside>
  );
}
