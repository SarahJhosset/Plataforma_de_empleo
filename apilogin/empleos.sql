USE apilogin;

CREATE TABLE IF NOT EXISTS empleos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(120) NOT NULL,
  empresa VARCHAR(80) NOT NULL,
  ubicacion VARCHAR(100) NOT NULL,
  categoria VARCHAR(40) NOT NULL,
  modalidad VARCHAR(20) NOT NULL,
  salario_min INT NOT NULL,
  salario_max INT NOT NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO empleos (titulo, empresa, ubicacion, categoria, modalidad, salario_min, salario_max) VALUES
('Product Designer', 'Nubank', 'Latinoamérica', 'Diseño', 'Remoto', 2500, 3800),
('Frontend Developer', 'Mercado Libre', 'Buenos Aires, Argentina', 'Tecnología', 'Presencial', 3000, 4500),
('Especialista en Marketing Digital', 'NotCo', 'Latinoamérica', 'Marketing', 'Híbrido', 1800, 2600),
('Analista de datos', 'Rappi', 'Ciudad de México, México', 'Tecnología', 'Presencial', 2200, 3200),
('Analista financiero', 'Kavak', 'México', 'Finanzas', 'Remoto', 2000, 2900),
('Talent Acquisition Partner', 'Globant', 'Santiago, Chile', 'Recursos humanos', 'Híbrido', 1900, 2700);