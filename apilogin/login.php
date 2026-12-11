<?php
require_once __DIR__ . '/conexion.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    header('Allow: POST, OPTIONS');
    echo json_encode(['message' => 'Método no permitido']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['message' => 'JSON inválido']);
    exit;
}

$usuario = $data['usuario'] ?? null;
$password = $data['password'] ?? null;
if (!is_string($usuario) || !is_string($password)) {
    http_response_code(400);
    echo json_encode(['message' => 'Usuario y contraseña son obligatorios']);
    exit;
}

$usuario = trim($usuario);
if (mb_strlen($usuario, 'UTF-8') < 3 || mb_strlen($usuario, 'UTF-8') > 50) {
    http_response_code(422);
    echo json_encode(['message' => 'El usuario debe tener entre 3 y 50 caracteres']);
    exit;
}
if (mb_strlen($password, 'UTF-8') < 8 || strlen($password) > 72) {
    http_response_code(422);
    echo json_encode(['message' => 'La contraseña debe tener entre 8 y 72 caracteres']);
    exit;
}

try {
    $statement = $pdo->prepare(
        'SELECT id, usuario, password, rol FROM usuarios WHERE usuario = :usuario LIMIT 1'
    );
    $statement->execute(['usuario' => $usuario]);
    $user = $statement->fetch();
} catch (PDOException $error) {
    error_log($error->getMessage());
    http_response_code(500);
    echo json_encode(['message' => 'No se pudo completar el inicio de sesión']);
    exit;
}

if (!$user) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Usuario o contraseña incorrectos']);
    exit;
}

$storedPassword = (string) $user['password'];
$passwordMatches = password_verify($password, $storedPassword);
$isLegacyPassword = !$passwordMatches && (
    hash_equals($storedPassword, $password) ||
    hash_equals($storedPassword, sha1($password))
);

if (!$passwordMatches && !$isLegacyPassword) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Usuario o contraseña incorrectos']);
    exit;
}

if ($isLegacyPassword) {
    try {
        $update = $pdo->prepare('UPDATE usuarios SET password = :password WHERE id = :id');
        $update->execute([
            'password' => password_hash($password, PASSWORD_DEFAULT),
            'id' => $user['id'],
        ]);
    } catch (PDOException $error) {
        error_log($error->getMessage());
        http_response_code(500);
        echo json_encode(['message' => 'No se pudo completar el inicio de sesión']);
        exit;
    }
}

session_regenerate_id(true);
$_SESSION['user'] = [
    'id' => (int) $user['id'],
    'usuario' => $user['usuario'],
    'rol' => $user['rol'],
];

echo json_encode([
    'success' => true,
    'user' => $_SESSION['user'],
], JSON_UNESCAPED_UNICODE);
