-- =========================================
-- AI PROMPT MARKETPLACE DATABASE PROJECT
-- Complete SQL File (Schema + Data + Queries + Views)
-- =========================================

-- 1. CREATE DATABASE
DROP DATABASE IF EXISTS ai_prompt_marketplace;
CREATE DATABASE ai_prompt_marketplace;
USE ai_prompt_marketplace;

-- =========================================
-- 2. TABLES
-- =========================================

-- USERS TABLE
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('buyer', 'creator') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CATEGORIES TABLE
CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- PROMPTS TABLE
CREATE TABLE prompts (
    prompt_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10,2) DEFAULT 0,
    user_id INT,
    category_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

-- PURCHASES TABLE (Many-to-Many)
CREATE TABLE purchases (
    purchase_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    prompt_id INT,
    purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (prompt_id) REFERENCES prompts(prompt_id) ON DELETE CASCADE
);

-- REVIEWS TABLE
CREATE TABLE reviews (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    prompt_id INT,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (prompt_id) REFERENCES prompts(prompt_id)
);

-- =========================================
-- 3. SAMPLE DATA
-- =========================================

INSERT INTO users (name, email, password, role) VALUES
('Ali', 'ali@email.com', '123', 'creator'),
('Ahmed', 'ahmed@email.com', '123', 'buyer'),
('Sara', 'sara@email.com', '123', 'buyer');

INSERT INTO categories (name) VALUES
('Writing'),
('Coding'),
('Marketing'),
('Design');

INSERT INTO prompts (title, description, price, user_id, category_id) VALUES
('Business Email Generator', 'Write professional emails', 10, 1, 1),
('Python Code Helper', 'Generate Python scripts', 15, 1, 2),
('Marketing Ad Creator', 'Create high converting ads', 12, 1, 3);

INSERT INTO purchases (user_id, prompt_id) VALUES
(2, 1),
(2, 2),
(3, 1);

INSERT INTO reviews (user_id, prompt_id, rating, comment) VALUES
(2, 1, 5, 'Excellent prompt!'),
(2, 2, 4, 'Very useful'),
(3, 1, 5, 'Loved it!');

-- =========================================
-- 4. QUERIES (FOR VIVA)
-- =========================================

-- JOIN: Get prompts with creator
SELECT p.title, u.name AS creator, p.price
FROM prompts p
JOIN users u ON p.user_id = u.user_id;

-- JOIN: Purchases with users and prompts
SELECT u.name, p.title, pr.purchase_date
FROM purchases pr
JOIN users u ON pr.user_id = u.user_id
JOIN prompts p ON pr.prompt_id = p.prompt_id;

-- AGGREGATION: Average rating
SELECT prompt_id, AVG(rating) AS avg_rating
FROM reviews
GROUP BY prompt_id;

-- AGGREGATION: Total revenue per prompt
SELECT p.title, SUM(p.price) AS revenue
FROM purchases pr
JOIN prompts p ON pr.prompt_id = p.prompt_id
GROUP BY p.title;

-- SUBQUERY: Top rated prompts
SELECT title
FROM prompts
WHERE prompt_id IN (
    SELECT prompt_id
    FROM reviews
    GROUP BY prompt_id
    HAVING AVG(rating) >= 4.5
);

-- SUBQUERY: Users who purchased prompts
SELECT name
FROM users
WHERE user_id IN (
    SELECT DISTINCT user_id FROM purchases
);

-- COMPLEX QUERY: Most popular prompts
SELECT p.title, COUNT(pr.purchase_id) AS total_sales
FROM prompts p
LEFT JOIN purchases pr ON p.prompt_id = pr.prompt_id
GROUP BY p.prompt_id
ORDER BY total_sales DESC;

-- =========================================
-- 5. VIEWS
-- =========================================

-- VIEW: Prompt details with ratings
CREATE VIEW prompt_details AS
SELECT 
    p.prompt_id,
    p.title,
    p.price,
    u.name AS creator,
    AVG(r.rating) AS avg_rating
FROM prompts p
JOIN users u ON p.user_id = u.user_id
LEFT JOIN reviews r ON p.prompt_id = r.prompt_id
GROUP BY p.prompt_id;

-- VIEW: User purchases
CREATE VIEW user_purchases AS
SELECT 
    u.name,
    p.title,
    pr.purchase_date
FROM purchases pr
JOIN users u ON pr.user_id = u.user_id
JOIN prompts p ON pr.prompt_id = p.prompt_id;


SELECT * FROM users;
SELECT * FROM categories;
SELECT * FROM prompts;
SELECT * FROM purchases;
SELECT * FROM reviews;

-- =========================================
-- END OF FILE
-- =========================================