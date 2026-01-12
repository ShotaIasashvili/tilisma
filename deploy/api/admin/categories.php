<?php
require_once __DIR__ . '/../config.php';

requireAuth();
$pdo = getDB();
$method = $_SERVER['REQUEST_METHOD'];
$body = getJsonBody();

$id = isset($_GET['id']) ? (int)$_GET['id'] : null;

try {
    switch ($method) {
        case 'GET':
            $stmt = $pdo->query("SELECT * FROM categories ORDER BY sort_order");
            $categories = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            $categories = array_map(function($cat) {
                $cat['id'] = (int)$cat['id'];
                $cat['sort_order'] = (int)$cat['sort_order'];
                return $cat;
            }, $categories);
            
            echo json_encode($categories);
            break;
            
        case 'POST':
            $slug = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $body['name']));
            
            $stmt = $pdo->prepare("INSERT INTO categories (name, name_en, name_ka, slug, sort_order) VALUES (?, ?, ?, ?, ?)");
            $stmt->execute([
                $body['name'],
                $body['name_en'] ?? '',
                $body['name_ka'] ?? '',
                $slug,
                $body['sort_order'] ?? 0
            ]);
            
            $newId = $pdo->lastInsertId();
            $stmt = $pdo->prepare("SELECT * FROM categories WHERE id = ?");
            $stmt->execute([$newId]);
            $category = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode($category);
            break;
            
        case 'PUT':
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'ID required']);
                exit();
            }
            
            $slug = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $body['name']));
            
            $stmt = $pdo->prepare("UPDATE categories SET name = ?, name_en = ?, name_ka = ?, slug = ?, sort_order = ? WHERE id = ?");
            $stmt->execute([
                $body['name'],
                $body['name_en'] ?? '',
                $body['name_ka'] ?? '',
                $slug,
                $body['sort_order'] ?? 0,
                $id
            ]);
            
            $stmt = $pdo->prepare("SELECT * FROM categories WHERE id = ?");
            $stmt->execute([$id]);
            $category = $stmt->fetch(PDO::FETCH_ASSOC);
            
            echo json_encode($category);
            break;
            
        case 'DELETE':
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'ID required']);
                exit();
            }
            
            $stmt = $pdo->prepare("DELETE FROM categories WHERE id = ?");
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
