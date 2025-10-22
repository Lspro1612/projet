USE artisan_directory;

INSERT INTO categories (slug, name, description) VALUES
  ('batiment', 'Bâtiment', 'Construction, rénovation, gros œuvre et second œuvre pour vos projets immobiliers.'),
  ('services', 'Services', 'Services à la personne, entretien, réparation et accompagnement du quotidien.'),
  ('fabrication', 'Fabrication', 'Métiers d''art et fabrication locale : artisans créateurs et ateliers d''exception.'),
  ('alimentation', 'Alimentation', 'Producteurs, traiteurs et artisans des métiers de bouche pour des produits régionaux.')
ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description);

INSERT INTO artisans (category_id, name, speciality, city, department, email, phone, website, description)
VALUES
  (1, 'Atelier Bois & Lumière', 'Menuiserie écologique', 'Lyon', 'Rhône', 'contact@boisetlumiere.fr', '+33472000000', 'https://boisetlumiere.fr', 'Menuisiers passionnés par les essences locales et les projets basse consommation.'),
  (2, 'Solstice Énergie', 'Installation photovoltaïque', 'Grenoble', 'Isère', 'bonjour@solstice-energie.fr', '+33476000000', 'https://solstice-energie.fr', 'Spécialistes de la transition énergétique pour les particuliers et petites entreprises.'),
  (4, 'Les Papilles de Jeanne', 'Traiteur locavore', 'Clermont-Ferrand', 'Puy-de-Dôme', 'contact@lespapillesdejeanne.fr', '+33473000000', 'https://lespapillesdejeanne.fr', 'Traiteur artisanal travaillant exclusivement avec des producteurs auvergnats.'),
  (3, 'Forge & Design', 'Ferronnerie d''art', 'Saint-Étienne', 'Loire', 'bonjour@forge-design.fr', '+33477000000', 'https://forge-design.fr', 'Ferronnerie contemporaine pour l''habitat et l''espace public.')
ON DUPLICATE KEY UPDATE speciality = VALUES(speciality), city = VALUES(city), department = VALUES(department), phone = VALUES(phone), website = VALUES(website), description = VALUES(description);

INSERT INTO services (name) VALUES
  ('Création sur-mesure'),
  ('Isolation biosourcée'),
  ('Restauration de patrimoine'),
  ('Audit énergétique'),
  ('Pose de panneaux solaires'),
  ('Maintenance'),
  ('Cocktails & réceptions'),
  ('Repas d''entreprise'),
  ('Menus saisonniers'),
  ('Escaliers métalliques'),
  ('Mobilier sur-mesure'),
  ('Restaurations patrimoniales')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Liaison artisans/services
INSERT IGNORE INTO artisan_services (artisan_id, service_id)
VALUES
  (1, 1), (1, 2), (1, 3),
  (2, 4), (2, 5), (2, 6),
  (3, 7), (3, 8), (3, 9),
  (4, 10), (4, 11), (4, 12);

INSERT INTO commitments (label) VALUES
  ('Certification RGE Eco-Artisan'),
  ('Utilisation de bois issu de forêts gérées durablement'),
  ('Déchets valorisés à 95%'),
  ('Charte régionale transition énergétique'),
  ('Suivi personnalisé post-installation'),
  ('Service client disponible 7j/7'),
  ('Produits 100% régionaux'),
  ('Circuit court garanti'),
  ('Emballages compostables'),
  ('Entreprise du Patrimoine Vivant'),
  ('Production locale dans nos ateliers'),
  ('Acier recyclé à 70%')
ON DUPLICATE KEY UPDATE label = VALUES(label);

INSERT IGNORE INTO artisan_commitments (artisan_id, commitment_id)
VALUES
  (1, 1), (1, 2), (1, 3),
  (2, 4), (2, 5), (2, 6),
  (3, 7), (3, 8), (3, 9),
  (4, 10), (4, 11), (4, 12);

INSERT IGNORE INTO gallery_images (artisan_id, image_url, alt_text)
VALUES
  (1, 'https://images.unsplash.com/photo-1503387762-592deb58ef4e', 'Escalier en bois sur mesure'),
  (1, 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef', 'Atelier de menuiserie'),
  (2, 'https://images.unsplash.com/photo-1509395176047-4a66953fd231', 'Installation de panneaux solaires'),
  (2, 'https://images.unsplash.com/photo-1505735457-97e9d48420f6', 'Technicien solaire'),
  (3, 'https://images.unsplash.com/photo-1525755662778-989d0524087e', 'Buffet traiteur'),
  (3, 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe', 'Cuisine professionnelle'),
  (4, 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f', 'Artisan forgeron'),
  (4, 'https://images.unsplash.com/photo-1503387762-592deb58ef4e', 'Structure métallique design');
