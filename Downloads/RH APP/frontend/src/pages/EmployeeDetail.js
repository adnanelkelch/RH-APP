import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { gsap } from 'gsap';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, DollarSign, Building2, Briefcase } from 'lucide-react';
import './PageStyles.css';

const EmployeeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/employees/${id}`).then(res => {
      setEmployee(res.data);
    }).catch(() => {
      navigate('/dashboard/employees');
    }).finally(() => {
      setLoading(false);
    });
  }, [id, navigate]);

  useEffect(() => {
    if (employee) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.detail-card', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power3.out' });
      });
      return () => ctx.revert();
    }
  }, [employee]);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!employee) return null;

  return (
    <div className="page-container">
      <button className="btn-back" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back to Employees
      </button>

      <div className="employee-detail-grid">
        <div className="detail-card profile-card">
          <div className="profile-header" style={{ background: `hsl(${employee.id * 40}, 60%, 60%)` }}>
            <div className="profile-avatar-lg">
              {employee.first_name?.charAt(0)}{employee.last_name?.charAt(0)}
            </div>
          </div>
          <div className="profile-body">
            <h2>{employee.first_name} {employee.last_name}</h2>
            <p className="profile-position">{employee.position}</p>
            <span className="profile-id">{employee.employee_id}</span>
            <div className="profile-details">
              <div className="profile-detail"><Mail size={16} />{employee.email}</div>
              <div className="profile-detail"><Phone size={16} />{employee.phone || 'N/A'}</div>
              <div className="profile-detail"><MapPin size={16} />{employee.city || 'N/A'}, {employee.country}</div>
              <div className="profile-detail"><Calendar size={16} />Hired {new Date(employee.hire_date).toLocaleDateString()}</div>
              <div className="profile-detail"><DollarSign size={16} />${Number(employee.salary).toLocaleString()}/year</div>
              <div className="profile-detail"><Building2 size={16} />{employee.department?.name || 'N/A'}</div>
              <div className="profile-detail"><Briefcase size={16} />{employee.employment_type}</div>
            </div>
          </div>
        </div>

        <div className="detail-card">
          <h3>Recent Attendance</h3>
          <div className="mini-table">
            {employee.attendances?.slice(0, 5).map((att, i) => (
              <div key={i} className="mini-row">
                <span>{new Date(att.date).toLocaleDateString()}</span>
                <span className={`status-badge ${att.status}`}>{att.status}</span>
                <span>{att.hours_worked}h</span>
              </div>
            ))}
            {(!employee.attendances || employee.attendances.length === 0) && <p className="no-data">No attendance records</p>}
          </div>
        </div>

        <div className="detail-card">
          <h3>Leave Requests</h3>
          <div className="mini-table">
            {employee.leave_requests?.slice(0, 5).map((leave, i) => (
              <div key={i} className="mini-row">
                <span>{leave.type}</span>
                <span className={`status-badge ${leave.status}`}>{leave.status}</span>
                <span>{new Date(leave.start_date).toLocaleDateString()}</span>
              </div>
            ))}
            {(!employee.leave_requests || employee.leave_requests.length === 0) && <p className="no-data">No leave requests</p>}
          </div>
        </div>

        <div className="detail-card">
          <h3>Performance Reviews</h3>
          <div className="mini-table">
            {employee.performance_reviews?.map((review, i) => (
              <div key={i} className="mini-row">
                <span>{review.review_period}</span>
                <span className="rating">{'★'.repeat(Math.round(review.rating))}{'☆'.repeat(5 - Math.round(review.rating))}</span>
                <span>{review.rating}/5</span>
              </div>
            ))}
            {(!employee.performance_reviews || employee.performance_reviews.length === 0) && <p className="no-data">No reviews yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetail;
