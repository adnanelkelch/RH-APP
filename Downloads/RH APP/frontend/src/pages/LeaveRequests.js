import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';
import { gsap } from 'gsap';
import { Calendar, Check, X as XIcon, Plus, Eye } from 'lucide-react';
import './PageStyles.css';

const LeaveRequests = () => {
  const { user } = useSelector((state) => state.auth);
  const canManageRequests = user?.role === 'admin' || user?.role === 'hr';

  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    employee_id: '',
    type: 'annual',
    start_date: '',
    end_date: '',
    reason: '',
  });

  const fetchLeaves = useCallback(async () => {
    setLoading(true);
    try {
      const params = statusFilter ? { status: statusFilter } : {};
      const res = await api.get('/leave-requests', { params });
      const data = res.data;
      setLeaves(Array.isArray(data) ? data : (data?.data ?? []));
    } catch (err) {
      setLeaves([]);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchLeaves();
  }, [fetchLeaves]);

  useEffect(() => {
    if (!canManageRequests) return;
    api.get('/employees')
      .then((res) => {
        const data = res.data;
        const rows = Array.isArray(data) ? data : (data?.data ?? []);
        setEmployees(rows);
      })
      .catch(() => setEmployees([]));
  }, [canManageRequests]);

  useEffect(() => {
    if (leaves.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.leave-card', { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: 'power3.out' });
      });
      return () => ctx.revert();
    }
  }, [leaves]);

  const handleAction = async (id, action) => {
    try {
      await api.post(`/leave-requests/${id}/${action}`);
      await fetchLeaves();
    } catch (err) {
      console.error(err);
      fetchLeaves();
    }
  };

  const openCreateModal = () => {
    setFormError('');
    setForm({
      employee_id: employees[0]?.id?.toString() || '',
      type: 'annual',
      start_date: '',
      end_date: '',
      reason: '',
    });
    setShowCreateModal(true);
  };

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.employee_id || !form.start_date || !form.end_date) {
      setFormError('Please fill all required fields.');
      return;
    }
    try {
      await api.post('/leave-requests', {
        employee_id: Number(form.employee_id),
        type: form.type,
        start_date: form.start_date,
        end_date: form.end_date,
        reason: form.reason || null,
      });
      setShowCreateModal(false);
      await fetchLeaves();
    } catch (err) {
      setFormError(err?.response?.data?.message || 'Failed to create leave request.');
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page-container">
      <div className="page-header-row">
        <div>
          <h1>Leave Requests</h1>
          <p>Manage employee leave applications</p>
        </div>
        {canManageRequests && (
          <button className="btn-primary" onClick={openCreateModal}>
            <Plus size={18} /> Add Request
          </button>
        )}
      </div>

      <div className="filter-bar">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '10px 14px', border: '2px solid #e2e8f0', borderRadius: 8, fontSize: 14, minWidth: 160 }}
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="cards-grid">
        {leaves.map((leave) => (
          <div key={leave.id} className="leave-card">
            <div className="leave-card-header">
              <div className="leave-type-badge">{leave.type}</div>
              <span className={`status-badge ${leave.status}`}>{leave.status}</span>
            </div>
            <div className="leave-card-body">
              <h4>{leave.employee?.first_name} {leave.employee?.last_name}</h4>
              <div className="leave-dates">
                <Calendar size={14} />
                <span>{new Date(leave.start_date).toLocaleDateString()} - {new Date(leave.end_date).toLocaleDateString()}</span>
              </div>
              {leave.reason && <p className="leave-reason">{leave.reason}</p>}
            </div>
            <div className="leave-card-actions">
              <button
                className="btn-secondary"
                style={{ padding: '8px 12px', fontSize: 13 }}
                onClick={() => {
                  setSelectedLeave(leave);
                  setShowDetailsModal(true);
                }}
              >
                <Eye size={14} /> Details
              </button>
            </div>
            {leave.status === 'pending' && (
              <div className="leave-card-actions">
                <button className="btn-success-sm" onClick={() => handleAction(leave.id, 'approve')}>
                  <Check size={14} /> Approve
                </button>
                <button className="btn-danger-sm" onClick={() => handleAction(leave.id, 'reject')}>
                  <XIcon size={14} /> Reject
                </button>
              </div>
            )}
          </div>
        ))}
        {leaves.length === 0 && <div className="empty-state"><Calendar size={48} /><p>No leave requests</p></div>}
      </div>

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Leave Request</h2>
              <button className="btn-icon" onClick={() => setShowCreateModal(false)}><XIcon size={20} /></button>
            </div>
            <form className="modal-form" onSubmit={handleCreateRequest}>
              {formError && <div className="form-error" style={{ marginBottom: 12 }}>{formError}</div>}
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
                <label>Type *</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
                >
                  <option value="annual">Annual</option>
                  <option value="sick">Sick</option>
                  <option value="personal">Personal</option>
                  <option value="maternity">Maternity</option>
                  <option value="paternity">Paternity</option>
                  <option value="unpaid">Unpaid</option>
                </select>
              </div>
              <div className="form-group">
                <label>Start Date *</label>
                <input
                  type="date"
                  required
                  value={form.start_date}
                  onChange={(e) => setForm((prev) => ({ ...prev, start_date: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>End Date *</label>
                <input
                  type="date"
                  required
                  value={form.end_date}
                  onChange={(e) => setForm((prev) => ({ ...prev, end_date: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Reason</label>
                <textarea
                  rows={3}
                  value={form.reason}
                  onChange={(e) => setForm((prev) => ({ ...prev, reason: e.target.value }))}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowCreateModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Create Request</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDetailsModal && selectedLeave && (
        <div className="modal-overlay" onClick={() => setShowDetailsModal(false)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Request Details</h2>
              <button className="btn-icon" onClick={() => setShowDetailsModal(false)}><XIcon size={20} /></button>
            </div>
            <div className="modal-form">
              <div className="mini-table">
                <div className="mini-row"><strong>Employee</strong><span>{selectedLeave.employee?.first_name} {selectedLeave.employee?.last_name}</span></div>
                <div className="mini-row"><strong>Type</strong><span style={{ textTransform: 'capitalize' }}>{selectedLeave.type}</span></div>
                <div className="mini-row"><strong>Status</strong><span className={`status-badge ${selectedLeave.status}`}>{selectedLeave.status}</span></div>
                <div className="mini-row"><strong>Start</strong><span>{new Date(selectedLeave.start_date).toLocaleDateString()}</span></div>
                <div className="mini-row"><strong>End</strong><span>{new Date(selectedLeave.end_date).toLocaleDateString()}</span></div>
                <div className="mini-row"><strong>Created</strong><span>{new Date(selectedLeave.created_at).toLocaleDateString()}</span></div>
                <div className="mini-row"><strong>Approved By</strong><span>{selectedLeave.approver?.name || '-'}</span></div>
                <div className="mini-row"><strong>Approved At</strong><span>{selectedLeave.approved_at ? new Date(selectedLeave.approved_at).toLocaleString() : '-'}</span></div>
              </div>
              {selectedLeave.reason && (
                <div className="form-group" style={{ marginTop: 12 }}>
                  <label>Reason</label>
                  <p style={{ fontSize: 14, color: 'var(--gray)' }}>{selectedLeave.reason}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeaveRequests;
