DROP DATABASE IF EXISTS `trouve_ton_artisan`;
CREATE DATABASE `trouve_ton_artisan` CHARACTER SET  utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `trouve_ton_artisan`;

CREATE TABLE IF NOT EXISTS `categorie`(
    `id_categorie` INT NOT NULL AUTO_INCREMENT,
    `nom_categorie` VARCHAR(100) NOT NULL UNIQUE,
    PRIMARY KEY (`id_categorie`)
);


CREATE TABLE IF NOT EXISTS `specialite`(
    `id_specialite` INT NOT NULL AUTO_INCREMENT,
    `nom_specialite` VARCHAR (100) NOT NULL UNIQUE,
    `id_categorie` INT NOT NULL,
    PRIMARY KEY (`id_specialite`),
    FOREIGN KEY (id_categorie) REFERENCES categorie(id_categorie)
);


CREATE TABLE IF NOT EXISTS `artisan`(
     `id_artisan` INT NOT NULL AUTO_INCREMENT,
     `nom_artisan` VARCHAR (100) NOT NULL,
     `note` DECIMAL (2,1) NOT NULL,
     `ville` VARCHAR(100) NOT NULL,
     `a_propos` TEXT NOT NULL,
     `email` VARCHAR(255) NOT NULL UNIQUE,
     `site_web` VARCHAR(255),
     `top` BOOLEAN NOT NULL DEFAULT FALSE,
     `id_specialite` INT NOT NULL,
     PRIMARY KEY (`id_artisan`),
     FOREIGN KEY (id_specialite) REFERENCES specialite(id_specialite)
    
);