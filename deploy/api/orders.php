<?php
require_once __DIR__ . '/config.php';

$pdo = getDB();
$method = $_SERVER['REQUEST_METHOD'];
$body = getJsonBody();

if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

try {
    $stmt = $pdo->prepare("INSERT INTO orders (items, total, customer_name, customer_phone, order_type, notes) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([
        json_encode($body['items']),
        $body['total'],
        $body['customer_name'] ?? '',
        $body['customer_phone'] ?? '',
        $body['order_type'] ?? 'whatsapp',
        $body['notes'] ?? ''
    ]);
    
    $newId = $pdo->lastInsertId();
    
    echo json_encode([
        'success' => true,
        'orderId' => (int)$newId
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to create order']);
}
