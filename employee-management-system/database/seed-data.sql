-- ===========================================================
-- Employee Management System - Sample Data Seed Script
-- ===========================================================
-- NOTE: User accounts (admin/employee logins) are NOT seeded here.
-- Spring Security uses BCrypt to hash passwords, and BCrypt hashes
-- are salted/randomized, so a hardcoded hash in SQL is bad practice.
--
-- Instead, create your admin account by calling the register API
-- once the backend is running (see README.md "First-time setup"):
--
--   POST http://localhost:8080/api/auth/register
--   { "username": "admin", "password": "admin123", "role": "ADMIN" }
--
-- The database and tables are auto-created by Hibernate
-- (spring.jpa.hibernate.ddl-auto=update) when the backend starts,
-- so just run this script AFTER starting the backend at least once.
-- ===========================================================

USE employee_management_db;

-- Sample Departments
INSERT INTO departments (name, description) VALUES
  ('Engineering', 'Builds and maintains all software products'),
  ('Human Resources', 'Manages hiring, payroll, and employee welfare'),
  ('Sales', 'Handles client acquisition and revenue growth'),
  ('Finance', 'Manages budgets, accounting, and financial planning'),
  ('Marketing', 'Drives brand awareness and demand generation');

-- Sample Employees (department_id references the order inserted above: 1-5)
INSERT INTO employees (first_name, last_name, email, phone_number, designation, salary, date_of_joining, department_id) VALUES
  ('Aditya', 'Sharma', 'aditya.sharma@company.com', '9876543210', 'Software Engineer', 650000, '2023-06-15', 1),
  ('Priya', 'Nair', 'priya.nair@company.com', '9876543211', 'Senior Software Engineer', 950000, '2021-03-10', 1),
  ('Rahul', 'Verma', 'rahul.verma@company.com', '9876543212', 'HR Manager', 720000, '2020-01-20', 2),
  ('Sneha', 'Iyer', 'sneha.iyer@company.com', '9876543213', 'Sales Executive', 480000, '2024-02-01', 3),
  ('Karthik', 'Raghavan', 'karthik.raghavan@company.com', '9876543214', 'Financial Analyst', 580000, '2022-08-12', 4),
  ('Divya', 'Menon', 'divya.menon@company.com', '9876543215', 'Marketing Lead', 690000, '2021-11-05', 5),
  ('Arjun', 'Reddy', 'arjun.reddy@company.com', '9876543216', 'DevOps Engineer', 780000, '2022-05-18', 1);
