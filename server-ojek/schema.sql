-- ========================================
-- OjekSiber Database Schema
-- Digital Forensics Security Simulation
-- ========================================

-- Create Database
CREATE DATABASE IF NOT EXISTS db_ojeksiber;
USE db_ojeksiber;

-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'user'
);

-- Insert Dummy Data
-- Password for admin is 'supersecret'
-- Password for user1 is 'password123'
INSERT INTO users (username, password, role) VALUES 
('admin', 'supersecret', 'admin'),
('user1', 'password123', 'user'),
('charlie', 'qwerty', 'user');

-- Verify Data
SELECT * FROM users;
