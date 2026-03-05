import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { gsap } from 'gsap';
import { Building2, Users, Plus, X } from 'lucide-react';
import './PageStyles.css';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await api.get('/departments');
      setDepartments(res.data || []);
    } catch (err) {
      setDepartments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (departments.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.dept-card', { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'back.out(1.7)' });
      });
      return () => ctx.revert();
    }
  }, [departments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/departments', form);
      setShowModal(false);
      setForm({ name: '', description: '' });
      fetchDepartments();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page-container">
      <div className="page-header-row">
        <div>
          <h1>Departments</h1>
          <p>{departments.length} departments</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Add Department
        </button>
      </div>

      <div className="dept-grid">
        {departments.map((dept) => (
          <div key={dept.id} className="dept-card">
            <div className="dept-icon" style={{ background: `hsl(${dept.id * 50}, 60%, 95%)`, color: `hsl(${dept.id * 50}, 60%, 45%)` }}>
              <Building2 size={28} />
            </div>
            <h3>{dept.name}</h3>
            <p>{dept.description || 'No description'}</p>
            <div className="dept-stat">
              <Users size={16} />
              <span>{dept.employees_count || 0} employees</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Department</h2>
              <button className="btn-icon" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Department Name *</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} rows={3}></textarea>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Departments;
