# Employee Management System

A full-stack Employee Management System built with **Spring Boot**, **React**, and **MySQL**, featuring JWT-based authentication and role-based access control (Admin / Employee).

## Features

- 🔐 **JWT Authentication** — secure login/register with role-based access (Admin, Employee)
- 👨‍💼 **Employee CRUD** — add, view, edit, delete employee records
- 🏢 **Department Management** — Admin-only department creation and management
- 🔍 **Search & Filter** — search employees by name/email, filter by department
- 📄 **Pagination & Sorting** — server-side pagination on the employee list
- 🛡️ **Role-Based Access Control** — Admins can manage data; Employees have read-only access
- ⚠️ **Centralized Exception Handling** — clean, consistent API error responses
- ✅ **Input Validation** — both backend (Bean Validation) and frontend (form validation)

## Tech Stack

| Layer       | Technology                                  |
|-------------|----------------------------------------------|
| Frontend    | React 18, React Router v6, Axios            |
| Backend     | Spring Boot 3.2.5, Spring Security, Spring Data JPA |
| Database    | MySQL 8                                      |
| Auth        | JWT (JSON Web Tokens) with BCrypt password hashing |
| Build Tools | Maven (backend), npm (frontend)              |

## Project Structure

```
employee-management-system/
├── backend/                          # Spring Boot application
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/ems/employeemanagement/
│       │   ├── config/               # Security & CORS config
│       │   ├── controller/           # REST controllers
│       │   ├── dto/                  # Data Transfer Objects
│       │   ├── entity/               # JPA entities
│       │   ├── exception/            # Custom exceptions + global handler
│       │   ├── repository/           # Spring Data JPA repositories
│       │   ├── security/             # JWT util, filter, user details service
│       │   └── service/              # Business logic (interfaces + impl)
│       └── resources/
│           └── application.properties
├── frontend/                         # React application
│   └── src/
│       ├── components/               # Reusable UI components
│       ├── context/                  # AuthContext (global auth state)
│       ├── pages/                    # Page-level components
│       └── services/                 # Axios API service layer
└── database/
    └── seed-data.sql                 # Optional sample data
```

## Prerequisites

Before running this project, install:

1. **Java 17+** — [Download JDK](https://adoptium.net/)
2. **Maven 3.6+** — [Download Maven](https://maven.apache.org/download.cgi)
3. **Node.js 16+ and npm** — [Download Node.js](https://nodejs.org/)
4. **MySQL 8+** — [Download MySQL](https://dev.mysql.com/downloads/mysql/)

Verify installations:
```bash
java -version
mvn -version
node -version
npm -version
mysql --version
```

## Setup Instructions

### 1. Database Setup

Make sure your MySQL server is running. The application will **auto-create** the database (`employee_management_db`) and tables on first run — you don't need to manually create them.

Just confirm your MySQL credentials match what's in `backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=root
```

Update these values to match your local MySQL setup.

### 2. Backend Setup (Spring Boot)

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will start at **http://localhost:8080**

You should see Hibernate logs creating the `departments`, `employees`, and `users` tables automatically.

### 3. Create Your First Admin Account

Since passwords are securely hashed with BCrypt, the easiest way to create your first user is through the API itself (not via SQL). Use Postman, curl, or simply the **Register page** in the React app once it's running.

**Option A — via curl:**
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123", "role": "ADMIN"}'
```

**Option B — via the React Register page** (recommended): just sign up after starting the frontend (step 4 below), selecting role "Admin".

### 4. (Optional) Load Sample Data

After the backend has started at least once (so tables exist), you can load sample departments and employees:

```bash
mysql -u root -p employee_management_db < database/seed-data.sql
```

### 5. Frontend Setup (React)

In a new terminal:

```bash
cd frontend
npm install
npm start
```

The frontend will start at **http://localhost:3000** and open automatically in your browser.

### 6. Login

Go to `http://localhost:3000`, register or log in with the admin account you created, and start managing employees and departments.

## API Endpoints

| Method | Endpoint                  | Access        | Description                  |
|--------|---------------------------|---------------|-------------------------------|
| POST   | `/api/auth/register`      | Public        | Register a new user          |
| POST   | `/api/auth/login`         | Public        | Login and receive JWT token  |
| GET    | `/api/employees`          | Admin/Employee| List employees (paginated, searchable) |
| GET    | `/api/employees/{id}`     | Admin/Employee| Get employee by ID           |
| POST   | `/api/employees`          | Admin only    | Create a new employee        |
| PUT    | `/api/employees/{id}`     | Admin only    | Update an employee           |
| DELETE | `/api/employees/{id}`     | Admin only    | Delete an employee           |
| GET    | `/api/departments`        | Admin/Employee| List all departments         |
| GET    | `/api/departments/{id}`   | Admin/Employee| Get department by ID          |
| POST   | `/api/departments`        | Admin only    | Create a new department      |
| PUT    | `/api/departments/{id}`   | Admin only    | Update a department          |
| DELETE | `/api/departments/{id}`   | Admin only    | Delete a department          |

All protected endpoints require an `Authorization: Bearer <token>` header.

## Troubleshooting

- **"Access denied for user 'root'@'localhost'"** — update the username/password in `application.properties` to match your MySQL setup.
- **CORS errors in browser console** — make sure the frontend is running on `http://localhost:3000` (the backend's CORS config explicitly allows this origin). Change it in `SecurityConfig.java` if you use a different port.
- **"Port 8080 already in use"** — either stop the other process or change `server.port` in `application.properties`.
- **401 Unauthorized after login** — your token may have expired (default: 24 hours). Just log in again.

## Resume Bullet Points

Here are some ready-to-use resume bullet points for this project:

- Developed a full-stack Employee Management System using **Spring Boot, React, and MySQL**, implementing secure **JWT-based authentication** and **role-based access control** (Admin/Employee).
- Designed and built a **RESTful API** with Spring Boot following a layered architecture (Controller–Service–Repository), including centralized exception handling and Bean Validation.
- Implemented **server-side pagination, search, and filtering** for employee records using Spring Data JPA custom queries.
- Built a responsive **React frontend** with React Router, Axios interceptors for token management, and protected routes based on user roles.
- Used **Spring Security** with BCrypt password hashing and stateless JWT sessions to secure REST endpoints.

## License

This project is free to use for personal portfolio and learning purposes.
