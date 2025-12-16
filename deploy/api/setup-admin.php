<?php
// Run this ONCE to create admin user with correct password
require_once __DIR__ . '/config.php';

$pdo = getDB();

$username = 'admin';
$password = 'tilisma2024';
$hash = password_hash($password, PASSWORD_BCRYPT);

try {
    // Check if admin exists
    $stmt = $pdo->prepare("SELECT id FROM admin_users WHERE username = ?");
    $stmt->execute([$username]);
    $exists = $stmt->fetch();
    
    if ($exists) {
        // Update password
        $stmt = $pdo->prepare("UPDATE admin_users SET password = ? WHERE username = ?");
        $stmt->execute([$hash, $username]);
        echo "Admin password updated!\n";
    } else {
        // Insert new admin
        $stmt = $pdo->prepare("INSERT INTO admin_users (username, password) VALUES (?, ?)");
        $stmt->execute([$username, $hash]);
        echo "Admin user created!\n";
    }
    
    echo "\nLogin credentials:\n";
    echo "Username: $username\n";
    echo "Password: $password\n";
    echo "\nPassword hash: $hash\n";
    echo "\nDelete this file after running!\n";
    
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
