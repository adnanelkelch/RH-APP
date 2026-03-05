import React, { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { gsap } from 'gsap';
import { Clock, LogIn, AlertCircle, Plus, X } from 'lucide-react';
import './PageStyles.css';

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [tableRows, setTableRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState('');
  const [monthFilter, setMonthFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState({
    employee_id: '',
    date: '',
    status: 'present',
    clock_in: '',
    clock_out: '',
    notes: '',
  });

  const formatDate = (d) => d.toISOString().split('T')[0];
  const today = formatDate(new Date());

  const fetchAllPages = useCallback(async (path, params = {}) => {
    const allRows = [];
    let page = 1;
    let lastPage = 1;

    do {
      const res = await api.get(path, { params: { ...params, page } });
      const payload = res.data;
      const rows = Array.isArray(payload) ? payload : (payload?.data ?? []);
      allRows.push(...rows);
      lastPage = payload?.last_page ?? 1;
      page += 1;
    } while (page <= lastPage);

    return allRows;
  }, []);

  const buildRows = useCallback((allEmployees, attendanceRows, selectedDate) => {
    const attendanceByEmployee = new Map(attendanceRows.map((row) => [row.employee_id, row]));
    return allEmployees.map((emp) => {
      const att = attendanceByEmployee.get(emp.id);
      return {
        id: `row-${emp.id}-${selectedDate}`,
        employee_id: emp.id,
        employee: emp,
        date: selectedDate,
        status: att?.status || 'absent',
        clock_in: att?.clock_in || null,
        clock_out: att?.clock_out || null,
        hours_worked: att?.hours_worked || 0,
        overtime_hours: att?.overtime_hours || 0,
      };
    });
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const selectedDate = dateFilter || today;
      const [allEmployees, attendanceRows] = await Promise.all([
        fetchAllPages('/employees'),
        fetchAllPages('/attendances', { date: selectedDate }),
      ]);

      setEmployees(allEmployees);
      setTableRows(buildRows(allEmployees, attendanceRows, selectedDate));
    } catch (err) {
      setEmployees([]);
      setTableRows([]);
    } finally {
      setLoading(false);
    }
  }, [dateFilter, today, fetchAllPages, buildRows]);

  useEffect(() => {
    if (monthFilter) {
      // Month filter keeps the API behavior for monthly records
      const run = async () => {
        setLoading(true);
        try {
          const [allEmployees, monthRows] = await Promise.all([
            fetchAllPages('/employees'),
            fetchAllPages('/attendances', { month: Number(monthFilter.split('-')[1]) }),
          ]);
          setEmployees(allEmployees);
          setTableRows(monthRows);
        } catch (err) {
          setEmployees([]);
          setTableRows([]);
        } finally {
          setLoading(false);
        }
      };
      run();
      return;
    }
    fetchData();
  }, [fetchData, monthFilter, fetchAllPages]);

  useEffect(() => {
    if (tableRows.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.table-row', { x: -20, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.03, duration: 0.4, ease: 'power2.out' });
      });
      return () => ctx.revert();
    }
  }, [tableRows]);

  useEffect(() => {
    const selectedDate = dateFilter || today;
    setForm((prev) => ({ ...prev, date: selectedDate }));
  }, [dateFilter, today]);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'present': return <LogIn size={14} style={{ color: '#10b981' }} />;
      case 'late': return <Clock size={14} style={{ color: '#f59e0b' }} />;
      case 'absent': return <AlertCircle size={14} style={{ color: '#ef4444' }} />;
      default: return null;
    }
  };

  const handleOpenModal = () => {
    setFormError('');
    setForm({
      employee_id: employees[0]?.id?.toString() || '',
      date: dateFilter || today,
      status: 'present',
      clock_in: '',
      clock_out: '',
      notes: '',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!form.employee_id || !form.date || !form.status) {
      setFormError('Please fill in required fields.');
      return;
    }

    try {
      await api.post('/attendances', {
        employee_id: Number(form.employee_id),
        date: form.date,
        status: form.status,
        clock_in: form.clock_in ? new Date(form.clock_in).toISOString() : null,
        clock_out: form.clock_out ? new Date(form.clock_out).toISOString() : null,
        notes: form.notes || null,
      });
      setShowModal(false);
      if (monthFilter) {
        setMonthFilter('');
      }
      await fetchData();
    } catch (err) {
      setFormError(err?.response?.data?.message || 'Failed to add attendance.');
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="page-container">
      <div className="page-header-row">
        <div>
          <h1>Attendance</h1>
          <p>Track employee attendance for all employees</p>
        </div>
        <button className="btn-primary" onClick={handleOpenModal}>
          <Plus size={18} /> Add Attendance
        </button>
      </div>

      <div className="filter-bar">
        <div className="form-group" style={{ marginBottom: 0, minWidth: 160 }}>
          <label style={{ fontSize: 12, marginBottom: 4 }}>Filter by date</label>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => { setDateFilter(e.target.value); setMonthFilter(''); }}
            style={{ padding: '8px 12px', border: '2px solid #e2e8f0', borderRadius: 8, fontSize: 14 }}
          />
        </div>
        <div className="form-group" style={{ marginBottom: 0, minWidth: 160 }}>
          <label style={{ fontSize: 12, marginBottom: 4 }}>Filter by month</label>
          <input
            type="month"
            value={monthFilter}
            onChange={(e) => { setMonthFilter(e.target.value); setDateFilter(''); }}
            style={{ padding: '8px 12px', border: '2px solid #e2e8f0', borderRadius: 8, fontSize: 14 }}
          />
        </div>
        {(dateFilter || monthFilter) && (
          <button className="btn-secondary" style={{ alignSelf: 'flex-end' }} onClick={() => { setDateFilter(''); setMonthFilter(''); }}>
            Clear
          </button>
        )}
      </div>

      <div className="summary-cards">
        <div className="summary-card">
          <LogIn size={24} style={{ color: '#10b981' }} />
          <div>
            <span className="summary-value">{tableRows.filter(a => a.status === 'present').length}</span>
            <span className="summary-label">Present</span>
          </div>
        </div>
        <div className="summary-card">
          <Clock size={24} style={{ color: '#f59e0b' }} />
          <div>
            <span className="summary-value">{tableRows.filter(a => a.status === 'late').length}</span>
            <span className="summary-label">Late</span>
          </div>
        </div>
        <div className="summary-card">
          <AlertCircle size={24} style={{ color: '#ef4444' }} />
          <div>
            <span className="summary-value">{tableRows.filter(a => a.status === 'absent').length}</span>
            <span className="summary-label">Absent</span>
          </div>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Date</th>
              <th>Clock In</th>
              <th>Clock Out</th>
              <th>Hours</th>
              <th>Overtime</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tableRows.map((att) => (
              <tr key={att.id} className="table-row">
                <td><strong>{att.employee?.first_name} {att.employee?.last_name}</strong></td>
                <td>{new Date(att.date).toLocaleDateString()}</td>
                <td>{att.clock_in ? new Date(att.clock_in).toLocaleTimeString() : '-'}</td>
                <td>{att.clock_out ? new Date(att.clock_out).toLocaleTimeString() : '-'}</td>
                <td>{att.hours_worked}h</td>
                <td>{att.overtime_hours > 0 ? `${att.overtime_hours}h` : '-'}</td>
                <td>
                  <span className={`status-badge ${att.status}`}>
                    {getStatusIcon(att.status)} {att.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tableRows.length === 0 && !loading && (
          <div className="empty-state"><Clock size={48} /><p>No attendance records</p></div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add Attendance</h2>
              <button className="btn-icon" onClick={() => setShowModal(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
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
                <label>Date *</label>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Status *</label>
                <select
                  required
                  value={form.status}
                  onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                >
                  <option value="present">Present</option>
                  <option value="late">Late</option>
                  <option value="absent">Absent</option>
                  <option value="half-day">Half Day</option>
                </select>
              </div>
              <div className="form-group">
                <label>Clock In</label>
                <input
                  type="datetime-local"
                  value={form.clock_in}
                  onChange={(e) => setForm((prev) => ({ ...prev, clock_in: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Clock Out</label>
                <input
                  type="datetime-local"
                  value={form.clock_out}
                  onChange={(e) => setForm((prev) => ({ ...prev, clock_out: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Notes</label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Attendance</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
