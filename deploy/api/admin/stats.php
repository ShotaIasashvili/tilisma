<?php
require_once __DIR__ . '/../config.php';

requireAuth();
$pdo = getDB();

try {
    // Get counts
    $menuCount = $pdo->query("SELECT COUNT(*) FROM menu_items")->fetchColumn();
    $categoryCount = $pdo->query("SELECT COUNT(*) FROM categories")->fetchColumn();
    $orderCount = $pdo->query("SELECT COUNT(*) FROM orders")->fetchColumn();
    $pendingOrders = $pdo->query("SELECT COUNT(*) FROM orders WHERE status = 'pending'")->fetchColumn();
    
    // Today's orders
    $todayOrders = $pdo->query("SELECT COUNT(*) FROM orders WHERE DATE(created_at) = CURDATE()")->fetchColumn();
    $todayRevenue = $pdo->query("SELECT COALESCE(SUM(total), 0) FROM orders WHERE DATE(created_at) = CURDATE() AND status != 'cancelled'")->fetchColumn();
    
    echo json_encode([
        'menuItems' => (int)$menuCount,
        'categories' => (int)$categoryCount,
        'totalOrders' => (int)$orderCount,
        'pendingOrders' => (int)$pendingOrders,
        'todayOrders' => (int)$todayOrders,
        'todayRevenue' => (float)$todayRevenue
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error']);
}
