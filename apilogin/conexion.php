<?php
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if ($origin !== '') {
    $allowedOrigins = array_filter(array_map(
        'trim',
        explode(',', getenv('API_ALLOWED_ORIGINS') ?: '')
    ));
    $isLocalOrigin = preg_match('#^https?://(localhost|127\.0\.0\.1)(:\d+)?$#i', $origin) === 1;

    if (!$isLocalOrigin && !in_array($origin, $allowedOrigins, true)) {
        http_response_code(403);
        echo json_encode(['message' => 'Origen no permitido']);
        exit;
    }

    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Credentials: true');
    header('Vary: Origin');
}

header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$sameSite = getenv('SESSION_COOKIE_SAMESITE') ?: 'Lax';
if (!in_array($sameSite, ['Lax', 'Strict', 'None'], true)) {
    http_response_code(500);
    echo json_encode(['message' => 'Configuración de sesión inválida']);
    exit;
}

$isHttps = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
if ($sameSite === 'None' && !$isHttps) {
    http_response_code(500);
    echo json_encode(['message' => 'Las cookies SameSite=None requieren HTTPS']);
    exit;
}

session_set_cookie_params([
    'lifetime' => 0,
    'path' => '/',
    'secure' => $isHttps,
    'httponly' => true,
    'samesite' => $sameSite,
]);
session_start();

$host = getenv('DB_HOST') ?: 'localhost';
$database = getenv('DB_NAME') ?: 'apilogin';
$user = getenv('DB_USER') ?: 'root';
$password = getenv('DB_PASSWORD') ?: '';

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$database;charset=utf8mb4",
        $user,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
} catch (PDOException $error) {
    error_log($error->getMessage());
    http_response_code(500);
    echo json_encode(['message' => 'Error de conexión a la base de datos']);
    exit;
}
