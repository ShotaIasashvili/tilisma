<?php
require_once __DIR__ . '/../config.php';

requireAuth();
$pdo = getDB();
$method = $_SERVER['REQUEST_METHOD'];
$body = getJsonBody();

// Get ID from URL if present
$id = null;
if (isset($_GET['id'])) {
    $id = (int)$_GET['id'];
}

try {
    switch ($method) {
        case 'GET':
            $stmt = $pdo->query("SELECT m.*, c.slug as category_slug, c.name as category_name 
                                 FROM menu_items m 
                                 LEFT JOIN categories c ON m.category_id = c.id 
                                 ORDER BY c.sort_order, m.name");
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            $items = array_map(function($item) {
                $item['id'] = (int)$item['id'];
                $item['category_id'] = $item['category_id'] ? (int)$item['category_id'] : null;
                $item['price'] = (float)$item['price'];
                $item['is_available'] = (bool)$item['is_available'];
                return $item;
            }, $items);
            
            echo json_encode($items);
            break;
            
        case 'POST':
            $stmt = $pdo->prepare("INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image, is_available) 
                                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([
                $body['category_id'] ?? null,
                $body['name'],
                $body['name_en'] ?? '',
                $body['name_ka'] ?? '',
                $body['description'] ?? '',
                $body['description_en'] ?? '',
                $body['description_ka'] ?? '',
                $body['weight'] ?? '',
                $body['price'],
                $body['allergens'] ?? '',
                $body['image'] ?? '',
                $body['is_available'] ?? true
            ]);
            
            $newId = $pdo->lastInsertId();
            $stmt = $pdo->prepare("SELECT m.*, c.slug as category_slug FROM menu_items m LEFT JOIN categories c ON m.category_id = c.id WHERE m.id = ?");
            $stmt->execute([$newId]);
            $item = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode($item);
            break;
            
        case 'PUT':
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'ID required']);
                exit();
            }
            
            $stmt = $pdo->prepare("UPDATE menu_items SET category_id = ?, name = ?, name_en = ?, name_ka = ?, description = ?, description_en = ?, description_ka = ?, weight = ?, price = ?, allergens = ?, image = ?, is_available = ? WHERE id = ?");
            $stmt->execute([
                $body['category_id'] ?? null,
                $body['name'],
                $body['name_en'] ?? '',
                $body['name_ka'] ?? '',
                $body['description'] ?? '',
                $body['description_en'] ?? '',
                $body['description_ka'] ?? '',
                $body['weight'] ?? '',
                $body['price'],
                $body['allergens'] ?? '',
                $body['image'] ?? '',
                $body['is_available'] ?? true,
                $id
            ]);
            
            $stmt = $pdo->prepare("SELECT m.*, c.slug as category_slug FROM menu_items m LEFT JOIN categories c ON m.category_id = c.id WHERE m.id = ?");
            $stmt->execute([$id]);
            $item = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode($item);
            break;
            
        case 'DELETE':
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'ID required']);
                exit();
            }
            
            $stmt = $pdo->prepare("DELETE FROM menu_items WHERE id = ?");
            $stmt->execute([$id]);
            
            echo json_encode(['success' => true]);
            break;
            
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
}
