<?php
/**
 * Database Schema Setup for Oprato
 * Run this file once to create all necessary tables
 */

require_once __DIR__ . '/../config/database.php';

class DatabaseSetup {
    private $db;
    
    public function __construct() {
        $this->db = new Database();
    }
    
    public function createTables() {
        $pdo = $this->db->connect();
        
        try {
            // Users table
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    username VARCHAR(50) UNIQUE NOT NULL,
                    email VARCHAR(100) UNIQUE NOT NULL,
                    password VARCHAR(255) NOT NULL,
                    first_name VARCHAR(50),
                    last_name VARCHAR(50),
                    phone VARCHAR(20),
                    role ENUM('admin', 'manager', 'staff', 'viewer') DEFAULT 'staff',
                    branch_id INT,
                    avatar VARCHAR(255),
                    language VARCHAR(2) DEFAULT 'en',
                    is_active BOOLEAN DEFAULT TRUE,
                    email_verified BOOLEAN DEFAULT FALSE,
                    two_factor_enabled BOOLEAN DEFAULT FALSE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            // Branches table
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS branches (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(100) NOT NULL,
                    name_ar VARCHAR(100),
                    address TEXT,
                    address_ar TEXT,
                    phone VARCHAR(20),
                    email VARCHAR(100),
                    manager_id INT,
                    is_active BOOLEAN DEFAULT TRUE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (manager_id) REFERENCES users(id) ON DELETE SET NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            // Update users table to add foreign key for branch_id
            $pdo->exec("
                ALTER TABLE users ADD CONSTRAINT fk_users_branch 
                FOREIGN KEY (branch_id) REFERENCES branches(id) ON DELETE SET NULL
            ");
            
            // Categories table
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS categories (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(100) NOT NULL,
                    name_ar VARCHAR(100),
                    type ENUM('manual', 'recipe') NOT NULL,
                    description TEXT,
                    description_ar TEXT,
                    color VARCHAR(7) DEFAULT '#6B7280',
                    icon VARCHAR(50),
                    is_active BOOLEAN DEFAULT TRUE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            // Manuals table
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS manuals (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    title VARCHAR(200) NOT NULL,
                    title_ar VARCHAR(200),
                    description TEXT,
                    description_ar TEXT,
                    content LONGTEXT,
                    content_ar LONGTEXT,
                    category_id INT,
                    branch_id INT,
                    author_id INT,
                    status ENUM('draft', 'review', 'published', 'archived') DEFAULT 'draft',
                    version VARCHAR(10) DEFAULT '1.0',
                    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
                    tags JSON,
                    cover_image VARCHAR(255),
                    attachments JSON,
                    is_template BOOLEAN DEFAULT FALSE,
                    view_count INT DEFAULT 0,
                    last_updated_by INT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
                    FOREIGN KEY (branch_id) REFERENCES branches(id) ON DELETE SET NULL,
                    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL,
                    FOREIGN KEY (last_updated_by) REFERENCES users(id) ON DELETE SET NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            // Recipes table
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS recipes (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(200) NOT NULL,
                    name_ar VARCHAR(200),
                    description TEXT,
                    description_ar TEXT,
                    category_id INT,
                    prep_time INT DEFAULT 0,
                    cook_time INT DEFAULT 0,
                    servings INT DEFAULT 1,
                    difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'medium',
                    cost_level ENUM('low', 'medium', 'high') DEFAULT 'medium',
                    calories INT,
                    protein DECIMAL(5,2),
                    carbs DECIMAL(5,2),
                    fat DECIMAL(5,2),
                    instructions LONGTEXT,
                    instructions_ar LONGTEXT,
                    tips TEXT,
                    tips_ar TEXT,
                    image VARCHAR(255),
                    author_id INT,
                    branch_id INT,
                    is_active BOOLEAN DEFAULT TRUE,
                    rating DECIMAL(2,1) DEFAULT 0,
                    rating_count INT DEFAULT 0,
                    view_count INT DEFAULT 0,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
                    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL,
                    FOREIGN KEY (branch_id) REFERENCES branches(id) ON DELETE SET NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            // Recipe ingredients table
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS recipe_ingredients (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    recipe_id INT NOT NULL,
                    name VARCHAR(100) NOT NULL,
                    name_ar VARCHAR(100),
                    quantity VARCHAR(50),
                    unit VARCHAR(20),
                    unit_ar VARCHAR(20),
                    notes TEXT,
                    notes_ar TEXT,
                    order_index INT DEFAULT 0,
                    FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            // Notifications table
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS notifications (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id INT NOT NULL,
                    type ENUM('system', 'manual', 'recipe', 'user', 'branch') NOT NULL,
                    title VARCHAR(200) NOT NULL,
                    title_ar VARCHAR(200),
                    message TEXT,
                    message_ar TEXT,
                    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
                    is_read BOOLEAN DEFAULT FALSE,
                    action_url VARCHAR(255),
                    metadata JSON,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            // User sessions table (for JWT token management)
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS user_sessions (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id INT NOT NULL,
                    token_hash VARCHAR(255) NOT NULL,
                    device_info TEXT,
                    ip_address VARCHAR(45),
                    expires_at TIMESTAMP NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            // AI chat logs table
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS ai_chat_logs (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    user_id INT NOT NULL,
                    conversation_id VARCHAR(100),
                    message TEXT NOT NULL,
                    response LONGTEXT,
                    type ENUM('manual_generation', 'recipe_suggestion', 'general_help') NOT NULL,
                    metadata JSON,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            // Analytics table
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS analytics (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    entity_type ENUM('manual', 'recipe', 'user', 'branch') NOT NULL,
                    entity_id INT NOT NULL,
                    action ENUM('view', 'edit', 'create', 'delete', 'download', 'share') NOT NULL,
                    user_id INT,
                    branch_id INT,
                    metadata JSON,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
                    FOREIGN KEY (branch_id) REFERENCES branches(id) ON DELETE SET NULL
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            ");
            
            echo "✅ All tables created successfully!\n";
            
            // Insert default data
            $this->insertDefaultData($pdo);
            
        } catch (PDOException $e) {
            echo "❌ Error creating tables: " . $e->getMessage() . "\n";
        }
    }
    
    private function insertDefaultData($pdo) {
        try {
            // Insert default admin user
            $pdo->exec("
                INSERT IGNORE INTO users (username, email, password, first_name, last_name, role, language) 
                VALUES ('admin', 'admin@oprato.com', '" . password_hash('admin123', PASSWORD_BCRYPT) . "', 'Admin', 'User', 'admin', 'en')
            ");
            
            // Insert default categories
            $categories = [
                ['Kitchen Operations', 'عمليات المطبخ', 'manual'],
                ['Food Safety', 'سلامة الغذاء', 'manual'],
                ['Customer Service', 'خدمة العملاء', 'manual'],
                ['Opening Procedures', 'إجراءات الافتتاح', 'manual'],
                ['Closing Procedures', 'إجراءات الإغلاق', 'manual'],
                ['Main Dishes', 'الأطباق الرئيسية', 'recipe'],
                ['Appetizers', 'المقبلات', 'recipe'],
                ['Desserts', 'الحلويات', 'recipe'],
                ['Beverages', 'المشروبات', 'recipe'],
                ['Sauces', 'الصلصات', 'recipe']
            ];
            
            foreach ($categories as $category) {
                $pdo->prepare("
                    INSERT IGNORE INTO categories (name, name_ar, type) 
                    VALUES (?, ?, ?)
                ")->execute($category);
            }
            
            echo "✅ Default data inserted successfully!\n";
            
        } catch (PDOException $e) {
            echo "❌ Error inserting default data: " . $e->getMessage() . "\n";
        }
    }
}

// Run the setup if called directly
if (basename(__FILE__) == basename($_SERVER["SCRIPT_FILENAME"])) {
    $setup = new DatabaseSetup();
    $setup->createTables();
}
?>
