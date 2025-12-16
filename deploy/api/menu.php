<?php
require_once __DIR__ . '/config.php';

$pdo = getDB();

try {
    $stmt = $pdo->query("SELECT m.*, c.slug as category_slug, c.name as category_name 
                         FROM menu_items m 
                         LEFT JOIN categories c ON m.category_id = c.id 
                         WHERE m.is_available = 1 
                         ORDER BY c.sort_order, m.name");
    $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Convert numeric strings to proper types
    $items = array_map(function($item) {
        $item['id'] = (int)$item['id'];
        $item['category_id'] = $item['category_id'] ? (int)$item['category_id'] : null;
        $item['price'] = (float)$item['price'];
        $item['is_available'] = (bool)$item['is_available'];
        return $item;
    }, $items);
    
    echo json_encode($items);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch menu']);
}
