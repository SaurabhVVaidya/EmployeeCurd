PEOPLEHUB - CORPORATE PHP CRUD APPLICATION

FRONTEND FILES
- index.html: employee directory
- create.html: add employee form
- edit.html: edit employee form
- assets/style.css: responsive corporate styling
- assets/app.js: list, search and delete
- assets/form.js: create and update form behavior

PHP BACKEND
- api/employees.php: PHP API for GET, POST, PUT and DELETE
- config/db.php: PDO MySQL connection

DATABASE
- database.sql: creates php_crud_db and employees table, then inserts sample records.

RUN WITH XAMPP
1. Extract the ZIP.
2. Copy corporate_php_crud into C:\xampp\htdocs\
3. Start Apache and MySQL in XAMPP.
4. Visit http://localhost/phpmyadmin
5. Choose Import, select database.sql, and click Import/Go.
6. Check config/db.php. Default XAMPP credentials are username root and blank password.
   Change $password if your MySQL root account has a password.
7. Open http://localhost/corporate_php_crud/

IMPORTANT
Open the localhost URL, not the HTML file directly and not VS Code Live Server.
Apache must execute the PHP API.

HOW IT WORKS
HTML displays the pages. JavaScript sends requests to the PHP API using fetch().
PHP validates input and performs database operations using PDO. MySQL stores records.

This is a learning/demo project. Add authentication, authorization, CSRF protection,
audit logging and further security controls before production use.
