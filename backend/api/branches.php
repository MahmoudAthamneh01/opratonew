<?php
/**
 * Branches API
 * Handles CRUD operations for branches
 */

require_once __DIR__ . '/../core/bootstrap.php';

// Get branches
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user = requireAuth();
    
    try {
        $where = ['is_active = 1'];
        $params = [];
        
        // Non-admin users can only see their own branch
        if ($user['role'] !== 'admin') {
            $where[] = 'id = ?';
            $params[] = $user['branch_id'];
        }
        
        $whereClause = implode(' AND ', $where);
        
        $stmt = $pdo->prepare("
            SELECT b.*, u.first_name as manager_first_name, u.last_name as manager_last_name,
                   (SELECT COUNT(*) FROM users WHERE branch_id = b.id AND is_active = 1) as user_count
            FROM branches b
            LEFT JOIN users u ON b.manager_id = u.id
            WHERE $whereClause
            ORDER BY b.name ASC
        ");
        $stmt->execute($params);
        $branches = $stmt->fetchAll();
        
        successResponse($branches);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch branches: ' . $e->getMessage(), 500);
    }
}

// Get single branch
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['id'])) {
    $user = requireAuth();
    $branchId = (int)$_GET['id'];
    
    try {
        // Check permission
        if ($user['role'] !== 'admin' && $user['branch_id'] != $branchId) {
            errorResponse('Access denied', 403);
        }
        
        $stmt = $pdo->prepare("
            SELECT b.*, u.first_name as manager_first_name, u.last_name as manager_last_name, u.email as manager_email
            FROM branches b
            LEFT JOIN users u ON b.manager_id = u.id
            WHERE b.id = ? AND b.is_active = 1
        ");
        $stmt->execute([$branchId]);
        $branch = $stmt->fetch();
        
        if (!$branch) {
            errorResponse('Branch not found', 404);
        }
        
        // Get branch statistics
        $stmt = $pdo->prepare("
            SELECT 
                (SELECT COUNT(*) FROM users WHERE branch_id = ? AND is_active = 1) as user_count,
                (SELECT COUNT(*) FROM manuals WHERE branch_id = ?) as manual_count,
                (SELECT COUNT(*) FROM recipes WHERE branch_id = ? AND is_active = 1) as recipe_count
        ");
        $stmt->execute([$branchId, $branchId, $branchId]);
        $stats = $stmt->fetch();
        
        $branch['statistics'] = $stats;
        
        successResponse($branch);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch branch: ' . $e->getMessage(), 500);
    }
}

// Create branch (admin only)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = requireAuth();
    
    if ($user['role'] !== 'admin') {
        errorResponse('Access denied', 403);
    }
    
    $body = getRequestBody();
    
    if (empty($body['name'])) {
        errorResponse('Branch name is required');
    }
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO branches (name, name_ar, address, address_ar, phone, email, manager_id) 
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $body['name'],
            $body['name_ar'] ?? null,
            $body['address'] ?? null,
            $body['address_ar'] ?? null,
            $body['phone'] ?? null,
            $body['email'] ?? null,
            $body['manager_id'] ?? null
        ]);
        
        $branchId = $pdo->lastInsertId();
        
        successResponse(['message' => 'Branch created successfully', 'id' => $branchId]);
        
    } catch (Exception $e) {
        errorResponse('Failed to create branch: ' . $e->getMessage(), 500);
    }
}

// Update branch
if ($_SERVER['REQUEST_METHOD'] === 'PUT' && isset($_GET['id'])) {
    $user = requireAuth();
    $branchId = (int)$_GET['id'];
    $body = getRequestBody();
    
    try {
        // Check permission
        if ($user['role'] !== 'admin' && $user['branch_id'] != $branchId) {
            errorResponse('Access denied', 403);
        }
        
        $updateFields = [];
        $values = [];
        $allowedFields = ['name', 'name_ar', 'address', 'address_ar', 'phone', 'email'];
        
        // Only admin can change manager
        if ($user['role'] === 'admin') {
            $allowedFields[] = 'manager_id';
        }
        
        foreach ($allowedFields as $field) {
            if (isset($body[$field])) {
                $updateFields[] = "$field = ?";
                $values[] = $body[$field];
            }
        }
        
        if (empty($updateFields)) {
            errorResponse('No valid fields to update');
        }
        
        $values[] = $branchId;
        
        $stmt = $pdo->prepare("
            UPDATE branches SET " . implode(', ', $updateFields) . " 
            WHERE id = ?
        ");
        $stmt->execute($values);
        
        successResponse(['message' => 'Branch updated successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to update branch: ' . $e->getMessage(), 500);
    }
}

// Delete branch (admin only)
if ($_SERVER['REQUEST_METHOD'] === 'DELETE' && isset($_GET['id'])) {
    $user = requireAuth();
    
    if ($user['role'] !== 'admin') {
        errorResponse('Access denied', 403);
    }
    
    $branchId = (int)$_GET['id'];
    
    try {
        // Check if branch has users
        $stmt = $pdo->prepare("SELECT COUNT(*) as user_count FROM users WHERE branch_id = ? AND is_active = 1");
        $stmt->execute([$branchId]);
        $userCount = $stmt->fetch()['user_count'];
        
        if ($userCount > 0) {
            errorResponse('Cannot delete branch with active users', 400);
        }
        
        // Soft delete
        $stmt = $pdo->prepare("UPDATE branches SET is_active = 0 WHERE id = ?");
        $stmt->execute([$branchId]);
        
        successResponse(['message' => 'Branch deleted successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to delete branch: ' . $e->getMessage(), 500);
    }
}

errorResponse('Method not allowed', 405);
?>
