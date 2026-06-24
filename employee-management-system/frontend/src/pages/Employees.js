import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import employeeService from '../services/employeeService';
import departmentService from '../services/departmentService';
import { useAuth } from '../context/AuthContext';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';
import './Employees.css';

const PAGE_SIZE = 8;

const Employees = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await employeeService.getAll({
        keyword: keyword || undefined,
        departmentId: departmentId || undefined,
        page,
        size: PAGE_SIZE,
        sortBy: 'id',
        sortDir: 'desc',
      });
      setEmployees(data.content || []);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
    } catch (err) {
      setError('Could not load employees. Please check that the backend server is running.');
    } finally {
      setLoading(false);
    }
  }, [keyword, departmentId, page]);

  useEffect(() => {
    departmentService.getAll().then(setDepartments).catch(() => {});
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(0);
  };

  const handleDeleteConfirmed = async () => {
    try {
      await employeeService.delete(deleteTarget.id);
      setToast({ message: `${deleteTarget.firstName} ${deleteTarget.lastName} was removed.`, type: 'success' });
      setDeleteTarget(null);
      loadEmployees();
    } catch (err) {
      setToast({ message: 'Could not delete employee. Please try again.', type: 'error' });
      setDeleteTarget(null);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Directory</p>
          <h1>Employees</h1>
        </div>
        {isAdmin() && (
          <button className="btn-primary" onClick={() => navigate('/employees/new')}>
            + Add employee
          </button>
        )}
      </div>

      <form className="filter-bar" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <select
          value={departmentId}
          onChange={(e) => {
            setDepartmentId(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
        <button type="submit" className="btn-secondary">Search</button>
      </form>

      {error && <div className="dashboard-error">{error}</div>}

      {loading ? (
        <p className="muted">Loading employees...</p>
      ) : employees.length === 0 ? (
        <div className="empty-state">
          <p>No employees found. {isAdmin() && 'Try adding one above.'}</p>
        </div>
      ) : (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Joined</th>
                {isAdmin() && <th></th>}
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.firstName} {emp.lastName}</td>
                  <td>{emp.email}</td>
                  <td>{emp.departmentName || '—'}</td>
                  <td>{emp.designation || '—'}</td>
                  <td>{emp.salary ? `₹${emp.salary.toLocaleString()}` : '—'}</td>
                  <td>{emp.dateOfJoining || '—'}</td>
                  {isAdmin() && (
                    <td className="row-actions">
                      <button className="btn-icon" onClick={() => navigate(`/employees/${emp.id}/edit`)}>
                        Edit
                      </button>
                      <button className="btn-icon" onClick={() => setDeleteTarget(emp)}>
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <span className="pagination-info">
              {totalElements} employee{totalElements !== 1 ? 's' : ''} total
            </span>
            <div className="pagination-controls">
              <button
                className="btn-icon"
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
              >
                ← Prev
              </button>
              <span className="pagination-page">Page {page + 1} of {Math.max(totalPages, 1)}</span>
              <button
                className="btn-icon"
                disabled={page >= totalPages - 1}
                onClick={() => setPage((p) => p + 1)}
              >
                Next →
              </button>
            </div>
          </div>
        </>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        title="Remove employee?"
        message={deleteTarget ? `This will permanently remove ${deleteTarget.firstName} ${deleteTarget.lastName} from the system.` : ''}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
};

export default Employees;
