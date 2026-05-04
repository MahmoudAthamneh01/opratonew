<?php
/**
 * Main API Router
 * Routes requests to appropriate API endpoints
 */

require_once __DIR__ . '/core/bootstrap.php';

// Get the request path
$requestUri = $_SERVER['REQUEST_URI'];
$basePath = '/api'; // Adjust this based on your server setup

// Remove base path and query string
$path = parse_url($requestUri, PHP_URL_PATH);
if (strpos($path, $basePath) === 0) {
    $path = substr($path, strlen($basePath));
}

$path = trim($path, '/');
$segments = explode('/', $path);

// Route to appropriate endpoint
switch ($segments[0] ?? '') {
    case 'auth':
        require_once __DIR__ . '/api/auth.php';
        break;
        
    case 'ai':
        require_once __DIR__ . '/api/ai.php';
        break;
        
    case 'recipes':
        require_once __DIR__ . '/api/recipes.php';
        break;
        
    case 'manuals':
        require_once __DIR__ . '/api/manuals.php';
        break;
        
    case 'notifications':
        require_once __DIR__ . '/api/notifications.php';
        break;
        
    case 'upload':
        require_once __DIR__ . '/api/upload.php';
        break;
        
    case 'analytics':
        require_once __DIR__ . '/api/analytics.php';
        break;
        
    case 'categories':
        require_once __DIR__ . '/api/categories.php';
        break;
        
    case 'branches':
        require_once __DIR__ . '/api/branches.php';
        break;
        
    case 'users':
        require_once __DIR__ . '/api/users.php';
        break;
        
    case 'health':
        // Health check endpoint
        successResponse([
            'status' => 'healthy',
            'timestamp' => date('Y-m-d H:i:s'),
            'version' => '1.0.0'
        ]);
        break;
        
    default:
        errorResponse('Endpoint not found', 404);
}
?>
