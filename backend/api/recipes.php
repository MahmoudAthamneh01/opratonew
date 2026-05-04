<?php
/**
 * Recipes API
 * Handles CRUD operations for recipes
 */

require_once __DIR__ . '/../core/bootstrap.php';

// Get recipes with filtering and pagination
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user = requireAuth();
    
    $search = $_GET['search'] ?? '';
    $category = $_GET['category'] ?? '';
    $difficulty = $_GET['difficulty'] ?? '';
    $page = max(1, (int)($_GET['page'] ?? 1));
    $limit = min(50, max(1, (int)($_GET['limit'] ?? 20)));
    
    try {
        $where = ['r.is_active = 1'];
        $params = [];
        
        // Add branch filter if user is not admin
        if ($user['role'] !== 'admin') {
            $where[] = '(r.branch_id = ? OR r.branch_id IS NULL)';
            $params[] = $user['branch_id'];
        }
        
        if ($search) {
            $where[] = '(r.name LIKE ? OR r.name_ar LIKE ? OR r.description LIKE ? OR r.description_ar LIKE ?)';
            $searchTerm = "%$search%";
            $params = array_merge($params, [$searchTerm, $searchTerm, $searchTerm, $searchTerm]);
        }
        
        if ($category) {
            $where[] = 'r.category_id = ?';
            $params[] = $category;
        }
        
        if ($difficulty) {
            $where[] = 'r.difficulty = ?';
            $params[] = $difficulty;
        }
        
        $whereClause = implode(' AND ', $where);
        
        $query = "
            SELECT r.*, c.name as category_name, c.name_ar as category_name_ar,
                   u.first_name, u.last_name, b.name as branch_name,
                   COUNT(ri.id) as ingredient_count
            FROM recipes r
            LEFT JOIN categories c ON r.category_id = c.id
            LEFT JOIN users u ON r.author_id = u.id
            LEFT JOIN branches b ON r.branch_id = b.id
            LEFT JOIN recipe_ingredients ri ON r.id = ri.recipe_id
            WHERE $whereClause
            GROUP BY r.id
            ORDER BY r.created_at DESC
        ";
        
        $result = paginate($query, $params, $page, $limit);
        successResponse($result);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch recipes: ' . $e->getMessage(), 500);
    }
}

// Get single recipe with ingredients
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['id'])) {
    $user = requireAuth();
    $recipeId = (int)$_GET['id'];
    
    try {
        // Get recipe details
        $stmt = $pdo->prepare("
            SELECT r.*, c.name as category_name, c.name_ar as category_name_ar,
                   u.first_name, u.last_name, b.name as branch_name
            FROM recipes r
            LEFT JOIN categories c ON r.category_id = c.id
            LEFT JOIN users u ON r.author_id = u.id
            LEFT JOIN branches b ON r.branch_id = b.id
            WHERE r.id = ? AND r.is_active = 1
        ");
        $stmt->execute([$recipeId]);
        $recipe = $stmt->fetch();
        
        if (!$recipe) {
            errorResponse('Recipe not found', 404);
        }
        
        // Check permission
        if ($user['role'] !== 'admin' && $recipe['branch_id'] && $recipe['branch_id'] != $user['branch_id']) {
            errorResponse('Access denied', 403);
        }
        
        // Get ingredients
        $stmt = $pdo->prepare("
            SELECT * FROM recipe_ingredients 
            WHERE recipe_id = ? 
            ORDER BY order_index ASC
        ");
        $stmt->execute([$recipeId]);
        $recipe['ingredients'] = $stmt->fetchAll();
        
        // Update view count
        $stmt = $pdo->prepare("UPDATE recipes SET view_count = view_count + 1 WHERE id = ?");
        $stmt->execute([$recipeId]);
        
        // Log analytics
        $stmt = $pdo->prepare("
            INSERT INTO analytics (entity_type, entity_id, action, user_id, branch_id) 
            VALUES ('recipe', ?, 'view', ?, ?)
        ");
        $stmt->execute([$recipeId, $user['user_id'], $user['branch_id']]);
        
        successResponse($recipe);
        
    } catch (Exception $e) {
        errorResponse('Failed to fetch recipe: ' . $e->getMessage(), 500);
    }
}

// Create new recipe
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $user = requireAuth();
    $body = getRequestBody();
    
    $required = ['name', 'category_id', 'prep_time', 'cook_time', 'servings'];
    foreach ($required as $field) {
        if (!isset($body[$field]) || $body[$field] === '') {
            errorResponse("$field is required");
        }
    }
    
    try {
        $pdo->beginTransaction();
        
        // Insert recipe
        $stmt = $pdo->prepare("
            INSERT INTO recipes (
                name, name_ar, description, description_ar, category_id, 
                prep_time, cook_time, servings, difficulty, cost_level,
                calories, protein, carbs, fat, instructions, instructions_ar,
                tips, tips_ar, image, author_id, branch_id
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $body['name'],
            $body['name_ar'] ?? null,
            $body['description'] ?? null,
            $body['description_ar'] ?? null,
            $body['category_id'],
            $body['prep_time'],
            $body['cook_time'],
            $body['servings'],
            $body['difficulty'] ?? 'medium',
            $body['cost_level'] ?? 'medium',
            $body['calories'] ?? null,
            $body['protein'] ?? null,
            $body['carbs'] ?? null,
            $body['fat'] ?? null,
            $body['instructions'] ?? null,
            $body['instructions_ar'] ?? null,
            $body['tips'] ?? null,
            $body['tips_ar'] ?? null,
            $body['image'] ?? null,
            $user['user_id'],
            $user['branch_id']
        ]);
        
        $recipeId = $pdo->lastInsertId();
        
        // Insert ingredients
        if (!empty($body['ingredients'])) {
            $stmt = $pdo->prepare("
                INSERT INTO recipe_ingredients (
                    recipe_id, name, name_ar, quantity, unit, unit_ar, notes, notes_ar, order_index
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            
            foreach ($body['ingredients'] as $index => $ingredient) {
                $stmt->execute([
                    $recipeId,
                    $ingredient['name'],
                    $ingredient['name_ar'] ?? null,
                    $ingredient['quantity'] ?? null,
                    $ingredient['unit'] ?? null,
                    $ingredient['unit_ar'] ?? null,
                    $ingredient['notes'] ?? null,
                    $ingredient['notes_ar'] ?? null,
                    $index
                ]);
            }
        }
        
        // Log analytics
        $stmt = $pdo->prepare("
            INSERT INTO analytics (entity_type, entity_id, action, user_id, branch_id) 
            VALUES ('recipe', ?, 'create', ?, ?)
        ");
        $stmt->execute([$recipeId, $user['user_id'], $user['branch_id']]);
        
        $pdo->commit();
        successResponse(['message' => 'Recipe created successfully', 'id' => $recipeId]);
        
    } catch (Exception $e) {
        $pdo->rollBack();
        errorResponse('Failed to create recipe: ' . $e->getMessage(), 500);
    }
}

// Update recipe
if ($_SERVER['REQUEST_METHOD'] === 'PUT' && isset($_GET['id'])) {
    $user = requireAuth();
    $recipeId = (int)$_GET['id'];
    $body = getRequestBody();
    
    try {
        // Check if recipe exists and user has permission
        $stmt = $pdo->prepare("SELECT author_id, branch_id FROM recipes WHERE id = ? AND is_active = 1");
        $stmt->execute([$recipeId]);
        $recipe = $stmt->fetch();
        
        if (!$recipe) {
            errorResponse('Recipe not found', 404);
        }
        
        if ($user['role'] !== 'admin' && $recipe['author_id'] != $user['user_id'] && $recipe['branch_id'] != $user['branch_id']) {
            errorResponse('Access denied', 403);
        }
        
        $pdo->beginTransaction();
        
        // Update recipe
        $updateFields = [];
        $values = [];
        $allowedFields = [
            'name', 'name_ar', 'description', 'description_ar', 'category_id',
            'prep_time', 'cook_time', 'servings', 'difficulty', 'cost_level',
            'calories', 'protein', 'carbs', 'fat', 'instructions', 'instructions_ar',
            'tips', 'tips_ar', 'image'
        ];
        
        foreach ($allowedFields as $field) {
            if (isset($body[$field])) {
                $updateFields[] = "$field = ?";
                $values[] = $body[$field];
            }
        }
        
        if (!empty($updateFields)) {
            $values[] = $recipeId;
            $stmt = $pdo->prepare("
                UPDATE recipes SET " . implode(', ', $updateFields) . " 
                WHERE id = ?
            ");
            $stmt->execute($values);
        }
        
        // Update ingredients if provided
        if (isset($body['ingredients'])) {
            // Delete existing ingredients
            $stmt = $pdo->prepare("DELETE FROM recipe_ingredients WHERE recipe_id = ?");
            $stmt->execute([$recipeId]);
            
            // Insert new ingredients
            if (!empty($body['ingredients'])) {
                $stmt = $pdo->prepare("
                    INSERT INTO recipe_ingredients (
                        recipe_id, name, name_ar, quantity, unit, unit_ar, notes, notes_ar, order_index
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                ");
                
                foreach ($body['ingredients'] as $index => $ingredient) {
                    $stmt->execute([
                        $recipeId,
                        $ingredient['name'],
                        $ingredient['name_ar'] ?? null,
                        $ingredient['quantity'] ?? null,
                        $ingredient['unit'] ?? null,
                        $ingredient['unit_ar'] ?? null,
                        $ingredient['notes'] ?? null,
                        $ingredient['notes_ar'] ?? null,
                        $index
                    ]);
                }
            }
        }
        
        // Log analytics
        $stmt = $pdo->prepare("
            INSERT INTO analytics (entity_type, entity_id, action, user_id, branch_id) 
            VALUES ('recipe', ?, 'edit', ?, ?)
        ");
        $stmt->execute([$recipeId, $user['user_id'], $user['branch_id']]);
        
        $pdo->commit();
        successResponse(['message' => 'Recipe updated successfully']);
        
    } catch (Exception $e) {
        $pdo->rollBack();
        errorResponse('Failed to update recipe: ' . $e->getMessage(), 500);
    }
}

// Delete recipe
if ($_SERVER['REQUEST_METHOD'] === 'DELETE' && isset($_GET['id'])) {
    $user = requireAuth();
    $recipeId = (int)$_GET['id'];
    
    try {
        // Check if recipe exists and user has permission
        $stmt = $pdo->prepare("SELECT author_id, branch_id FROM recipes WHERE id = ? AND is_active = 1");
        $stmt->execute([$recipeId]);
        $recipe = $stmt->fetch();
        
        if (!$recipe) {
            errorResponse('Recipe not found', 404);
        }
        
        if ($user['role'] !== 'admin' && $recipe['author_id'] != $user['user_id']) {
            errorResponse('Access denied', 403);
        }
        
        // Soft delete
        $stmt = $pdo->prepare("UPDATE recipes SET is_active = 0 WHERE id = ?");
        $stmt->execute([$recipeId]);
        
        // Log analytics
        $stmt = $pdo->prepare("
            INSERT INTO analytics (entity_type, entity_id, action, user_id, branch_id) 
            VALUES ('recipe', ?, 'delete', ?, ?)
        ");
        $stmt->execute([$recipeId, $user['user_id'], $user['branch_id']]);
        
        successResponse(['message' => 'Recipe deleted successfully']);
        
    } catch (Exception $e) {
        errorResponse('Failed to delete recipe: ' . $e->getMessage(), 500);
    }
}

errorResponse('Method not allowed', 405);
?>
