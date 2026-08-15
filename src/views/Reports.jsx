import React, { useState } from 'react';
import { TrendingUp, Users, Calendar, DollarSign, BarChart2 } from 'lucide-react';

export default function Reports({ groups, students, attendanceRecords }) {
  const [selectedMonth, setSelectedMonth] = useState('2024-05');
  const [selectedGroup, setSelectedGroup] = useState('all');
  const [reportType, setReportType] = useState('attendance_payment');

  // Realistic mock data calculations or fallback
  const totalRevenue = 3750;
  const attendanceRate = 85;
  const totalStudentsCount = students.length || 30;
  const totalPresentCount = 12;

  // Let's create an SVG line chart to plot attendance vs absence over the month.
  // 15 days data points
  const presentData = [15, 18, 12, 19, 22, 20, 24, 21, 25, 23, 27, 26, 28, 29, 28];
  const absentData = [5, 4, 8, 3, 2, 4, 1, 3, 2, 5, 1, 2, 1, 0, 1];
  const daysLabels = ['1 مايو', '3 مايو', '5 مايو', '7 مايو', '9 مايو', '11 مايو', '13 مايو', '15 مايو', '17 مايو', '19 مايو', '21 مايو', '23 مايو', '25 مايو', '27 مايو', '29 مايو'];

  // SVG dimensions
  const width = 800;
  const height = 240;
  const padding = 40;

  // Map values to coordinates
  const getCoordinates = (data) => {
    const maxVal = 35; // Max students
    return data.map((val, idx) => {
      const x = padding + (idx * (width - 2 * padding)) / (data.length - 1);
      const y = height - padding - (val * (height - 2 * padding)) / maxVal;
      return { x, y };
    });
  };

  const presentCoords = getCoordinates(presentData);
  const absentCoords = getCoordinates(absentData);

  // Generate SVG path descriptions
  const getPathString = (coords) => {
    if (coords.length === 0) return '';
    return coords.reduce((acc, coord, idx) => {
      return idx === 0 ? `M ${coord.x} ${coord.y}` : `${acc} L ${coord.x} ${coord.y}`;
    }, '');
  };

  const presentPath = getPathString(presentCoords);
  const absentPath = getPathString(absentCoords);

  // Generate SVG area paths for nice gradients
  const getAreaPathString = (coords) => {
    if (coords.length === 0) return '';
    const first = coords[0];
    const last = coords[coords.length - 1];
    const path = getPathString(coords);
    return `${path} L ${last.x} ${height - padding} L ${first.x} ${height - padding} Z`;
  };

  const presentAreaPath = getAreaPathString(presentCoords);
  const absentAreaPath = getAreaPathString(absentCoords);

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div className="page-title-section">
          <h2 className="page-title">التقارير والإحصائيات</h2>
          <p className="page-subtitle">تحليل وتلخيص حضور الطلاب، الغياب والتدفقات المالية الشهرية.</p>
        </div>
      </div>

      {/* Filters bar */}
      <div className="filters-bar">
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ marginBottom: 0, flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted)' }}>الشهر:</span>
            <select
              className="filter-select"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              <option value="2024-05">مايو 2024</option>
              <option value="2024-06">يونيو 2024</option>
              <option value="2024-07">يوليو 2024</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0, flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted)' }}>المجموعة:</span>
            <select
              className="filter-select"
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
            >
              <option value="all">الكل</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>{g.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: 0, flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted)' }}>نوع التقرير:</span>
            <select
              className="filter-select"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="attendance_payment">تقرير الحضور والدفع</option>
              <option value="attendance_only">تقرير حضور فقط</option>
              <option value="payment_only">تقرير مالي فقط</option>
            </select>
          </div>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid-cols-4" style={{ marginBottom: '28px' }}>
        <div className="kpi-card">
          <div className="kpi-content">
            <span className="kpi-title">إجمالي الإيرادات</span>
            <span className="kpi-value" style={{ color: 'var(--primary-color)' }}>{totalRevenue} ج.م</span>
          </div>
          <div className="kpi-icon-container" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary-color)' }}>
            <DollarSign size={22} />
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-content">
            <span className="kpi-title">معدل الحضور</span>
            <span className="kpi-value" style={{ color: 'var(--present)' }}>{attendanceRate}%</span>
          </div>
          <div className="kpi-icon-container" style={{ backgroundColor: 'var(--present-bg)', color: 'var(--present)' }}>
            <TrendingUp size={22} />
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-content">
            <span className="kpi-title">إجمالي الطلاب</span>
            <span className="kpi-value" style={{ color: 'var(--text-main)' }}>{totalStudentsCount} طالب</span>
          </div>
          <div className="kpi-icon-container" style={{ backgroundColor: '#F1F5F9', color: 'var(--text-muted)' }}>
            <Users size={22} />
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-content">
            <span className="kpi-title">عدد أيام الحضور</span>
            <span className="kpi-value" style={{ color: '#F59E0B' }}>{totalPresentCount} أيام</span>
          </div>
          <div className="kpi-icon-container" style={{ backgroundColor: '#FEF3C7', color: '#F59E0B' }}>
            <Calendar size={22} />
          </div>
        </div>
      </div>

      {/* SVG Line Chart */}
      <div className="dashboard-card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text-main)' }}>الحضور والغياب خلال الشهر</h3>
          <div style={{ display: 'flex', gap: '16px', fontSize: '13px', fontWeight: '700' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '3px', background: 'var(--present)' }}></span>
              <span>الحضور</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ display: 'inline-block', width: '12px', height: '12px', borderRadius: '3px', background: 'var(--absent)' }}></span>
              <span>الغياب</span>
            </div>
          </div>
        </div>

        <div style={{ width: '100%', overflowX: 'auto' }}>
          <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', minWidth: '700px', height: 'auto', display: 'block' }}>
            <defs>
              <linearGradient id="presentGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--present)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--present)" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="absentGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--absent)" stopOpacity="0.2" />
                <stop offset="100%" stopColor="var(--absent)" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Gridlines */}
            {[0, 10, 20, 30].map((val, idx) => {
              const y = height - padding - (val * (height - 2 * padding)) / 35;
              return (
                <g key={idx}>
                  <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="var(--border-color)" strokeDasharray="3" />
                  <text x={padding - 10} y={y + 4} textAnchor="end" fontSize="11" fill="var(--text-muted)">{val}</text>
                </g>
              );
            })}

            {/* Area gradients */}
            <path d={presentAreaPath} fill="url(#presentGrad)" />
            <path d={absentAreaPath} fill="url(#absentGrad)" />

            {/* Lines */}
            <path d={presentPath} fill="none" stroke="var(--present)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d={absentPath} fill="none" stroke="var(--absent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

            {/* Dots */}
            {presentCoords.map((coord, idx) => (
              <circle key={idx} cx={coord.x} cy={coord.y} r="4" fill="#FFFFFF" stroke="var(--present)" strokeWidth="2" />
            ))}
            {absentCoords.map((coord, idx) => (
              <circle key={idx} cx={coord.x} cy={coord.y} r="4" fill="#FFFFFF" stroke="var(--absent)" strokeWidth="2" />
            ))}

            {/* X Axis Labels */}
            {presentCoords.map((coord, idx) => (
              <text key={idx} x={coord.x} y={height - 12} textAnchor="middle" fontSize="11" fill="var(--text-muted)">
                {daysLabels[idx]}
              </text>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}
