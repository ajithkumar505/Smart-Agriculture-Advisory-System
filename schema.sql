-- 1. Users Table (விவசாயிகள் / பயனர்கள்)
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(15) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    location VARCHAR(100),
    language VARCHAR(20) DEFAULT 'Tamil', -- தமிழ் மொழிக்கு முக்கியத்துவம் தர
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Crops Table (பயிர்கள்)
CREATE TABLE crops (
    crop_id INT AUTO_INCREMENT PRIMARY KEY,
    crop_name_en VARCHAR(100) NOT NULL, -- English Name
    crop_name_ta VARCHAR(100) NOT NULL, -- Tamil Name
    soil_type VARCHAR(100),
    season VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Diseases Table (நோய்கள்)
CREATE TABLE diseases (
    disease_id INT AUTO_INCREMENT PRIMARY KEY,
    crop_id INT,
    disease_name_en VARCHAR(150) NOT NULL,
    disease_name_ta VARCHAR(150),
    symptoms TEXT,
    FOREIGN KEY (crop_id) REFERENCES crops(crop_id) ON DELETE CASCADE
);

-- 4. Solutions Table (தீர்வுகள் / உரங்கள்)
CREATE TABLE solutions (
    solution_id INT AUTO_INCREMENT PRIMARY KEY,
    disease_id INT,
    solution_desc_en TEXT NOT NULL,
    solution_desc_ta TEXT,
    recommended_fertilizer VARCHAR(255),
    FOREIGN KEY (disease_id) REFERENCES diseases(disease_id) ON DELETE CASCADE
);

-- 5. Government Schemes Table (அரசு திட்டங்கள்)
CREATE TABLE schemes (
    scheme_id INT AUTO_INCREMENT PRIMARY KEY,
    scheme_name_en VARCHAR(255) NOT NULL,
    scheme_name_ta VARCHAR(255) NOT NULL,
    description TEXT,
    eligibility TEXT,
    application_link VARCHAR(255),
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
