import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';
import { gsap } from 'gsap';
import { CheckCircle, Plus, X, Users } from 'lucide-react';
import './PageStyles.css';

const Payroll = () => {
  const { user } = useSelector((state) => state.auth);
  const canManagePayroll = user?.role === 'admin' || user?.role === 'hr';

  const [payrolls, setPayrolls] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    employee_id: '',
    pay_period_start: '',
    pay_period_end: '',
    bonus: '',
    deductions: '',
  });

  const fetchPayrolls = useCallback(async () => {
    try {
      const res = await api.get('/payrolls');
      const data = res.data;
      setPayrolls(Array.isArray(data) ? data : (data?.data ?? []));
    } catch (err) {
      setPayrolls([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAllPages = useCallback(async (path) => {
    const allRows = [];
    let page = 1;
    let lastPage = 1;

    do {
      const res = await api.get(path, { params: { page } });
      const payload = res.data;
      const rows = Array.isArray(payload) ? payload : (payload?.data ?? []);
      allRows.push(...rows);
      lastPage = payload?.last_page ?? 1;
      page += 1;
    } while (page <= lastPage);

    return allRows;
  }, []);

  const fetchEmployees = useCallback(async () => {
    try {
      const rows = await fetchAllPages('/employees');
      setEmployees(rows);
    } catch (err) {
      setEmployees([]);
    }
  }, [fetchAllPages]);

  useEffect(() => {
    const run = async () => {
      await Promise.all([fetchPayrolls(), fetchEmployees()]);
    };
    run();
  }, [fetchPayrolls, fetchEmployees]);

  useEffect(() => {
    if (payrolls.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.table-row', { x: -20, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.03, duration: 0.4, ease: 'power2.out' });
      });
      return () => ctx.revert();
    }
  }, [payrolls]);

  const recentEmployees = useMemo(() => {
    return [...employees]
      .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
      .slice(0, 8);
  }, [employees]);

  const openModal = () => {
    setFormError('');
    setForm({
      employee_id: employees[0]?.id?.toString() || '',
      pay_period_start: '',
      pay_period_end: '',
      bonus: '',
      deductions: '',
    });
    setShowModal(true);
  };

  const handleCreatePayroll = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.employee_id || !form.pay_period_start || !form.pay_period_end) {
      setFormError('Please fill all required fields.');
      return;
    }
    try {
      await api.post('/payrolls', {
        employee_id: Number(form.employee_id),
        pay_period_start: form.pay_period_start,
        pay_period_end: form.pay_period_end,
        bonus: form.bonus ? Number(form.bonus) : 0,
        deductions: form.deductions ? Number(form.deductions) : 0,
      });
      setShowModal(false);
      await fetchPayrolls();
    } catch (err) {
      setFormError(err?.response?.data?.message || 'Failed to add payroll.');
    }
  };

  const handleMarkPaid = async (id) => {
    try {
      await api.post(`/payrolls/${id}/pay`);
      fetchPayrolls();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page-container">
      <div className="page-header-row">
        <div>
          <h1>Payroll</h1>
          <p>Manage employee payroll and compensation</p>
        </div>
        {canManagePayroll && (
          <button className="btn-primary" onClick={openModal}>
            <Plus size={18} /> Add Payroll
          </button>
        )}
      </div>

      <div className="table-container" style={{ marginBottom: 24 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Users size={18} /> Recently Added Employees
          </h3>
        </div>
        <div style={{ padding: '16px 20px' }}>
          {recentEmployees.length === 0 ? (
            <p className="no-data">No employees found.</p>
          ) : (
            <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 12 }}>
              {recentEmployees.map((emp) => (
                <div key={emp.id} className="leave-card" style={{ padding: 14 }}>
                  <div className="employee-cell">
                    <div className="emp-avatar" style={{ background: `hsl(${emp.id * 40}, 60%, 60%)` }}>
                      {emp.first_name?.charAt(0)}{emp.last_name?.charAt(0)}
                    </div>
                    <div>
                      <strong>{emp.first_name} {emp.last_name}</strong>
                      <span>{emp.position}</span>
                    </div>
                  </div>
                  <div style={{ marginTop: 8, fontSize: 12, color: 'var(--gray)' }}>
                    Added: {emp.created_at ? new Date(emp.created_at).toLocaleDateString() : '-'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Period</th>
              <th>Basic Salary</th>
              <th>Bonus</th>
              <th>Deductions</th>
              <th>Tax</th>
              <th>Net Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payrolls.map((p) => (
              <tr key={p.id} className="table-row">
                <td><strong>{p.employee?.first_name} {p.employee?.last_name}</strong></td>
                <td>{new Date(p.pay_period_start).toLocaleDateString()} - {new Date(p.pay_period_end).toLocaleDateString()}</td>
                <td>${Number(p.basic_salary).toLocaleString()}</td>
                <td className="text-success">${Number(p.bonus).toLocaleString()}</td>
                <td className="text-danger">-${Number(p.deductions).toLocaleString()}</td>
                <td className="text-danger">-${Number(p.tax).toLocaleString()}</td>
                <td><strong>${Number(p.net_salary).toLocaleString()}</strong></td>
                <td><span className={`status-badge ${p.status}`}>{p.status}</span></td>
                <td>
                  {p.status === 'pending' && canManagePayroll && (
                    <button
                      className="btn-success-sm"
                      style={{ border: '1px solid #059669' }}
                      onClick={() => handleMarkPaid(p.id)}
                    >
                      <CheckCircle size={14} /> Pay
                    </button>
                  )}
                  {p.status === 'paid' && (
                    <span className="badge" style={{ background: '#ecfdf5', color: '#059669' }}>Paid</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {payrolls.length === 0 && !loading && (
          <div className="empty-state"><CheckCircle size={48} /><p>No payroll records</p></div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Payroll</h2>
              <button className="btn-icon" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form className="modal-form" onSubmit={handleCreatePayroll}>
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
                <label>Pay Period Start *</label>
                <input
                  type="date"
                  required
                  value={form.pay_period_start}
                  onChange={(e) => setForm((prev) => ({ ...prev, pay_period_start: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Pay Period End *</label>
                <input
                  type="date"
                  required
                  value={form.pay_period_end}
                  onChange={(e) => setForm((prev) => ({ ...prev, pay_period_end: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Bonus</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.bonus}
                  onChange={(e) => setForm((prev) => ({ ...prev, bonus: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Deductions</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.deductions}
                  onChange={(e) => setForm((prev) => ({ ...prev, deductions: e.target.value }))}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Create Payroll</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payroll;
