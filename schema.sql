
CREATE DATABASE foodapp;
USE foodapp;

CREATE TABLE foods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    price INT
);

INSERT INTO foods (name, price) VALUES
('Burger', 120),
('Pizza', 250),
('Pasta', 180);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100),
    food_name VARCHAR(100)
);
