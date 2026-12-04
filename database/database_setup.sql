CREATE DATABASE IF NOT EXISTS recipe_book;

CREATE USER IF NOT EXISTS "cook"@"localhost" IDENTIFIED BY "CHANGE_ME";
GRANT SELECT, INSERT, UPDATE, DELETE ON recipe_book.* TO "cook"@"localhost";
FLUSH privileges;

USE recipe_book;

DROP TABLES recipe, goes_with, ingredient, unit, used_in, meal, dish_in;

CREATE TABLE IF NOT EXISTS recipe (
	recipe_id INT AUTO_INCREMENT PRIMARY KEY,
    recipe_name VARCHAR(50) NOT NULL,
    recipe_type VARCHAR(10),
    instructions LONGTEXT
);

CREATE TABLE IF NOT EXISTS goes_with (
	dish_1_id INT,
    dish_2_id INT,
    FOREIGN KEY (dish_1_id) REFERENCES recipe(recipe_id),
    FOREIGN KEY (dish_2_id) REFERENCES recipe(recipe_id),
    PRIMARY KEY (dish_1_id, dish_2_id)
);

CREATE TABLE IF NOT EXISTS ingredient (
	ingredient_name VARCHAR(100) PRIMARY KEY,
    ingredient_type VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS unit (
	unit_name VARCHAR(10) PRIMARY KEY,
    unit_type VARCHAR(6) -- "Mass" or "Weight"
);

CREATE TABLE IF NOT EXISTS used_in (
	recipe_id INT,
    ingredient_name VARCHAR(100),
    quantity DECIMAL(5, 2),
    unit VARCHAR(10),
    FOREIGN KEY (recipe_id) REFERENCES recipe(recipe_id),
    FOREIGN KEY (ingredient_name) REFERENCES ingredient(ingredient_name),
    FOREIGN KEY (unit) REFERENCES unit(unit_name),
    PRIMARY KEY (recipe_id, ingredient_name)
);

CREATE TABLE IF NOT EXISTS meal (
	meal_id INT AUTO_INCREMENT PRIMARY KEY,
    meal_name VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS dish_in (
	meal_id INT,
    recipe_id INT,
    FOREIGN KEY (meal_id) REFERENCES meal(meal_id),
    FOREIGN KEY (recipe_id) REFERENCES recipe(recipe_id),
    PRIMARY KEY (meal_id, recipe_id)
);