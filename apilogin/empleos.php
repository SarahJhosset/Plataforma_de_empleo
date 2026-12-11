<?php
require_once __DIR__ . '/conexion.php';

function responder(int $codigo, array $datos): void
{
    http_response_code($codigo);
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

function soloAdministrador(): void
{
    if (($_SESSION['user']['rol'] ?? null) !== 'Administrador') {
        responder(403, ['message' => 'No tienes permisos para esta acción']);
    }
}

function leerEmpleo(): array
{
    $data = json_decode(file_get_contents('php://input'), true);
    if (!is_array($data)) {
        responder(400, ['message' => 'JSON inválido']);
    }

    $titulo = $data['titulo'] ?? null;
    $empresa = $data['empresa'] ?? null;
    $ubicacion = $data['ubicacion'] ?? null;
    $categoria = $data['categoria'] ?? null;
    $modalidad = $data['modalidad'] ?? null;
    $min = filter_var($data['salario_min'] ?? null, FILTER_VALIDATE_INT);
    $max = filter_var($data['salario_max'] ?? null, FILTER_VALIDATE_INT);

    if (!is_string($titulo) || !is_string($empresa) || !is_string($ubicacion)) {
        responder(422, ['message' => 'Título, empresa y ubicación son obligatorios']);
    }

    $titulo = trim($titulo);
    $empresa = trim($empresa);
    $ubicacion = trim($ubicacion);

    if (mb_strlen($titulo) < 5 || mb_strlen($titulo) > 120) {
        responder(422, ['message' => 'Título inválido']);
    }
    if (mb_strlen($empresa) < 2 || mb_strlen($empresa) > 80) {
        responder(422, ['message' => 'Empresa inválida']);
    }
    if (mb_strlen($ubicacion) < 3 || mb_strlen($ubicacion) > 100) {
        responder(422, ['message' => 'Ubicación inválida']);
    }
    if (!in_array($categoria, ['Tecnología', 'Marketing', 'Diseño', 'Finanzas', 'Recursos humanos', 'Ventas'], true)) {
        responder(422, ['message' => 'Categoría inválida']);
    }
    if (!in_array($modalidad, ['Remoto', 'Híbrido', 'Presencial'], true)) {
        responder(422, ['message' => 'Modalidad inválida']);
    }
    if (
        $min === false || $max === false ||
        $min < 1 || $max < $min ||
        $max > 2147483647
    ) {
        responder(422, ['message' => 'Salarios inválidos']);
    }

    return [$titulo, $empresa, $ubicacion, $categoria, $modalidad, $min, $max];
}

if (!isset($_SESSION['user'])) {
    responder(401, ['message' => 'Sesión no autenticada']);
}

$method = $_SERVER['REQUEST_METHOD'] ?? '';
$id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);

try {
    switch ($method) {
        case 'GET':
            $jobs = $pdo->query(
                'SELECT id, titulo, empresa, ubicacion, categoria, modalidad, salario_min, salario_max
                 FROM empleos ORDER BY id DESC'
            )->fetchAll();

            foreach ($jobs as &$job) {
                $job['id'] = (int) $job['id'];
                $job['salario_min'] = (int) $job['salario_min'];
                $job['salario_max'] = (int) $job['salario_max'];
            }
            unset($job);

            responder(200, $jobs);

        case 'POST':
            soloAdministrador();
            $statement = $pdo->prepare(
                'INSERT INTO empleos
                    (titulo, empresa, ubicacion, categoria, modalidad, salario_min, salario_max)
                 VALUES (?, ?, ?, ?, ?, ?, ?)'
            );
            $statement->execute(leerEmpleo());

            responder(201, ['success' => true, 'id' => (int) $pdo->lastInsertId()]);

        case 'PUT':
            soloAdministrador();
            if ($id === false || $id < 1) {
                responder(400, ['message' => 'Falta un id válido']);
            }

            $statement = $pdo->prepare(
                'UPDATE empleos SET titulo = ?, empresa = ?, ubicacion = ?, categoria = ?,
                    modalidad = ?, salario_min = ?, salario_max = ? WHERE id = ?'
            );
            $values = leerEmpleo();
            $values[] = $id;
            $statement->execute($values);

            if ($statement->rowCount() === 0) {
                $exists = $pdo->prepare('SELECT 1 FROM empleos WHERE id = ?');
                $exists->execute([$id]);
                if (!$exists->fetchColumn()) {
                    responder(404, ['message' => 'Empleo no encontrado']);
                }
            }

            responder(200, ['success' => true]);

        case 'DELETE':
            soloAdministrador();
            if ($id === false || $id < 1) {
                responder(400, ['message' => 'Falta un id válido']);
            }

            $statement = $pdo->prepare('DELETE FROM empleos WHERE id = ?');
            $statement->execute([$id]);
            if ($statement->rowCount() === 0) {
                responder(404, ['message' => 'Empleo no encontrado']);
            }

            responder(200, ['success' => true]);

        default:
            responder(405, ['message' => 'Método no permitido']);
    }
} catch (PDOException $error) {
    error_log($error->getMessage());
    responder(500, ['message' => 'No se pudo completar la operación']);
}
