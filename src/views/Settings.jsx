import React, { useState } from 'react';
import { Save, User, FileText, BookOpen, ShieldAlert } from 'lucide-react';

export default function Settings({ teacherInfo, onUpdateTeacherInfo }) {
  const [activeTab, setActiveTab] = useState('profile');
  
  // Form fields state
  const [name, setName] = useState(teacherInfo.name || 'أستاذ أحمد');
  const [email, setEmail] = useState(teacherInfo.email || 'ahmed.teacher@example.com');
  const [phone, setPhone] = useState(teacherInfo.phone || '01012345678');
  const [subject, setSubject] = useState(teacherInfo.subject || 'اللغة الإنجليزية');
  const [defaultPrice, setDefaultPrice] = useState(teacherInfo.defaultPrice || '250');
  const [about, setAbout] = useState(teacherInfo.about || 'معلم مادة اللغة الإنجليزية بخبرة أكثر من 8 سنوات في التدريس.');

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateTeacherInfo({
      name,
      email,
      phone,
      subject,
      defaultPrice: parseFloat(defaultPrice) || 250,
      about
    });
    alert('تم حفظ التغييرات بنجاح!');
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div className="page-title-section">
          <h2 className="page-title">الإعدادات</h2>
          <p className="page-subtitle">تحديث وإدارة الملف الشخصي للمعلم وتفاصيل الحساب.</p>
        </div>
      </div>

      <div className="dashboard-card" style={{ padding: 0 }}>
        {/* Tabs */}
        <div className="tabs-container" style={{ padding: '0 24px', borderBottom: '1px solid var(--border-color)', margin: 0 }}>
          <button 
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            الملف الشخصي
          </button>
          <button 
            className={`tab-btn ${activeTab === 'teacher_info' ? 'active' : ''}`}
            onClick={() => alert('ميزة معلومات المعلم الإضافية ستتوفر قريباً!')}
          >
            معلومات المعلم
          </button>
          <button 
            className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={() => alert('إعدادات الإشعارات ستتوفر قريباً!')}
          >
            إشعارات
          </button>
          <button 
            className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => alert('ميزة تغيير كلمة المرور ستتوفر قريباً!')}
          >
            تغيير كلمة المرور
          </button>
        </div>

        {activeTab === 'profile' && (
          <form onSubmit={handleSubmit} style={{ padding: '32px' }}>
            {/* Avatar section */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px' }}>
              <div className="user-cell-avatar" style={{ width: '80px', height: '80px', fontSize: '32px' }}>
                {name ? name[0] : 'أ'}
              </div>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: '800' }}>صورة الملف الشخصي</h4>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>تظهر في القائمة الجانبية ولوحة التحكم</p>
                <button type="button" className="btn btn-outline" style={{ marginTop: '10px', fontSize: '12px', padding: '6px 12px' }} onClick={() => alert('رفع الصورة متاح في نسخة الإنتاج!')}>
                  تغيير الصورة
                </button>
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">الاسم الكامل للمعلم</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">البريد الإلكتروني</label>
                <input
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">رقم الهاتف</label>
                <input
                  type="text"
                  className="form-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">المادة الدراسية</label>
                <input
                  type="text"
                  className="form-input"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ maxWidth: '300px' }}>
              <label className="form-label">السعر الافتراضي للحصة (جنيه)</label>
              <input
                type="number"
                className="form-input"
                value={defaultPrice}
                onChange={(e) => setDefaultPrice(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">نبذة تعريفية</label>
              <textarea
                className="form-input"
                style={{ minHeight: '100px', resize: 'vertical' }}
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                placeholder="اكتب نبذة عن خبرتك الأكاديمية ومجال تدريسك..."
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button type="submit" className="btn btn-primary">
                <Save size={16} />
                <span>حفظ التغييرات</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
