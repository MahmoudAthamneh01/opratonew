<?php
/**
 * Manuals API
 * Handles CRUD operations for operation manuals
 */

require_once __DIR__ . '/../core/bootstrap.php';

// Get manuals with filtering and pagination
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user = requireAuth();
    
    $search = $_GET['search'] ?? '';
    $category = $_GET['category'] ?? '';
    $status = $_GET['status'] ?? '';
    $page = max(1, (int)($_GET['page'] ?? 1));
    $limit = min(50, max(1, (int)($_GET['limit'] ?? 20)));
    
    try {
        $where = ['1=1'];
        $params = [];
        
        // Add branch filter if user is not admin
        if ($user['role'] !== 'admin') {
            $where[] = '(m.branch_id = ? OR m.branch_id IS NULL OR m.status = "published")';
            $params[] = $user['branch_id'];
        }
        
        if ($search) {
            $where[] = '(m.title LIKE ? OR m.title_ar LIKE ? OR m.description LIKE ? OR m.description_ar LIKE ?)';
            $searchTerm = "%$search%";
            $params = array_merge($params, [$searchTerm, $searchTerm, $searchTerm, $searchTerm]);
        }
        
        if ($category) {
            $where[] = 'm.category_id = ?';
            $params[] = $category;
        }
        
        if ($status) {
            $where[] = 'm.status = ?';
            $params[] = $status;
        }
        
        $whereClause = implode(' AND ', $where);
        
        $query = "
            SELECT m.*, c.name as category_name, c.name_ar as category_name_ar,
                   u.first_name, u.last_name, b.name as branch_name,
                   lu.first_name as last_updated_by_name, lu.last_name as last_updated_by_surname
            FROM manuals m
            LEFT JOIN categories c ON m.category_id = c.id
            LEFT JOIN users u ON m.author_id = u.id
            LEFT JOIN users lu ON m.last_updated_by = lu.id
            LEFT JOIN branches b ON m.branch_id = b.id
            WHERE $whereClause
            ORDER BY m.updated_at DESC
        ";
        
        $result = paginate($query, $params, $page, $limit);
        successResponse($result);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch manuals: ' . $e->getMessage(), 500);
    }
}

// Get single manual
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['id'])) {
    $user = requireAuth();
    $manualId = (int)$_GET['id'];
    
    try {
        $stmt = $pdo->prepare("
            SELECT m.*, c.name as category_name, c.name_ar as category_name_ar,
                   u.first_name, u.last_name, b.name as branch_name,
                   lu.first_name as last_updated_by_name, lu.last_name as last_updated_by_surname
            FROM manuals m
            LEFT JOIN categories c ON m.category_id = c.id
            LEFT JOIN users u ON m.author_id = u.id
            LEFT JOIN users lu ON m.last_updated_by = lu.id
            LEFT JOIN branches b ON m.branch_id = b.id
            WHERE m.id = ?
        ");
        $stmt->execute([$manualId]);
        $manual = $stmt->fetch();
        
        if (!$manual) {
            errorResponse('Manual not found', 404);
        }
        
        // Check permission
        if ($user['role'] !== 'admin' && 
            $manual['branch_id'] && 
            $manual['branch_id'] != $user['branch_id'] && 
            $manual['status'] !== 'published') {
            errorResponse('Access denied', 403);
        }
        
        // Update view count
        $stmt = $pdo->prepare("UPDATE manuals SET view_count = view_count + 1 WHERE id = ?");
        $stmt->execute([$manualId]);
        
        // Log analytics
        $stmt = $pdo->prepare("
            INSERT INTO analytics (entity_type, entity_id, action, user_id, branch_id) 
            VALUES ('manual', ?, 'view', ?, ?)
        ");
        $stmt->execute([$manualId, $user['user_id'], $user['branch_id']]);
        
        successResponse($manual);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch manual: ' . $e->getMessage(), 500);
    }
}

// Create new manual
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = requireAuth();
    $body = getRequestBody();
    
    $required = ['title', 'category_id'];
    foreach ($required as $field) {
        if (empty($body[$field])) {
            errorResponse("$field is required");
        }
    }
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO manuals (
                title, title_ar, description, description_ar, content, content_ar,
                category_id, branch_id, author_id, status, version, priority,
                tags, cover_image, attachments, is_template, last_updated_by
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $body['title'],
            $body['title_ar'] ?? null,
            $body['description'] ?? null,
            $body['description_ar'] ?? null,
            $body['content'] ?? null,
            $body['content_ar'] ?? null,
            $body['category_id'],
            $user['branch_id'],
            $user['user_id'],
            $body['status'] ?? 'draft',
            $body['version'] ?? '1.0',
            $body['priority'] ?? 'medium',
            json_encode($body['tags'] ?? []),
            $body['cover_image'] ?? null,
            json_encode($body['attachments'] ?? []),
            $body['is_template'] ?? false,
            $user['user_id']
        ]);
        
        $manualId = $pdo->lastInsertId();
        
        // Log analytics
        $stmt = $pdo->prepare("
            INSERT INTO analytics (entity_type, entity_id, action, user_id, branch_id) 
            VALUES ('manual', ?, 'create', ?, ?)
        ");
        $stmt->execute([$manualId, $user['user_id'], $user['branch_id']]);
        
        successResponse(['message' => 'Manual created successfully', 'id' => $manualId]);
        
    } catch (Exception $e) {
        errorResponse('Failed to create manual: ' . $e->getMessage(), 500);
    }
}

// Update manual
if ($_SERVER['REQUEST_METHOD'] === 'PUT' && isset($_GET['id'])) {
    $user = requireAuth();
    $manualId = (int)$_GET['id'];
    $body = getRequestBody();
    
    try {
        // Check if manual exists and user has permission
        $stmt = $pdo->prepare("SELECT author_id, branch_id FROM manuals WHERE id = ?");
        $stmt->execute([$manualId]);
        $manual = $stmt->fetch();
        
        if (!$manual) {
            errorResponse('Manual not found', 404);
        }
        
        if ($user['role'] !== 'admin' && 
            $manual['author_id'] != $user['user_id'] && 
            $manual['branch_id'] != $user['branch_id']) {
            errorResponse('Access denied', 403);
        }
        
        $updateFields = [];
        $values = [];
        $allowedFields = [
            'title', 'title_ar', 'description', 'description_ar', 'content', 'content_ar',
            'category_id', 'status', 'version', 'priority', 'cover_image', 'is_template'
        ];
        
        foreach ($allowedFields as $field) {
            if (isset($body[$field])) {
                $updateFields[] = "$field = ?";
                $values[] = $body[$field];
            }
        }
        
        // Handle JSON fields
        if (isset($body['tags'])) {
            $updateFields[] = "tags = ?";
            $values[] = json_encode($body['tags']);
        }
        
        if (isset($body['attachments'])) {
            $updateFields[] = "attachments = ?";
            $values[] = json_encode($body['attachments']);
        }
        
        if (empty($updateFields)) {
            errorResponse('No valid fields to update');
        }
        
        // Add last_updated_by
        $updateFields[] = "last_updated_by = ?";
        $values[] = $user['user_id'];
        $values[] = $manualId;
        
        $stmt = $pdo->prepare("
            UPDATE manuals SET " . implode(', ', $updateFields) . " 
            WHERE id = ?
        ");
        $stmt->execute($values);
        
        // Log analytics
        $stmt = $pdo->prepare("
            INSERT INTO analytics (entity_type, entity_id, action, user_id, branch_id) 
            VALUES ('manual', ?, 'edit', ?, ?)
        ");
        $stmt->execute([$manualId, $user['user_id'], $user['branch_id']]);
        
        successResponse(['message' => 'Manual updated successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to update manual: ' . $e->getMessage(), 500);
    }
}

// Delete manual
if ($_SERVER['REQUEST_METHOD'] === 'DELETE' && isset($_GET['id'])) {
    $user = requireAuth();
    $manualId = (int)$_GET['id'];
    
    try {
        // Check if manual exists and user has permission
        $stmt = $pdo->prepare("SELECT author_id, branch_id FROM manuals WHERE id = ?");
        $stmt->execute([$manualId]);
        $manual = $stmt->fetch();
        
        if (!$manual) {
            errorResponse('Manual not found', 404);
        }
        
        if ($user['role'] !== 'admin' && $manual['author_id'] != $user['user_id']) {
            errorResponse('Access denied', 403);
        }
        
        // Delete manual
        $stmt = $pdo->prepare("DELETE FROM manuals WHERE id = ?");
        $stmt->execute([$manualId]);
        
        // Log analytics
        $stmt = $pdo->prepare("
            INSERT INTO analytics (entity_type, entity_id, action, user_id, branch_id) 
            VALUES ('manual', ?, 'delete', ?, ?)
        ");
        $stmt->execute([$manualId, $user['user_id'], $user['branch_id']]);
        
        successResponse(['message' => 'Manual deleted successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to delete manual: ' . $e->getMessage(), 500);
    }
}

errorResponse('Method not allowed', 405);
?>
