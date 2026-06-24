import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import employeeService from '../services/employeeService';
import departmentService from '../services/departmentService';
import './EmployeeForm.css';

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  designation: '',
  salary: '',
  dateOfJoining: '',
  departmentId: '',
};

const EmployeeForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [departments, setDepartments] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    departmentService.getAll().then(setDepartments).catch(() => {});
  }, []);

  useEffect(() => {
    if (isEdit) {
      employeeService.getById(id)
        .then((data) => {
          setForm({
            firstName: data.firstName || '',
            lastName: data.lastName || '',
            email: data.email || '',
            phoneNumber: data.phoneNumber || '',
            designation: data.designation || '',
            salary: data.salary ?? '',
            dateOfJoining: data.dateOfJoining || '',
            departmentId: data.departmentId ?? '',
          });
        })
        .catch(() => setSubmitError('Could not load employee details.'))
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    if (!form.phoneNumber.trim()) newErrors.phoneNumber = 'Phone number is required';
    if (!form.departmentId) newErrors.departmentId = 'Department is required';
    if (form.salary && Number(form.salary) <= 0) newErrors.salary = 'Salary must be a positive number';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    setSubmitError('');

    const payload = {
      ...form,
      salary: form.salary ? Number(form.salary) : null,
      departmentId: Number(form.departmentId),
      dateOfJoining: form.dateOfJoining || null,
    };

    try {
      if (isEdit) {
        await employeeService.update(id, payload);
      } else {
        await employeeService.create(payload);
      }
      navigate('/employees');
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Could not save employee. Please check the details and try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="page-container"><p className="muted">Loading...</p></div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">{isEdit ? 'Edit record' : 'New record'}</p>
          <h1>{isEdit ? 'Edit employee' : 'Add employee'}</h1>
        </div>
      </div>

      <div className="form-card">
        {submitError && <div className="dashboard-error">{submitError}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label>First name</label>
              <input value={form.firstName} onChange={handleChange('firstName')} />
              {errors.firstName && <span className="field-error">{errors.firstName}</span>}
            </div>

            <div className="form-field">
              <label>Last name</label>
              <input value={form.lastName} onChange={handleChange('lastName')} />
              {errors.lastName && <span className="field-error">{errors.lastName}</span>}
            </div>

            <div className="form-field">
              <label>Email</label>
              <input type="email" value={form.email} onChange={handleChange('email')} />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label>Phone number</label>
              <input value={form.phoneNumber} onChange={handleChange('phoneNumber')} />
              {errors.phoneNumber && <span className="field-error">{errors.phoneNumber}</span>}
            </div>

            <div className="form-field">
              <label>Designation</label>
              <input value={form.designation} onChange={handleChange('designation')} placeholder="e.g. Software Engineer" />
            </div>

            <div className="form-field">
              <label>Salary (₹ / year)</label>
              <input type="number" value={form.salary} onChange={handleChange('salary')} placeholder="e.g. 600000" />
              {errors.salary && <span className="field-error">{errors.salary}</span>}
            </div>

            <div className="form-field">
              <label>Date of joining</label>
              <input type="date" value={form.dateOfJoining} onChange={handleChange('dateOfJoining')} />
            </div>

            <div className="form-field">
              <label>Department</label>
              <select value={form.departmentId} onChange={handleChange('departmentId')}>
                <option value="">Select department</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              {errors.departmentId && <span className="field-error">{errors.departmentId}</span>}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate('/employees')}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Saving...' : isEdit ? 'Save changes' : 'Add employee'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
