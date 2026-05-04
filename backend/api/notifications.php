<?php
/**
 * Notifications API
 * Handles user notifications
 */

require_once __DIR__ . '/../core/bootstrap.php';

// Get user notifications
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user = requireAuth();
    
    $type = $_GET['type'] ?? '';
    $priority = $_GET['priority'] ?? '';
    $unread_only = isset($_GET['unread_only']) && $_GET['unread_only'] === 'true';
    $page = max(1, (int)($_GET['page'] ?? 1));
    $limit = min(50, max(1, (int)($_GET['limit'] ?? 20)));
    
    try {
        $where = ['user_id = ?'];
        $params = [$user['user_id']];
        
        if ($type) {
            $where[] = 'type = ?';
            $params[] = $type;
        }
        
        if ($priority) {
            $where[] = 'priority = ?';
            $params[] = $priority;
        }
        
        if ($unread_only) {
            $where[] = 'is_read = 0';
        }
        
        $whereClause = implode(' AND ', $where);
        
        $query = "
            SELECT * FROM notifications 
            WHERE $whereClause 
            ORDER BY created_at DESC
        ";
        
        $result = paginate($query, $params, $page, $limit);
        
        // Get unread count
        $stmt = $pdo->prepare("SELECT COUNT(*) as unread_count FROM notifications WHERE user_id = ? AND is_read = 0");
        $stmt->execute([$user['user_id']]);
        $unreadCount = $stmt->fetch()['unread_count'];
        
        $result['unread_count'] = $unreadCount;
        
        successResponse($result);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch notifications: ' . $e->getMessage(), 500);
    }
}

// Mark notification as read/unread
if ($_SERVER['REQUEST_METHOD'] === 'PUT' && isset($_GET['id'])) {
    $user = requireAuth();
    $notificationId = (int)$_GET['id'];
    $body = getRequestBody();
    
    try {
        // Check if notification belongs to user
        $stmt = $pdo->prepare("SELECT id FROM notifications WHERE id = ? AND user_id = ?");
        $stmt->execute([$notificationId, $user['user_id']]);
        
        if (!$stmt->fetch()) {
            errorResponse('Notification not found', 404);
        }
        
        $isRead = isset($body['is_read']) ? (bool)$body['is_read'] : true;
        
        $stmt = $pdo->prepare("UPDATE notifications SET is_read = ? WHERE id = ?");
        $stmt->execute([$isRead, $notificationId]);
        
        successResponse(['message' => 'Notification updated successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to update notification: ' . $e->getMessage(), 500);
    }
}

// Mark all notifications as read
if ($_SERVER['REQUEST_METHOD'] === 'PUT' && ($_GET['action'] ?? '') === 'mark-all-read') {
    $user = requireAuth();
    
    try {
        $stmt = $pdo->prepare("UPDATE notifications SET is_read = 1 WHERE user_id = ? AND is_read = 0");
        $stmt->execute([$user['user_id']]);
        
        $affectedRows = $stmt->rowCount();
        
        successResponse(['message' => "$affectedRows notifications marked as read"]);
        
    } catch (Exception $e) {
        errorResponse('Failed to mark all notifications as read: ' . $e->getMessage(), 500);
    }
}

// Delete notification
if ($_SERVER['REQUEST_METHOD'] === 'DELETE' && isset($_GET['id'])) {
    $user = requireAuth();
    $notificationId = (int)$_GET['id'];
    
    try {
        // Check if notification belongs to user
        $stmt = $pdo->prepare("SELECT id FROM notifications WHERE id = ? AND user_id = ?");
        $stmt->execute([$notificationId, $user['user_id']]);
        
        if (!$stmt->fetch()) {
            errorResponse('Notification not found', 404);
        }
        
        $stmt = $pdo->prepare("DELETE FROM notifications WHERE id = ?");
        $stmt->execute([$notificationId]);
        
        successResponse(['message' => 'Notification deleted successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to delete notification: ' . $e->getMessage(), 500);
    }
}

// Delete all read notifications
if ($_SERVER['REQUEST_METHOD'] === 'DELETE' && ($_GET['action'] ?? '') === 'delete-read') {
    $user = requireAuth();
    
    try {
        $stmt = $pdo->prepare("DELETE FROM notifications WHERE user_id = ? AND is_read = 1");
        $stmt->execute([$user['user_id']]);
        
        $affectedRows = $stmt->rowCount();
        
        successResponse(['message' => "$affectedRows notifications deleted"]);
        
    } catch (Exception $e) {
        errorResponse('Failed to delete notifications: ' . $e->getMessage(), 500);
    }
}

// Create notification (admin only)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = requireAuth();
    
    if ($user['role'] !== 'admin' && $user['role'] !== 'manager') {
        errorResponse('Access denied', 403);
    }
    
    $body = getRequestBody();
    
    $required = ['user_id', 'type', 'title', 'message'];
    foreach ($required as $field) {
        if (empty($body[$field])) {
            errorResponse("$field is required");
        }
    }
    
    try {
        $stmt = $pdo->prepare("
            INSERT INTO notifications (
                user_id, type, title, title_ar, message, message_ar, 
                priority, action_url, metadata
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $body['user_id'],
            $body['type'],
            $body['title'],
            $body['title_ar'] ?? null,
            $body['message'],
            $body['message_ar'] ?? null,
            $body['priority'] ?? 'medium',
            $body['action_url'] ?? null,
            json_encode($body['metadata'] ?? [])
        ]);
        
        $notificationId = $pdo->lastInsertId();
        
        successResponse(['message' => 'Notification created successfully', 'id' => $notificationId]);
        
    } catch (Exception $e) {
        errorResponse('Failed to create notification: ' . $e->getMessage(), 500);
    }
}

errorResponse('Method not allowed', 405);
?>
