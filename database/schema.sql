-- Création de la base de données
CREATE DATABASE IF NOT EXISTS artisan_directory CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE artisan_directory;

-- Table des catégories
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(80) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  description TEXT
) ENGINE=InnoDB;

-- Table des artisans
CREATE TABLE IF NOT EXISTS artisans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  name VARCHAR(150) NOT NULL,
  speciality VARCHAR(150) NOT NULL,
  city VARCHAR(120) NOT NULL,
  department VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  website VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_artisans_category FOREIGN KEY (category_id) REFERENCES categories(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT uq_artisan_email UNIQUE (email)
) ENGINE=InnoDB;

-- Table des services proposés
CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- Table de liaison artisans/services
CREATE TABLE IF NOT EXISTS artisan_services (
  artisan_id INT NOT NULL,
  service_id INT NOT NULL,
  PRIMARY KEY (artisan_id, service_id),
  CONSTRAINT fk_artisan_services_artisan FOREIGN KEY (artisan_id) REFERENCES artisans(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_artisan_services_service FOREIGN KEY (service_id) REFERENCES services(id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Table des engagements qualité
CREATE TABLE IF NOT EXISTS commitments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  label VARCHAR(200) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS artisan_commitments (
  artisan_id INT NOT NULL,
  commitment_id INT NOT NULL,
  PRIMARY KEY (artisan_id, commitment_id),
  CONSTRAINT fk_artisan_commitments_artisan FOREIGN KEY (artisan_id) REFERENCES artisans(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_artisan_commitments_commitment FOREIGN KEY (commitment_id) REFERENCES commitments(id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Table des visuels
CREATE TABLE IF NOT EXISTS gallery_images (
  id INT AUTO_INCREMENT PRIMARY KEY,
  artisan_id INT NOT NULL,
  image_url VARCHAR(255) NOT NULL,
  alt_text VARCHAR(180) NOT NULL,
  CONSTRAINT fk_gallery_artisan FOREIGN KEY (artisan_id) REFERENCES artisans(id)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;
