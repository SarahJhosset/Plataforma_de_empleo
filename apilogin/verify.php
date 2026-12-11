<?php
require_once __DIR__ . '/conexion.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    http_response_code(405);
    header('Allow: GET, OPTIONS');
    echo json_encode(['message' => 'Método no permitido']);
    exit;
}

if (!isset($_SESSION['user'])) {
    http_response_code(401);
    echo json_encode(['message' => 'Sesión no autenticada']);
    exit;
}

echo json_encode([
    'success' => true,
    'user' => $_SESSION['user'],
], JSON_UNESCAPED_UNICODE);
