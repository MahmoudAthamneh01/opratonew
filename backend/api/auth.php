<?php
/**
 * Authentication API
 * Handles login, registration, password reset, etc.
 */

require_once __DIR__ . '/../core/bootstrap.php';

// Login endpoint
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_GET['action'] ?? '') === 'login') {
    $body = getRequestBody();
    
    if (empty($body['email']) || empty($body['password'])) {
        errorResponse('Email and password are required');
    }
    
    try {
        $stmt = $pdo->prepare("
            SELECT u.*, b.name as branch_name 
            FROM users u 
            LEFT JOIN branches b ON u.branch_id = b.id 
            WHERE u.email = ? AND u.is_active = 1
        ");
        $stmt->execute([$body['email']]);
        $user = $stmt->fetch();
        
        if (!$user || !password_verify($body['password'], $user['password'])) {
            errorResponse('Invalid credentials', 401);
        }
        
        // Generate JWT token
        $payload = [
            'user_id' => $user['id'],
            'email' => $user['email'],
            'role' => $user['role'],
            'branch_id' => $user['branch_id']
        ];
        
        $token = generateJWT($payload);
        
        // Store session
        $stmt = $pdo->prepare("
            INSERT INTO user_sessions (user_id, token_hash, device_info, ip_address, expires_at) 
            VALUES (?, ?, ?, ?, ?)
        ");
        $stmt->execute([
            $user['id'],
            hash('sha256', $token),
            $_SERVER['HTTP_USER_AGENT'] ?? '',
            $_SERVER['REMOTE_ADDR'] ?? '',
            date('Y-m-d H:i:s', time() + (int)($_ENV['JWT_EXPIRY'] ?? 3600))
        ]);
        
        // Remove sensitive data
        unset($user['password']);
        
        successResponse([
            'user' => $user,
            'token' => $token,
            'expires_in' => (int)($_ENV['JWT_EXPIRY'] ?? 3600)
        ]);
        
    } catch (Exception $e) {
        errorResponse('Login failed: ' . $e->getMessage(), 500);
    }
}

// Register endpoint
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_GET['action'] ?? '') === 'register') {
    $body = getRequestBody();
    
    $required = ['username', 'email', 'password', 'first_name', 'last_name'];
    foreach ($required as $field) {
        if (empty($body[$field])) {
            errorResponse("$field is required");
        }
    }
    
    try {
        // Check if user exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ? OR username = ?");
        $stmt->execute([$body['email'], $body['username']]);
        if ($stmt->fetch()) {
            errorResponse('User already exists');
        }
        
        // Create user
        $stmt = $pdo->prepare("
            INSERT INTO users (username, email, password, first_name, last_name, phone, role, branch_id, language) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        $stmt->execute([
            $body['username'],
            $body['email'],
            password_hash($body['password'], PASSWORD_BCRYPT),
            $body['first_name'],
            $body['last_name'],
            $body['phone'] ?? null,
            $body['role'] ?? 'staff',
            $body['branch_id'] ?? null,
            $body['language'] ?? 'en'
        ]);
        
        $userId = $pdo->lastInsertId();
        
        // Send welcome notification
        $stmt = $pdo->prepare("
            INSERT INTO notifications (user_id, type, title, title_ar, message, message_ar) 
            VALUES (?, 'system', 'Welcome to Oprato!', 'مرحباً بك في أوبراتو!', 
                    'Your account has been created successfully.', 'تم إنشاء حسابك بنجاح.')
        ");
        $stmt->execute([$userId]);
        
        successResponse(['message' => 'User registered successfully', 'user_id' => $userId]);
        
    } catch (Exception $e) {
        errorResponse('Registration failed: ' . $e->getMessage(), 500);
    }
}

// Logout endpoint
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_GET['action'] ?? '') === 'logout') {
    $user = requireAuth();
    
    try {
        // Remove session
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';
        preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches);
        $token = $matches[1];
        
        $stmt = $pdo->prepare("DELETE FROM user_sessions WHERE token_hash = ?");
        $stmt->execute([hash('sha256', $token)]);
        
        successResponse(['message' => 'Logged out successfully']);
        
    } catch (Exception $e) {
        errorResponse('Logout failed: ' . $e->getMessage(), 500);
    }
}

// Get current user
if ($_SERVER['REQUEST_METHOD'] === 'GET' && ($_GET['action'] ?? '') === 'me') {
    $user = requireAuth();
    
    try {
        $stmt = $pdo->prepare("
            SELECT u.*, b.name as branch_name 
            FROM users u 
            LEFT JOIN branches b ON u.branch_id = b.id 
            WHERE u.id = ?
        ");
        $stmt->execute([$user['user_id']]);
        $userData = $stmt->fetch();
        
        if (!$userData) {
            errorResponse('User not found', 404);
        }
        
        unset($userData['password']);
        successResponse($userData);
        
    } catch (Exception $e) {
        errorResponse('Failed to get user data: ' . $e->getMessage(), 500);
    }
}

// Update profile
if ($_SERVER['REQUEST_METHOD'] === 'PUT' && ($_GET['action'] ?? '') === 'profile') {
    $user = requireAuth();
    $body = getRequestBody();
    
    try {
        $allowedFields = ['first_name', 'last_name', 'phone', 'language'];
        $updateFields = [];
        $values = [];
        
        foreach ($allowedFields as $field) {
            if (isset($body[$field])) {
                $updateFields[] = "$field = ?";
                $values[] = $body[$field];
            }
        }
        
        if (empty($updateFields)) {
            errorResponse('No valid fields to update');
        }
        
        $values[] = $user['user_id'];
        
        $stmt = $pdo->prepare("
            UPDATE users SET " . implode(', ', $updateFields) . " 
            WHERE id = ?
        ");
        $stmt->execute($values);
        
        successResponse(['message' => 'Profile updated successfully']);
        
    } catch (Exception $e) {
        errorResponse('Profile update failed: ' . $e->getMessage(), 500);
    }
}

// Change password
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_GET['action'] ?? '') === 'change-password') {
    $user = requireAuth();
    $body = getRequestBody();
    
    if (empty($body['current_password']) || empty($body['new_password'])) {
        errorResponse('Current password and new password are required');
    }
    
    try {
        $stmt = $pdo->prepare("SELECT password FROM users WHERE id = ?");
        $stmt->execute([$user['user_id']]);
        $currentHash = $stmt->fetchColumn();
        
        if (!password_verify($body['current_password'], $currentHash)) {
            errorResponse('Current password is incorrect', 401);
        }
        
        $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE id = ?");
        $stmt->execute([
            password_hash($body['new_password'], PASSWORD_BCRYPT),
            $user['user_id']
        ]);
        
        // Invalidate all sessions
        $stmt = $pdo->prepare("DELETE FROM user_sessions WHERE user_id = ?");
        $stmt->execute([$user['user_id']]);
        
        successResponse(['message' => 'Password changed successfully']);
        
    } catch (Exception $e) {
        errorResponse('Password change failed: ' . $e->getMessage(), 500);
    }
}

errorResponse('Invalid endpoint or method', 404);
?>
