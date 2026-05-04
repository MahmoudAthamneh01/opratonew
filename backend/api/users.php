<?php
/**
 * Users API
 * Handles user management operations
 */

require_once __DIR__ . '/../core/bootstrap.php';

// Get users
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user = requireAuth();
    
    // Only admin and managers can view users
    if ($user['role'] !== 'admin' && $user['role'] !== 'manager') {
        errorResponse('Access denied', 403);
    }
    
    $search = $_GET['search'] ?? '';
    $role = $_GET['role'] ?? '';
    $branch_id = $_GET['branch_id'] ?? '';
    $page = max(1, (int)($_GET['page'] ?? 1));
    $limit = min(50, max(1, (int)($_GET['limit'] ?? 20)));
    
    try {
        $where = ['u.is_active = 1'];
        $params = [];
        
        // Branch filter for managers
        if ($user['role'] === 'manager') {
            $where[] = 'u.branch_id = ?';
            $params[] = $user['branch_id'];
        }
        
        if ($search) {
            $where[] = '(u.first_name LIKE ? OR u.last_name LIKE ? OR u.email LIKE ? OR u.username LIKE ?)';
            $searchTerm = "%$search%";
            $params = array_merge($params, [$searchTerm, $searchTerm, $searchTerm, $searchTerm]);
        }
        
        if ($role) {
            $where[] = 'u.role = ?';
            $params[] = $role;
        }
        
        if ($branch_id && $user['role'] === 'admin') {
            $where[] = 'u.branch_id = ?';
            $params[] = $branch_id;
        }
        
        $whereClause = implode(' AND ', $where);
        
        $query = "
            SELECT u.*, b.name as branch_name
            FROM users u
            LEFT JOIN branches b ON u.branch_id = b.id
            WHERE $whereClause
            ORDER BY u.created_at DESC
        ";
        
        $result = paginate($query, $params, $page, $limit);
        
        // Remove passwords from results
        foreach ($result['data'] as &$userData) {
            unset($userData['password']);
        }
        
        successResponse($result);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch users: ' . $e->getMessage(), 500);
    }
}

// Get single user
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['id'])) {
    $user = requireAuth();
    $userId = (int)$_GET['id'];
    
    try {
        // Users can view their own profile, managers can view users in their branch, admins can view all
        $canView = false;
        if ($user['user_id'] == $userId) {
            $canView = true;
        } elseif ($user['role'] === 'admin') {
            $canView = true;
        } elseif ($user['role'] === 'manager') {
            // Check if target user is in same branch
            $stmt = $pdo->prepare("SELECT branch_id FROM users WHERE id = ?");
            $stmt->execute([$userId]);
            $targetUser = $stmt->fetch();
            if ($targetUser && $targetUser['branch_id'] == $user['branch_id']) {
                $canView = true;
            }
        }
        
        if (!$canView) {
            errorResponse('Access denied', 403);
        }
        
        $stmt = $pdo->prepare("
            SELECT u.*, b.name as branch_name
            FROM users u
            LEFT JOIN branches b ON u.branch_id = b.id
            WHERE u.id = ? AND u.is_active = 1
        ");
        $stmt->execute([$userId]);
        $userData = $stmt->fetch();
        
        if (!$userData) {
            errorResponse('User not found', 404);
        }
        
        unset($userData['password']);
        
        successResponse($userData);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch user: ' . $e->getMessage(), 500);
    }
}

// Create user (admin only)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = requireAuth();
    
    if ($user['role'] !== 'admin') {
        errorResponse('Access denied', 403);
    }
    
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
        
        $stmt = $pdo->prepare("
            INSERT INTO users (
                username, email, password, first_name, last_name, 
                phone, role, branch_id, language, is_active
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
            $body['language'] ?? 'en',
            isset($body['is_active']) ? (bool)$body['is_active'] : true
        ]);
        
        $userId = $pdo->lastInsertId();
        
        // Send welcome notification
        $stmt = $pdo->prepare("
            INSERT INTO notifications (user_id, type, title, title_ar, message, message_ar) 
            VALUES (?, 'system', 'Welcome to Oprato!', 'مرحباً بك في أوبراتو!', 
                    'Your account has been created successfully.', 'تم إنشاء حسابك بنجاح.')
        ");
        $stmt->execute([$userId]);
        
        successResponse(['message' => 'User created successfully', 'id' => $userId]);
        
    } catch (Exception $e) {
        errorResponse('Failed to create user: ' . $e->getMessage(), 500);
    }
}

// Update user
if ($_SERVER['REQUEST_METHOD'] === 'PUT' && isset($_GET['id'])) {
    $user = requireAuth();
    $userId = (int)$_GET['id'];
    $body = getRequestBody();
    
    try {
        // Permission check
        $canEdit = false;
        if ($user['user_id'] == $userId) {
            $canEdit = true;
            // Users can only edit limited fields for themselves
            $allowedFields = ['first_name', 'last_name', 'phone', 'language'];
        } elseif ($user['role'] === 'admin') {
            $canEdit = true;
            $allowedFields = ['first_name', 'last_name', 'phone', 'role', 'branch_id', 'language', 'is_active'];
        } elseif ($user['role'] === 'manager') {
            // Check if target user is in same branch
            $stmt = $pdo->prepare("SELECT branch_id FROM users WHERE id = ?");
            $stmt->execute([$userId]);
            $targetUser = $stmt->fetch();
            if ($targetUser && $targetUser['branch_id'] == $user['branch_id']) {
                $canEdit = true;
                $allowedFields = ['first_name', 'last_name', 'phone', 'language', 'is_active'];
            }
        }
        
        if (!$canEdit) {
            errorResponse('Access denied', 403);
        }
        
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
        
        $values[] = $userId;
        
        $stmt = $pdo->prepare("
            UPDATE users SET " . implode(', ', $updateFields) . " 
            WHERE id = ?
        ");
        $stmt->execute($values);
        
        successResponse(['message' => 'User updated successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to update user: ' . $e->getMessage(), 500);
    }
}

// Delete user (admin only)
if ($_SERVER['REQUEST_METHOD'] === 'DELETE' && isset($_GET['id'])) {
    $user = requireAuth();
    
    if ($user['role'] !== 'admin') {
        errorResponse('Access denied', 403);
    }
    
    $userId = (int)$_GET['id'];
    
    // Prevent self-deletion
    if ($user['user_id'] == $userId) {
        errorResponse('Cannot delete your own account', 400);
    }
    
    try {
        // Soft delete
        $stmt = $pdo->prepare("UPDATE users SET is_active = 0 WHERE id = ?");
        $stmt->execute([$userId]);
        
        // Invalidate all user sessions
        $stmt = $pdo->prepare("DELETE FROM user_sessions WHERE user_id = ?");
        $stmt->execute([$userId]);
        
        successResponse(['message' => 'User deleted successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to delete user: ' . $e->getMessage(), 500);
    }
}

errorResponse('Method not allowed', 405);
?>
