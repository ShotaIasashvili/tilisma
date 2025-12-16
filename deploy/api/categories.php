<?php
require_once __DIR__ . '/config.php';

$pdo = getDB();

try {
    $stmt = $pdo->query("SELECT * FROM categories ORDER BY sort_order");
    $categories = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    $categories = array_map(function($cat) {
        $cat['id'] = (int)$cat['id'];
        $cat['sort_order'] = (int)$cat['sort_order'];
        return $cat;
    }, $categories);
    
    echo json_encode($categories);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch categories']);
}
