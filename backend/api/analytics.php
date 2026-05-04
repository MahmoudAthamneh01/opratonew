<?php
/**
 * Analytics API
 * Provides analytics and reporting data
 */

require_once __DIR__ . '/../core/bootstrap.php';

// Get dashboard analytics
if ($_SERVER['REQUEST_METHOD'] === 'GET' && ($_GET['type'] ?? '') === 'dashboard') {
    $user = requireAuth();
    
    try {
        $stats = [];
        
        // Branch filter for non-admin users
        $branchFilter = '';
        $branchParams = [];
        if ($user['role'] !== 'admin') {
            $branchFilter = 'WHERE branch_id = ? OR branch_id IS NULL';
            $branchParams = [$user['branch_id']];
        }
        
        // Total manuals
        $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM manuals " . $branchFilter);
        $stmt->execute($branchParams);
        $stats['total_manuals'] = $stmt->fetch()['count'];
        
        // Total recipes
        $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM recipes WHERE is_active = 1 " . 
                              ($branchFilter ? "AND (branch_id = ? OR branch_id IS NULL)" : ""));
        $stmt->execute($branchParams);
        $stats['total_recipes'] = $stmt->fetch()['count'];
        
        // Total users (admin only)
        if ($user['role'] === 'admin') {
            $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM users WHERE is_active = 1");
            $stmt->execute();
            $stats['total_users'] = $stmt->fetch()['count'];
            
            $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM branches WHERE is_active = 1");
            $stmt->execute();
            $stats['total_branches'] = $stmt->fetch()['count'];
        }
        
        // Recent activities
        $activityFilter = $user['role'] === 'admin' ? '' : 'WHERE branch_id = ? OR branch_id IS NULL';
        $activityParams = $user['role'] === 'admin' ? [] : [$user['branch_id']];
        
        $stmt = $pdo->prepare("
            SELECT entity_type, action, COUNT(*) as count 
            FROM analytics 
            $activityFilter
            AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
            GROUP BY entity_type, action
            ORDER BY count DESC
            LIMIT 10
        ");
        $stmt->execute($activityParams);
        $stats['recent_activities'] = $stmt->fetchAll();
        
        // Popular manuals (most viewed)
        $stmt = $pdo->prepare("
            SELECT m.id, m.title, m.title_ar, m.view_count, c.name as category_name
            FROM manuals m
            LEFT JOIN categories c ON m.category_id = c.id
            " . $branchFilter . "
            ORDER BY m.view_count DESC
            LIMIT 5
        ");
        $stmt->execute($branchParams);
        $stats['popular_manuals'] = $stmt->fetchAll();
        
        // Popular recipes (most viewed)
        $stmt = $pdo->prepare("
            SELECT r.id, r.name, r.name_ar, r.view_count, c.name as category_name
            FROM recipes r
            LEFT JOIN categories c ON r.category_id = c.id
            WHERE r.is_active = 1 " . 
            ($branchFilter ? "AND (r.branch_id = ? OR r.branch_id IS NULL)" : "") . "
            ORDER BY r.view_count DESC
            LIMIT 5
        ");
        $stmt->execute($branchParams);
        $stats['popular_recipes'] = $stmt->fetchAll();
        
        // Monthly analytics (last 12 months)
        $stmt = $pdo->prepare("
            SELECT 
                DATE_FORMAT(created_at, '%Y-%m') as month,
                entity_type,
                action,
                COUNT(*) as count
            FROM analytics
            " . ($user['role'] === 'admin' ? '' : 'WHERE branch_id = ? OR branch_id IS NULL') . "
            AND created_at >= DATE_SUB(NOW(), INTERVAL 12 MONTH)
            GROUP BY month, entity_type, action
            ORDER BY month DESC
        ");
        $stmt->execute($user['role'] === 'admin' ? [] : [$user['branch_id']]);
        $stats['monthly_analytics'] = $stmt->fetchAll();
        
        successResponse($stats);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch analytics: ' . $e->getMessage(), 500);
    }
}

// Get detailed analytics
if ($_SERVER['REQUEST_METHOD'] === 'GET' && ($_GET['type'] ?? '') === 'detailed') {
    $user = requireAuth();
    
    $entity_type = $_GET['entity_type'] ?? ''; // manual, recipe, user, branch
    $start_date = $_GET['start_date'] ?? date('Y-m-d', strtotime('-30 days'));
    $end_date = $_GET['end_date'] ?? date('Y-m-d');
    $action = $_GET['action'] ?? '';
    
    try {
        $where = ['created_at >= ? AND created_at <= ?'];
        $params = [$start_date . ' 00:00:00', $end_date . ' 23:59:59'];
        
        if ($entity_type) {
            $where[] = 'entity_type = ?';
            $params[] = $entity_type;
        }
        
        if ($action) {
            $where[] = 'action = ?';
            $params[] = $action;
        }
        
        // Branch filter for non-admin users
        if ($user['role'] !== 'admin') {
            $where[] = '(branch_id = ? OR branch_id IS NULL)';
            $params[] = $user['branch_id'];
        }
        
        $whereClause = implode(' AND ', $where);
        
        // Daily breakdown
        $stmt = $pdo->prepare("
            SELECT 
                DATE(created_at) as date,
                action,
                entity_type,
                COUNT(*) as count
            FROM analytics
            WHERE $whereClause
            GROUP BY date, action, entity_type
            ORDER BY date DESC
        ");
        $stmt->execute($params);
        $dailyData = $stmt->fetchAll();
        
        // Top entities
        $stmt = $pdo->prepare("
            SELECT 
                entity_type,
                entity_id,
                action,
                COUNT(*) as count
            FROM analytics
            WHERE $whereClause
            GROUP BY entity_type, entity_id, action
            ORDER BY count DESC
            LIMIT 20
        ");
        $stmt->execute($params);
        $topEntities = $stmt->fetchAll();
        
        // User activity (if admin)
        $userActivity = [];
        if ($user['role'] === 'admin') {
            $stmt = $pdo->prepare("
                SELECT 
                    a.user_id,
                    u.first_name,
                    u.last_name,
                    u.email,
                    COUNT(*) as activity_count
                FROM analytics a
                LEFT JOIN users u ON a.user_id = u.id
                WHERE $whereClause
                GROUP BY a.user_id
                ORDER BY activity_count DESC
                LIMIT 10
            ");
            $stmt->execute($params);
            $userActivity = $stmt->fetchAll();
        }
        
        successResponse([
            'daily_data' => $dailyData,
            'top_entities' => $topEntities,
            'user_activity' => $userActivity,
            'filters' => [
                'entity_type' => $entity_type,
                'start_date' => $start_date,
                'end_date' => $end_date,
                'action' => $action
            ]
        ]);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch detailed analytics: ' . $e->getMessage(), 500);
    }
}

// Get categories statistics
if ($_SERVER['REQUEST_METHOD'] === 'GET' && ($_GET['type'] ?? '') === 'categories') {
    $user = requireAuth();
    
    try {
        // Manual categories stats
        $branchFilter = $user['role'] === 'admin' ? '' : 'AND (m.branch_id = ? OR m.branch_id IS NULL)';
        $branchParams = $user['role'] === 'admin' ? [] : [$user['branch_id']];
        
        $stmt = $pdo->prepare("
            SELECT 
                c.id,
                c.name,
                c.name_ar,
                c.type,
                COUNT(m.id) as count,
                AVG(m.view_count) as avg_views
            FROM categories c
            LEFT JOIN manuals m ON c.id = m.category_id AND c.type = 'manual'
            WHERE c.type = 'manual' $branchFilter
            GROUP BY c.id
            ORDER BY count DESC
        ");
        $stmt->execute($branchParams);
        $manualCategories = $stmt->fetchAll();
        
        // Recipe categories stats
        $stmt = $pdo->prepare("
            SELECT 
                c.id,
                c.name,
                c.name_ar,
                c.type,
                COUNT(r.id) as count,
                AVG(r.view_count) as avg_views,
                AVG(r.rating) as avg_rating
            FROM categories c
            LEFT JOIN recipes r ON c.id = r.category_id AND c.type = 'recipe' AND r.is_active = 1
            " . ($user['role'] === 'admin' ? '' : 'AND (r.branch_id = ? OR r.branch_id IS NULL)') . "
            WHERE c.type = 'recipe'
            GROUP BY c.id
            ORDER BY count DESC
        ");
        $stmt->execute($branchParams);
        $recipeCategories = $stmt->fetchAll();
        
        successResponse([
            'manual_categories' => $manualCategories,
            'recipe_categories' => $recipeCategories
        ]);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch category statistics: ' . $e->getMessage(), 500);
    }
}

errorResponse('Invalid analytics type or method not allowed', 400);
?>
