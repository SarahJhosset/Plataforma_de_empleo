CREATE DATABASE IF NOT EXISTS apilogin
  CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE apilogin;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol ENUM('Administrador', 'Colaborador', 'Invitado') NOT NULL DEFAULT 'Invitado',
  fecha_nacimiento DATE NULL
);

-- Las contraseñas de estos usuarios de ejemplo se actualizan a password_hash al iniciar sesión.
INSERT INTO usuarios (usuario, password, rol) VALUES
('admin',    'admin123',    'Administrador'),
('invitado', 'invitado123', 'Invitado')
ON DUPLICATE KEY UPDATE usuario = VALUES(usuario);