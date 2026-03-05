import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';
import { gsap } from 'gsap';
import { Star, TrendingUp, Plus, X } from 'lucide-react';
import './PageStyles.css';

const Performance = () => {
  const { user } = useSelector((state) => state.auth);
  const canManagePerformance = user?.role === 'admin' || user?.role === 'hr';

  const [reviews, setReviews] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    employee_id: '',
    review_period: '',
    rating: '3.5',
    goals: '',
    achievements: '',
    areas_of_improvement: '',
    comments: '',
  });

  const fetchReviews = useCallback(async () => {
    try {
      const res = await api.get('/performance-reviews');
      const data = res.data;
      setReviews(Array.isArray(data) ? data : (data?.data ?? []));
    } catch (err) {
      setReviews([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchEmployees = useCallback(async () => {
    if (!canManagePerformance) return;
    try {
      const res = await api.get('/employees');
      const data = res.data;
      setEmployees(Array.isArray(data) ? data : (data?.data ?? []));
    } catch (err) {
      setEmployees([]);
    }
  }, [canManagePerformance]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  useEffect(() => {
    if (reviews.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.review-card', { y: 30, opacity: 0, rotateY: 15 }, { y: 0, opacity: 1, rotateY: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out' });
      });
      return () => ctx.revert();
    }
  }, [reviews]);

  const parseList = (text) => {
    return text
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  };

  const openModal = () => {
    setFormError('');
    setForm({
      employee_id: employees[0]?.id?.toString() || '',
      review_period: '',
      rating: '3.5',
      goals: '',
      achievements: '',
      areas_of_improvement: '',
      comments: '',
    });
    setShowModal(true);
  };

  const handleCreateReview = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.employee_id || !form.review_period || !form.rating) {
      setFormError('Please fill all required fields.');
      return;
    }

    try {
      await api.post('/performance-reviews', {
        employee_id: Number(form.employee_id),
        review_period: form.review_period,
        rating: Number(form.rating),
        goals: parseList(form.goals),
        achievements: parseList(form.achievements),
        areas_of_improvement: parseList(form.areas_of_improvement),
        comments: form.comments || null,
      });
      setShowModal(false);
      await fetchReviews();
    } catch (err) {
      setFormError(err?.response?.data?.message || 'Failed to add performance review.');
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} size={16} fill={i < Math.round(rating) ? '#f59e0b' : 'none'} color={i < Math.round(rating) ? '#f59e0b' : '#d1d5db'} />
    ));
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page-container">
      <div className="page-header-row">
        <div>
          <h1>Performance Reviews</h1>
          <p>Track and manage employee performance evaluations</p>
        </div>
        {canManagePerformance && (
          <button className="btn-primary" onClick={openModal}>
            <Plus size={18} /> Add Performance
          </button>
        )}
      </div>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <div className="review-card-header">
              <div className="review-emp-info">
                <div className="emp-avatar" style={{ background: `hsl(${review.employee?.id * 40}, 60%, 60%)` }}>
                  {review.employee?.first_name?.charAt(0)}{review.employee?.last_name?.charAt(0)}
                </div>
                <div>
                  <h4>{review.employee?.first_name} {review.employee?.last_name}</h4>
                  <span>{review.review_period}</span>
                </div>
              </div>
              <span className={`status-badge ${review.status}`}>{review.status}</span>
            </div>
            <div className="review-rating">
              <div className="stars">{renderStars(review.rating)}</div>
              <span className="rating-value">{review.rating}/5</span>
            </div>
            <div className="review-progress">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(review.rating / 5) * 100}%` }}></div>
              </div>
            </div>
            {review.goals && (
              <div className="review-section">
                <h5><TrendingUp size={14} /> Goals</h5>
                <ul>{review.goals.map((g, i) => <li key={i}>{g}</li>)}</ul>
              </div>
            )}
            {review.comments && <p className="review-comments">{review.comments}</p>}
          </div>
        ))}
        {reviews.length === 0 && <div className="empty-state"><Star size={48} /><p>No performance reviews</p></div>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Performance Review</h2>
              <button className="btn-icon" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form className="modal-form" onSubmit={handleCreateReview}>
              {formError && <div className="form-error" style={{ marginBottom: 12 }}>{formError}</div>}
              <div className="form-grid">
                <div className="form-group">
                  <label>Employee *</label>
                  <select
                    required
                    value={form.employee_id}
                    onChange={(e) => setForm((prev) => ({ ...prev, employee_id: e.target.value }))}
                  >
                    <option value="">Select employee</option>
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.first_name} {emp.last_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Review Period *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Q1 2026"
                    value={form.review_period}
                    onChange={(e) => setForm((prev) => ({ ...prev, review_period: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Rating (0-5) *</label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    required
                    value={form.rating}
                    onChange={(e) => setForm((prev) => ({ ...prev, rating: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Goals (comma separated)</label>
                  <input
                    type="text"
                    value={form.goals}
                    onChange={(e) => setForm((prev) => ({ ...prev, goals: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Achievements (comma separated)</label>
                  <input
                    type="text"
                    value={form.achievements}
                    onChange={(e) => setForm((prev) => ({ ...prev, achievements: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Areas of Improvement (comma separated)</label>
                  <input
                    type="text"
                    value={form.areas_of_improvement}
                    onChange={(e) => setForm((prev) => ({ ...prev, areas_of_improvement: e.target.value }))}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Comments</label>
                <textarea
                  rows={3}
                  value={form.comments}
                  onChange={(e) => setForm((prev) => ({ ...prev, comments: e.target.value }))}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Create Review</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Performance;
