import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import employeeService from '../services/employeeService';
import departmentService from '../services/departmentService';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState({ totalEmployees: 0, totalDepartments: 0 });
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStats = async () => {
      try {
        const empPage = await employeeService.getAll({ page: 0, size: 5, sortBy: 'id', sortDir: 'desc' });
        setRecentEmployees(empPage.content || []);
        setStats((prev) => ({ ...prev, totalEmployees: empPage.totalElements || 0 }));

        if (isAdmin()) {
          const depts = await departmentService.getAll();
          setStats((prev) => ({ ...prev, totalDepartments: depts.length || 0 }));
        }
      } catch (err) {
        setError('Could not load dashboard data. Please check that the backend server is running.');
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, [isAdmin]);

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Overview</p>
          <h1>Welcome back, {user?.username}</h1>
        </div>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-value">{loading ? '—' : stats.totalEmployees}</span>
          <span className="stat-label">Total employees</span>
        </div>
        {isAdmin() && (
          <div className="stat-card">
            <span className="stat-value">{loading ? '—' : stats.totalDepartments}</span>
            <span className="stat-label">Departments</span>
          </div>
        )}
        <div className="stat-card">
          <span className="stat-value">{user?.role}</span>
          <span className="stat-label">Access level</span>
        </div>
      </div>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>Recently added employees</h2>
          <Link to="/employees" className="link-view-all">
            View all →
          </Link>
        </div>

        {loading ? (
          <p className="muted">Loading...</p>
        ) : recentEmployees.length === 0 ? (
          <p className="muted">No employees added yet.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Date joined</th>
              </tr>
            </thead>
            <tbody>
              {recentEmployees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.firstName} {emp.lastName}</td>
                  <td>{emp.departmentName || '—'}</td>
                  <td>{emp.designation || '—'}</td>
                  <td>{emp.dateOfJoining || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
