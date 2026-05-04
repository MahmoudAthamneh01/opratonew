<?php
/**
 * File Upload API
 * Handles file uploads for avatars, images, documents, etc.
 */

require_once __DIR__ . '/../core/bootstrap.php';

// Handle file uploads
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = requireAuth();
    
    if (!isset($_FILES['file'])) {
        errorResponse('No file uploaded');
    }
    
    $file = $_FILES['file'];
    $type = $_GET['type'] ?? 'general'; // avatar, manual_image, recipe_image, document, general
    
    try {
        // Define allowed types based on upload type
        $allowedTypes = [];
        $maxSize = 10485760; // 10MB default
        
        switch ($type) {
            case 'avatar':
                $allowedTypes = ['jpg', 'jpeg', 'png'];
                $maxSize = 2097152; // 2MB
                break;
            case 'recipe_image':
            case 'manual_image':
                $allowedTypes = ['jpg', 'jpeg', 'png', 'webp'];
                $maxSize = 5242880; // 5MB
                break;
            case 'document':
                $allowedTypes = ['pdf', 'doc', 'docx', 'txt'];
                $maxSize = 10485760; // 10MB
                break;
            default:
                $allowedTypes = ['jpg', 'jpeg', 'png', 'pdf', 'doc', 'docx'];
                break;
        }
        
        $filename = handleFileUpload($file, $allowedTypes, $maxSize);
        
        // Create different subdirectories based on type
        $subdir = '';
        switch ($type) {
            case 'avatar':
                $subdir = 'avatars/';
                break;
            case 'recipe_image':
                $subdir = 'recipes/';
                break;
            case 'manual_image':
                $subdir = 'manuals/';
                break;
            case 'document':
                $subdir = 'documents/';
                break;
        }
        
        // Move file to appropriate subdirectory
        $oldPath = __DIR__ . '/../uploads/' . $filename;
        $newPath = __DIR__ . '/../uploads/' . $subdir . $filename;
        
        if (!is_dir(dirname($newPath))) {
            mkdir(dirname($newPath), 0755, true);
        }
        
        if (rename($oldPath, $newPath)) {
            $fileUrl = $subdir . $filename;
            
            // If it's an avatar upload, update user's avatar
            if ($type === 'avatar') {
                $stmt = $pdo->prepare("UPDATE users SET avatar = ? WHERE id = ?");
                $stmt->execute([$fileUrl, $user['user_id']]);
            }
            
            successResponse([
                'filename' => $filename,
                'url' => $fileUrl,
                'type' => $type,
                'size' => $file['size']
            ]);
        } else {
            errorResponse('Failed to organize uploaded file', 500);
        }
        
    } catch (Exception $e) {
        errorResponse('Upload failed: ' . $e->getMessage(), 400);
    }
}

// Get uploaded file
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['file'])) {
    $filename = basename($_GET['file']); // Security: prevent directory traversal
    $subdir = $_GET['subdir'] ?? '';
    
    $filePath = __DIR__ . '/../uploads/' . $subdir . $filename;
    
    if (!file_exists($filePath)) {
        http_response_code(404);
        echo "File not found";
        exit;
    }
    
    // Get file info
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mimeType = finfo_file($finfo, $filePath);
    finfo_close($finfo);
    
    // Set appropriate headers
    header('Content-Type: ' . $mimeType);
    header('Content-Length: ' . filesize($filePath));
    header('Cache-Control: public, max-age=31536000'); // Cache for 1 year
    
    // Output file
    readfile($filePath);
    exit;
}

// Delete uploaded file
if ($_SERVER['REQUEST_METHOD'] === 'DELETE' && isset($_GET['file'])) {
    $user = requireAuth();
    $filename = basename($_GET['file']);
    $subdir = $_GET['subdir'] ?? '';
    
    try {
        $filePath = __DIR__ . '/../uploads/' . $subdir . $filename;
        
        if (!file_exists($filePath)) {
            errorResponse('File not found', 404);
        }
        
        // Additional security: check if user has permission to delete this file
        // This is a basic check - you might want to implement more sophisticated logic
        if ($subdir === 'avatars/') {
            $stmt = $pdo->prepare("SELECT avatar FROM users WHERE id = ?");
            $stmt->execute([$user['user_id']]);
            $userAvatar = $stmt->fetchColumn();
            
            if ($userAvatar !== $subdir . $filename && $user['role'] !== 'admin') {
                errorResponse('Access denied', 403);
            }
        }
        
        if (unlink($filePath)) {
            // If it was an avatar, clear from user record
            if ($subdir === 'avatars/') {
                $stmt = $pdo->prepare("UPDATE users SET avatar = NULL WHERE avatar = ?");
                $stmt->execute([$subdir . $filename]);
            }
            
            successResponse(['message' => 'File deleted successfully']);
        } else {
            errorResponse('Failed to delete file', 500);
        }
        
    } catch (Exception $e) {
        errorResponse('Delete failed: ' . $e->getMessage(), 500);
    }
}

errorResponse('Method not allowed', 405);
?>
