import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchEmployees, createEmployee, updateEmployee, deleteEmployee, clearError } from '../store/slices/employeeSlice';
import api from '../services/api';
import { gsap } from 'gsap';
import { Search, Plus, Trash2, Eye, X, UserPlus, Pencil } from 'lucide-react';
import './PageStyles.css';

const initialForm = {
  first_name: '', last_name: '', email: '', phone: '', position: '',
  department_id: '', hire_date: '', salary: '', employment_type: 'full-time',
  status: 'active', gender: '', city: '', country: 'Morocco',
};

const Employees = () => {
  const dispatch = useDispatch();
  const { list, loading, pagination, error } = useSelector((state) => state.employees);
  const { user } = useSelector((state) => state.auth);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [departments, setDepartments] = useState([]);
  const isReadOnlyHr = user?.role === 'hr';

  useEffect(() => {
    dispatch(fetchEmployees({ search }));
  }, [dispatch, search]);

  useEffect(() => {
    api.get('/departments').then((res) => setDepartments(res.data || [])).catch(() => {});
  }, []);

  useEffect(() => {
    if (list.length > 0) {
      const ctx = gsap.context(() => {
        gsap.fromTo('.table-row', { x: -20, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.05, duration: 0.4, ease: 'power2.out' });
      });
      return () => ctx.revert();
    }
  }, [list]);

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowModal(false);
    dispatch(clearError());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isReadOnlyHr) return;
    const payload = {
      ...form,
      department_id: form.department_id || null,
      hire_date: form.hire_date || undefined,
      salary: parseFloat(form.salary) || 0,
    };
    if (editingId) {
      dispatch(updateEmployee({ id: editingId, data: payload })).then((result) => {
        if (result.meta.requestStatus === 'fulfilled') resetForm();
      });
    } else {
      dispatch(createEmployee(payload)).then((result) => {
        if (result.meta.requestStatus === 'fulfilled') resetForm();
      });
    }
  };

  const handleEdit = (emp) => {
    if (isReadOnlyHr) return;
    setEditingId(emp.id);
    setForm({
      first_name: emp.first_name || '',
      last_name: emp.last_name || '',
      email: emp.email || '',
      phone: emp.phone || '',
      position: emp.position || '',
      department_id: emp.department_id?.toString() || emp.department?.id?.toString() || '',
      hire_date: emp.hire_date ? emp.hire_date.split('T')[0] : '',
      salary: emp.salary?.toString() || '',
      employment_type: emp.employment_type || 'full-time',
      status: emp.status || 'active',
      gender: emp.gender || '',
      city: emp.city || '',
      country: emp.country || 'Morocco',
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (isReadOnlyHr) return;
    if (window.confirm('Are you sure you want to delete this employee?')) {
      dispatch(deleteEmployee(id));
    }
  };

  return (
    <div className="page-container">
      <div className="page-header-row">
        <div>
          <h1>Employees</h1>
          <p>{pagination?.total ?? list?.length ?? 0} total employees</p>
        </div>
        {!isReadOnlyHr && (
          <button className="btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
            <Plus size={18} /> Add Employee
          </button>
        )}
      </div>

      {error && (
        <div className="form-error" style={{ marginBottom: 16 }}>{error}</div>
      )}

      <div className="filter-bar">
        <div className="search-input">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Position</th>
              <th>Department</th>
              <th>Status</th>
              <th>Hire Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && list.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40 }}><div className="spinner" style={{ margin: '0 auto' }} /></td></tr>
            ) : (
              list.map((emp) => (
                <tr key={emp.id} className="table-row">
                  <td>
                    <div className="employee-cell">
                      <div className="emp-avatar" style={{ background: `hsl(${emp.id * 40}, 60%, 60%)` }}>
                        {emp.first_name?.charAt(0)}{emp.last_name?.charAt(0)}
                      </div>
                      <div>
                        <strong>{emp.first_name} {emp.last_name}</strong>
                        <span>{emp.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>{emp.position}</td>
                  <td><span className="badge">{emp.department?.name || 'N/A'}</span></td>
                  <td><span className={`status-badge ${emp.status}`}>{emp.status}</span></td>
                  <td>{emp.hire_date ? new Date(emp.hire_date).toLocaleDateString() : '-'}</td>
                  <td>
                    <div className="action-buttons">
                      <Link to={`/dashboard/employees/${emp.id}`} className="btn-icon" title="View"><Eye size={16} /></Link>
                      {!isReadOnlyHr && (
                        <>
                          <button className="btn-icon" onClick={() => handleEdit(emp)} title="Edit"><Pencil size={16} /></button>
                          <button className="btn-icon danger" onClick={() => handleDelete(emp.id)} title="Delete"><Trash2 size={16} /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        {list.length === 0 && !loading && (
          <div className="empty-state"><UserPlus size={48} /><p>No employees found</p></div>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId ? 'Edit Employee' : 'Add New Employee'}</h2>
              <button className="btn-icon" onClick={resetForm}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>First Name *</label>
                  <input type="text" required value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input type="text" required value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} disabled={!!editingId} />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Position *</label>
                  <input type="text" required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <select value={form.department_id} onChange={(e) => setForm({ ...form, department_id: e.target.value })}>
                    <option value="">Select department</option>
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Hire Date *</label>
                  <input type="date" required value={form.hire_date} onChange={(e) => setForm({ ...form, hire_date: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Salary (Annual) *</label>
                  <input type="number" required min={0} value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Employment Type</label>
                  <select value={form.employment_type} onChange={(e) => setForm({ ...form, employment_type: e.target.value })}>
                    <option value="full-time">Full Time</option>
                    <option value="part-time">Part Time</option>
                    <option value="contract">Contract</option>
                    <option value="intern">Intern</option>
                  </select>
                </div>
                {editingId && (
                  <div className="form-group">
                    <label>Status</label>
                    <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="terminated">Terminated</option>
                    </select>
                  </div>
                )}
                <div className="form-group">
                  <label>City</label>
                  <input type="text" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <input type="text" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={resetForm}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={loading}>
                  {editingId ? 'Update Employee' : 'Add Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
