<?php
header("Content-Type: application/json; charset=UTF-8");
require_once __DIR__ . "/../config/db.php";

function respond($success, $message = "", $data = null, $status = 200) {
    http_response_code($status);
    echo json_encode(["success" => $success, "message" => $message, "data" => $data]);
    exit;
}
function inputData() {
    $data = json_decode(file_get_contents("php://input"), true);
    return is_array($data) ? $data : [];
}

try {
    $method = $_SERVER["REQUEST_METHOD"];

    if ($method === "GET") {
        $stmt = $pdo->query("SELECT id,name,email,phone,department,created_at FROM employees ORDER BY id DESC");
        respond(true, "Employees loaded.", $stmt->fetchAll());
    }

    if ($method === "POST") {
        $data = inputData();
        $name = trim($data["name"] ?? "");
        $email = trim($data["email"] ?? "");
        $phone = trim($data["phone"] ?? "");
        $department = trim($data["department"] ?? "");
        if ($name === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(false, "Enter a name and valid email.", null, 422);
        $stmt = $pdo->prepare("INSERT INTO employees(name,email,phone,department) VALUES(?,?,?,?)");
        $stmt->execute([$name,$email,$phone,$department]);
        respond(true, "Employee added successfully.", ["id" => $pdo->lastInsertId()], 201);
    }

    if ($method === "PUT") {
        $data = inputData();
        $id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);
        $name = trim($data["name"] ?? "");
        $email = trim($data["email"] ?? "");
        $phone = trim($data["phone"] ?? "");
        $department = trim($data["department"] ?? "");
        if (!$id || $name === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(false, "Enter a valid ID, name and email.", null, 422);
        $stmt = $pdo->prepare("UPDATE employees SET name=?,email=?,phone=?,department=? WHERE id=?");
        $stmt->execute([$name,$email,$phone,$department,$id]);
        $check = $pdo->prepare("SELECT id FROM employees WHERE id=?");
        $check->execute([$id]);
        if (!$check->fetch()) respond(false, "Employee not found.", null, 404);
        respond(true, "Employee updated successfully.");
    }

    if ($method === "DELETE") {
        $data = inputData();
        $id = filter_var($data["id"] ?? null, FILTER_VALIDATE_INT);
        if (!$id) respond(false, "Valid employee ID required.", null, 422);
        $stmt = $pdo->prepare("DELETE FROM employees WHERE id=?");
        $stmt->execute([$id]);
        if (!$stmt->rowCount()) respond(false, "Employee not found.", null, 404);
        respond(true, "Employee deleted successfully.");
    }

    header("Allow: GET, POST, PUT, DELETE");
    respond(false, "Method not allowed.", null, 405);
} catch (PDOException $e) {
    if ($e->getCode() === "23000") respond(false, "This email may already exist.", null, 409);
    respond(false, "Database operation failed. Check your database setup.", null, 500);
}
?>