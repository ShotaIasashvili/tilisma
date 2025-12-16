<?php
require_once __DIR__ . '/../config.php';

$user = requireAuth();

echo json_encode([
    'valid' => true,
    'user' => $user
]);
