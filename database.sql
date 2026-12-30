CREATE DATABASE IF NOT EXISTS php_crud_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE php_crud_db;
CREATE TABLE IF NOT EXISTS employees (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 email VARCHAR(150) NOT NULL,
 phone VARCHAR(20) DEFAULT NULL,
 department VARCHAR(100) DEFAULT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 INDEX idx_employee_name(name),
 INDEX idx_employee_department(department)
);
INSERT INTO employees(name,email,phone,department)
SELECT 'Amit Sharma','amit@example.com','9876543210','Information Technology'
WHERE NOT EXISTS(SELECT 1 FROM employees WHERE email='amit@example.com');
INSERT INTO employees(name,email,phone,department)
SELECT 'Priya Patil','priya@example.com','9876501234','Human Resources'
WHERE NOT EXISTS(SELECT 1 FROM employees WHERE email='priya@example.com');
