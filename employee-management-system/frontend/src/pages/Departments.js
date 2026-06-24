import React, { useEffect, useState } from 'react';
import departmentService from '../services/departmentService';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';
import './Departments.css';

const emptyForm = { name: '', description: '' };

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadDepartments = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await departmentService.getAll();
      setDepartments(data);
    } catch (err) {
      setError('Could not load departments. Please check that the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setFormError('');
  };

  const handleEdit = (dept) => {
    setForm({ name: dept.name, description: dept.description || '' });
    setEditingId(dept.id);
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormError('Department name is required');
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      if (editingId) {
        await departmentService.update(editingId, form);
        setToast({ message: 'Department updated.', type: 'success' });
      } else {
        await departmentService.create(form);
        setToast({ message: 'Department created.', type: 'success' });
      }
      resetForm();
      loadDepartments();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Could not save department.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirmed = async () => {
    try {
      await departmentService.delete(deleteTarget.id);
      setToast({ message: `${deleteTarget.name} was removed.`, type: 'success' });
      setDeleteTarget(null);
      loadDepartments();
    } catch (err) {
      setToast({
        message: err.response?.data?.message || 'Could not delete department.',
        type: 'error',
      });
      setDeleteTarget(null);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Organization</p>
          <h1>Departments</h1>
        </div>
      </div>

      <div className="dept-layout">
        <div className="dept-list-section">
          {error && <div className="dashboard-error">{error}</div>}

          {loading ? (
            <p className="muted">Loading departments...</p>
          ) : departments.length === 0 ? (
            <div className="empty-state">No departments yet. Create one using the form.</div>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Employees</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {departments.map((dept) => (
                  <tr key={dept.id}>
                    <td>{dept.name}</td>
                    <td>{dept.description || '—'}</td>
                    <td>{dept.employeeCount ?? 0}</td>
                    <td className="row-actions">
                      <button className="btn-icon" onClick={() => handleEdit(dept)}>Edit</button>
                      <button className="btn-icon" onClick={() => setDeleteTarget(dept)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="dept-form-section">
          <div className="form-card">
            <h2>{editingId ? 'Edit department' : 'New department'}</h2>
            {formError && <div className="dashboard-error">{formError}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label>Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Engineering"
                />
              </div>
              <div className="form-field">
                <label>Description</label>
                <input
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Optional"
                />
              </div>
              <div className="form-actions">
                {editingId && (
                  <button type="button" className="btn-secondary" onClick={resetForm}>
                    Cancel
                  </button>
                )}
                <button type="submit" className="btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Save changes' : 'Create department'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Remove department?"
        message={deleteTarget ? `This will permanently remove "${deleteTarget.name}". Employees in this department will need to be reassigned.` : ''}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
};

export default Departments;
