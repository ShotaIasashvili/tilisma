<?php
// Test file to debug API issues
// DELETE THIS FILE AFTER TESTING!

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$results = [];

// Test 1: PHP Version
$results['php_version'] = PHP_VERSION;

// Test 2: Database connection
try {
    $pdo = new PDO(
        "mysql:host=localhost;dbname=REDACTED_DB_USER;charset=utf8mb4",
        "REDACTED_DB_USER",
        "REDACTED_DB_PASS",
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
    $results['database'] = 'Connected OK';
    
    // Test 3: Check tables
    $tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);
    $results['tables'] = $tables;
    
    // Test 4: Check admin users
    $stmt = $pdo->query("SELECT id, username, LEFT(password, 20) as password_start FROM admin_users");
    $results['admin_users'] = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Test 5: Check menu items count
    $count = $pdo->query("SELECT COUNT(*) FROM menu_items")->fetchColumn();
    $results['menu_items_count'] = (int)$count;
    
    // Test 6: Check categories count
    $count = $pdo->query("SELECT COUNT(*) FROM categories")->fetchColumn();
    $results['categories_count'] = (int)$count;
    
} catch (PDOException $e) {
    $results['database'] = 'ERROR: ' . $e->getMessage();
}

// Test 7: Check if password_hash works
$results['password_test'] = password_hash('test', PASSWORD_BCRYPT);

// Test 8: Check file paths
$results['current_dir'] = __DIR__;
$results['config_exists'] = file_exists(__DIR__ . '/config.php');

echo json_encode($results, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
