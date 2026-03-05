import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser, fetchCurrentUser } from '../store/slices/authSlice';
import {
  LayoutDashboard, Users, Clock, Calendar, DollarSign, Star,
  Briefcase, Building2, LogOut, Menu, X, ChevronDown, Search
} from 'lucide-react';
import './DashboardLayout.css';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { path: '/dashboard/employees', icon: Users, label: 'Employees' },
  { path: '/dashboard/attendance', icon: Clock, label: 'Attendance' },
  { path: '/dashboard/leaves', icon: Calendar, label: 'Leave Requests' },
  { path: '/dashboard/payroll', icon: DollarSign, label: 'Payroll' },
  { path: '/dashboard/performance', icon: Star, label: 'Performance' },
  { path: '/dashboard/recruitment', icon: Briefcase, label: 'Recruitment' },
  { path: '/dashboard/departments', icon: Building2, label: 'Departments' },
];

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  useEffect(() => {
    const closeDropdown = () => setProfileOpen(false);
    if (profileOpen) {
      document.addEventListener('click', closeDropdown);
      return () => document.removeEventListener('click', closeDropdown);
    }
  }, [profileOpen]);

  const handleLogout = () => {
    dispatch(logoutUser()).then(() => navigate('/login'));
  };

  return (
    <div className="dashboard-layout">
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'collapsed'}`}>
        <div className="sidebar-header">
          {sidebarOpen && (
            <div className="logo">
              <div className="logo-icon">HR</div>
              <span>HRPro Manager</span>
            </div>
          )}
          <button className="toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          {sidebarOpen && (
            <div className="user-info">
              <div className="user-avatar">{user?.name?.charAt(0) || 'U'}</div>
              <div className="user-details">
                <span className="user-name">{user?.name || 'User'}</span>
                <span className="user-role">{user?.role || 'Employee'}</span>
              </div>
            </div>
          )}
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header">
          <div className="header-left">
            <div className="search-bar">
              <Search size={18} />
              <input type="text" placeholder="Search anything..." />
            </div>
          </div>
          <div className="header-right">
            <div className="profile-dropdown">
              <button className="profile-btn" onClick={(e) => { e.stopPropagation(); setProfileOpen(!profileOpen); }}>
                <div className="profile-avatar">{user?.name?.charAt(0) || 'U'}</div>
                <span>{user?.name || 'User'}</span>
                <ChevronDown size={16} />
              </button>
              {profileOpen && (
                <div className="dropdown-menu" onClick={(e) => e.stopPropagation()}>
                  <button onClick={handleLogout}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
