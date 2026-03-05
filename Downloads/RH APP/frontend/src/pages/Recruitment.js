import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';
import { gsap } from 'gsap';
import { Briefcase, MapPin, DollarSign, Users, Clock, Plus, X } from 'lucide-react';
import './PageStyles.css';

const Recruitment = () => {
  const { user } = useSelector((state) => state.auth);
  const canManageRecruitment = user?.role === 'admin' || user?.role === 'hr';

  const [jobs, setJobs] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    title: '',
    department_id: '',
    description: '',
    requirements: '',
    location: '',
    employment_type: 'full-time',
    salary_min: '',
    salary_max: '',
    closing_date: '',
  });

  const fetchJobs = useCallback(async () => {
    try {
      const res = await api.get('/jobs');
      const data = res.data;
      setJobs(Array.isArray(data) ? data : (data?.data ?? []));
    } catch (err) {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDepartments = useCallback(async () => {
    if (!canManageRecruitment) return;
    try {
      const res = await api.get('/departments');
      const data = res.data;
      setDepartments(Array.isArray(data) ? data : (data?.data ?? []));
    } catch (err) {
      setDepartments([]);
    }
  }, [canManageRecruitment]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  useEffect(() => {
    if (jobs.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.job-card', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15, duration: 0.6, ease: 'power3.out' });
      });
      return () => ctx.revert();
    }
  }, [jobs]);

  const parseRequirements = (text) => {
    return text
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  };

  const openModal = () => {
    setFormError('');
    setForm({
      title: '',
      department_id: departments[0]?.id?.toString() || '',
      description: '',
      requirements: '',
      location: '',
      employment_type: 'full-time',
      salary_min: '',
      salary_max: '',
      closing_date: '',
    });
    setShowModal(true);
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.title || !form.description) {
      setFormError('Please fill all required fields.');
      return;
    }
    try {
      await api.post('/jobs', {
        title: form.title,
        department_id: form.department_id ? Number(form.department_id) : null,
        description: form.description,
        requirements: parseRequirements(form.requirements),
        location: form.location || null,
        employment_type: form.employment_type,
        salary_min: form.salary_min ? Number(form.salary_min) : null,
        salary_max: form.salary_max ? Number(form.salary_max) : null,
        closing_date: form.closing_date || null,
      });
      setShowModal(false);
      await fetchJobs();
    } catch (err) {
      setFormError(err?.response?.data?.message || 'Failed to add recruitment/job.');
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page-container">
      <div className="page-header-row">
        <div>
          <h1>Recruitment</h1>
          <p>Manage job postings and applications</p>
        </div>
        {canManageRecruitment && (
          <button className="btn-primary" onClick={openModal}>
            <Plus size={18} /> Add Recruitment
          </button>
        )}
      </div>

      <div className="jobs-grid">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <div className="job-card-header">
              <h3>{job.title}</h3>
              <span className={`status-badge ${job.status}`}>{job.status}</span>
            </div>
            <p className="job-description">{job.description?.substring(0, 120)}...</p>
            <div className="job-meta">
              <span><MapPin size={14} /> {job.location || 'Remote'}</span>
              <span><Briefcase size={14} /> {job.employment_type}</span>
              {job.salary_min && <span><DollarSign size={14} /> ${Number(job.salary_min).toLocaleString()} - ${Number(job.salary_max).toLocaleString()}</span>}
            </div>
            <div className="job-footer">
              <span className="applicant-count"><Users size={14} /> {job.applications_count || 0} applicants</span>
              {job.closing_date && <span className="closing-date"><Clock size={14} /> Closes {new Date(job.closing_date).toLocaleDateString()}</span>}
            </div>
            {job.requirements && (
              <div className="job-tags">
                {job.requirements.map((req, i) => <span key={i} className="tag">{req}</span>)}
              </div>
            )}
          </div>
        ))}
        {jobs.length === 0 && <div className="empty-state"><Briefcase size={48} /><p>No job postings</p></div>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Recruitment</h2>
              <button className="btn-icon" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form className="modal-form" onSubmit={handleCreateJob}>
              {formError && <div className="form-error" style={{ marginBottom: 12 }}>{formError}</div>}
              <div className="form-grid">
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <select
                    value={form.department_id}
                    onChange={(e) => setForm((prev) => ({ ...prev, department_id: e.target.value }))}
                  >
                    <option value="">Select department</option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.id}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Employment Type</label>
                  <select
                    value={form.employment_type}
                    onChange={(e) => setForm((prev) => ({ ...prev, employment_type: e.target.value }))}
                  >
                    <option value="full-time">Full Time</option>
                    <option value="part-time">Part Time</option>
                    <option value="contract">Contract</option>
                    <option value="intern">Intern</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Salary Min</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.salary_min}
                    onChange={(e) => setForm((prev) => ({ ...prev, salary_min: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Salary Max</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.salary_max}
                    onChange={(e) => setForm((prev) => ({ ...prev, salary_max: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Closing Date</label>
                  <input
                    type="date"
                    value={form.closing_date}
                    onChange={(e) => setForm((prev) => ({ ...prev, closing_date: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Requirements (comma separated)</label>
                  <input
                    type="text"
                    value={form.requirements}
                    onChange={(e) => setForm((prev) => ({ ...prev, requirements: e.target.value }))}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                />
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

export default Recruitment;
