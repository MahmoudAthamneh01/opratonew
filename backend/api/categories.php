<?php
/**
 * Categories API
 * Handles CRUD operations for categories
 */

require_once __DIR__ . '/../core/bootstrap.php';

// Get categories
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user = requireAuth();
    
    $type = $_GET['type'] ?? ''; // manual, recipe
    
    try {
        $where = ['is_active = 1'];
        $params = [];
        
        if ($type) {
            $where[] = 'type = ?';
            $params[] = $type;
        }
        
        $whereClause = implode(' AND ', $where);
        
        $stmt = $pdo->prepare("
            SELECT * FROM categories 
            WHERE $whereClause 
            ORDER BY name ASC
        ");
        $stmt->execute($params);
        $categories = $stmt->fetchAll();
        
        successResponse($categories);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch categories: ' . $e->getMessage(), 500);
    }
}

// Create category (admin only)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = requireAuth();
    
    if ($user['role'] !== 'admin') {
        errorResponse('Access denied', 403);
    }
    
    $body = getRequestBody();
    
    $required = ['name', 'type'];
    foreach ($required as $field) {
        if (empty($body[$field])) {
            errorResponse("$field is required");
        }
    }
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO categories (name, name_ar, type, description, description_ar, color, icon) 
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $body['name'],
            $body['name_ar'] ?? null,
            $body['type'],
            $body['description'] ?? null,
            $body['description_ar'] ?? null,
            $body['color'] ?? '#6B7280',
            $body['icon'] ?? null
        ]);
        
        $categoryId = $pdo->lastInsertId();
        
        successResponse(['message' => 'Category created successfully', 'id' => $categoryId]);
        
    } catch (Exception $e) {
        errorResponse('Failed to create category: ' . $e->getMessage(), 500);
    }
}

// Update category (admin only)
if ($_SERVER['REQUEST_METHOD'] === 'PUT' && isset($_GET['id'])) {
    $user = requireAuth();
    
    if ($user['role'] !== 'admin') {
        errorResponse('Access denied', 403);
    }
    
    $categoryId = (int)$_GET['id'];
    $body = getRequestBody();
    
    try {
        $updateFields = [];
        $values = [];
        $allowedFields = ['name', 'name_ar', 'description', 'description_ar', 'color', 'icon'];
        
        foreach ($allowedFields as $field) {
            if (isset($body[$field])) {
                $updateFields[] = "$field = ?";
                $values[] = $body[$field];
            }
        }
        
        if (empty($updateFields)) {
            errorResponse('No valid fields to update');
        }
        
        $values[] = $categoryId;
        
        $stmt = $pdo->prepare("
            UPDATE categories SET " . implode(', ', $updateFields) . " 
            WHERE id = ?
        ");
        $stmt->execute($values);
        
        successResponse(['message' => 'Category updated successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to update category: ' . $e->getMessage(), 500);
    }
}

// Delete category (admin only)
if ($_SERVER['REQUEST_METHOD'] === 'DELETE' && isset($_GET['id'])) {
    $user = requireAuth();
    
    if ($user['role'] !== 'admin') {
        errorResponse('Access denied', 403);
    }
    
    $categoryId = (int)$_GET['id'];
    
    try {
        // Check if category is being used
        $stmt = $pdo->prepare("
            SELECT 
                (SELECT COUNT(*) FROM manuals WHERE category_id = ?) as manual_count,
                (SELECT COUNT(*) FROM recipes WHERE category_id = ?) as recipe_count
        ");
        $stmt->execute([$categoryId, $categoryId]);
        $usage = $stmt->fetch();
        
        if ($usage['manual_count'] > 0 || $usage['recipe_count'] > 0) {
            errorResponse('Cannot delete category that is being used', 400);
        }
        
        $stmt = $pdo->prepare("UPDATE categories SET is_active = 0 WHERE id = ?");
        $stmt->execute([$categoryId]);
        
        successResponse(['message' => 'Category deleted successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to delete category: ' . $e->getMessage(), 500);
    }
}

errorResponse('Method not allowed', 405);
?>
