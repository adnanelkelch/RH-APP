import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { gsap } from 'gsap';
import { fetchDashboardStats, fetchAttendanceOverview, fetchDepartmentDistribution, fetchPayrollSummary, fetchRecentActivities } from '../store/slices/dashboardSlice';
import { Users, UserCheck, Building2, Calendar, Briefcase, Clock, DollarSign, UserPlus, TrendingUp, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import './Dashboard.css';

const COLORS = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Dashboard = () => {
  const dispatch = useDispatch();
  const { stats, attendanceOverview, departmentDistribution, payrollSummary, recentActivities, loading } = useSelector((state) => state.dashboard);
  const cardsRef = useRef(null);

  useEffect(() => {
    dispatch(fetchDashboardStats());
    dispatch(fetchAttendanceOverview());
    dispatch(fetchDepartmentDistribution());
    dispatch(fetchPayrollSummary());
    dispatch(fetchRecentActivities());
  }, [dispatch]);

  useEffect(() => {
    if (stats) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.stat-card', {
          y: 30, opacity: 0,
        }, {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out',
        });
        gsap.fromTo('.chart-card', {
          y: 40, opacity: 0,
        }, {
          y: 0, opacity: 1, stagger: 0.15, duration: 0.7, delay: 0.3, ease: 'power3.out',
        });
      });
      return () => ctx.revert();
    }
  }, [stats]);

  const statCards = [
    { icon: Users, label: 'Total Employees', value: stats?.total_employees || 0, color: '#6366f1', bg: '#eef2ff' },
    { icon: UserCheck, label: 'Active Employees', value: stats?.active_employees || 0, color: '#10b981', bg: '#ecfdf5' },
    { icon: Building2, label: 'Departments', value: stats?.departments || 0, color: '#0ea5e9', bg: '#e0f2fe' },
    { icon: Calendar, label: 'Pending Leaves', value: stats?.pending_leaves || 0, color: '#f59e0b', bg: '#fffbeb' },
    { icon: Briefcase, label: 'Open Positions', value: stats?.open_positions || 0, color: '#8b5cf6', bg: '#f5f3ff' },
    { icon: Clock, label: 'Present Today', value: stats?.today_present || 0, color: '#06b6d4', bg: '#ecfeff' },
    { icon: DollarSign, label: 'Monthly Payroll', value: `$${(stats?.monthly_payroll || 0).toLocaleString()}`, color: '#10b981', bg: '#ecfdf5' },
    { icon: UserPlus, label: 'New Hires', value: stats?.new_hires || 0, color: '#ec4899', bg: '#fdf2f8' },
  ];

  if (loading && !stats) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's what's happening in your organization.</p>
        </div>
      </div>

      <div className="stats-grid" ref={cardsRef}>
        {statCards.map((card, i) => (
          <div key={i} className="stat-card">
            <div className="stat-card-icon" style={{ background: card.bg, color: card.color }}>
              <card.icon size={22} />
            </div>
            <div className="stat-card-info">
              <span className="stat-card-value">{card.value}</span>
              <span className="stat-card-label">{card.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card chart-wide">
          <div className="chart-header">
            <h3><TrendingUp size={18} /> Attendance Overview</h3>
            <span className="chart-period">Last 7 days</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceOverview || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="present" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="late" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              <Bar dataKey="absent" fill="#ef4444" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3><Building2 size={18} /> Department Distribution</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={departmentDistribution || []} cx="50%" cy="50%" outerRadius={100} innerRadius={60} dataKey="employees" nameKey="name" label={({ name, value }) => `${name}: ${value}`}>
                {(departmentDistribution || []).map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card chart-wide">
          <div className="chart-header">
            <h3><DollarSign size={18} /> Payroll Trend</h3>
            <span className="chart-period">Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={payrollSummary || []}>
              <defs>
                <linearGradient id="colorPayroll" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
              <Area type="monotone" dataKey="total" stroke="#6366f1" fill="url(#colorPayroll)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3><Activity size={18} /> Recent Activities</h3>
          </div>
          <div className="activities-list">
            {(recentActivities || []).map((activity, i) => (
              <div key={i} className="activity-item">
                <div className={`activity-dot ${activity.type}`}></div>
                <div className="activity-info">
                  <p>{activity.message}</p>
                  <span>{new Date(activity.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
            {(!recentActivities || recentActivities.length === 0) && (
              <p className="no-data">No recent activities</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
