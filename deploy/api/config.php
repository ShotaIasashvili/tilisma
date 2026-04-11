<?php
// Load .env file from this directory (api/.env)
$envFile = __DIR__ . '/.env';
if (file_exists($envFile)) {
    $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#') continue;
        if (strpos($line, '=') !== false) {
            [$key, $val] = explode('=', $line, 2);
            $key = trim($key);
            $val = trim($val);
            if (!empty($key)) putenv("$key=$val");
        }
    }
}

// Database Configuration – values come from api/.env
define('DB_HOST',   getenv('DB_HOST')   ?: 'localhost');
define('DB_USER',   getenv('DB_USER')   ?: '');
define('DB_PASS',   getenv('DB_PASS')   ?: '');
define('DB_NAME',   getenv('DB_NAME')   ?: '');
define('JWT_SECRET', getenv('JWT_SECRET') ?: 'change-this-secret');

// CORS Headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

function respondJson($payload, $status = 200) {
    http_response_code((int)$status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit();
}

// Database connection
function getDB() {
    try {
        $pdo = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
            DB_USER,
            DB_PASS,
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
        );
        return $pdo;
    } catch (PDOException $e) {
        respondJson(['error' => 'Database connection failed'], 500);
    }
}

function base64UrlEncode($value) {
    return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
}

function base64UrlDecode($value) {
    $remainder = strlen($value) % 4;
    if ($remainder > 0) {
        $value .= str_repeat('=', 4 - $remainder);
    }

    $decoded = base64_decode(strtr($value, '-_', '+/'), true);
    return $decoded === false ? '' : $decoded;
}

// Simple JWT functions
function createToken($payload) {
    $header = base64UrlEncode(json_encode(['typ' => 'JWT', 'alg' => 'HS256']));
    $payload['exp'] = time() + (24 * 60 * 60); // 24 hours
    $payload = base64UrlEncode(json_encode($payload));
    $signature = base64UrlEncode(hash_hmac('sha256', "$header.$payload", JWT_SECRET, true));
    return "$header.$payload.$signature";
}

function verifyToken($token) {
    $parts = explode('.', $token);
    if (count($parts) !== 3) return false;
    
    list($header, $payload, $signature) = $parts;
    $validSignature = base64UrlEncode(hash_hmac('sha256', "$header.$payload", JWT_SECRET, true));
    
    if (!hash_equals($validSignature, $signature)) return false;
    
    $data = json_decode(base64UrlDecode($payload), true);
    if (!is_array($data) || !isset($data['exp']) || (int)$data['exp'] < time()) return false;
    
    return $data;
}

function getAuthorizationHeader() {
    if (!empty($_SERVER['HTTP_AUTHORIZATION'])) {
        return trim($_SERVER['HTTP_AUTHORIZATION']);
    }

    if (!empty($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        return trim($_SERVER['REDIRECT_HTTP_AUTHORIZATION']);
    }

    if (function_exists('getallheaders')) {
        foreach (getallheaders() as $name => $value) {
            if (strcasecmp($name, 'Authorization') === 0) {
                return trim($value);
            }
        }
    }

    if (function_exists('apache_request_headers')) {
        foreach (apache_request_headers() as $name => $value) {
            if (strcasecmp($name, 'Authorization') === 0) {
                return trim($value);
            }
        }
    }

    return '';
}

function getAuthUser() {
    $auth = getAuthorizationHeader();
    
    if (!preg_match('/Bearer\s+(.*)$/i', $auth, $matches)) {
        return false;
    }
    
    return verifyToken($matches[1]);
}

function requireAuth() {
    $user = getAuthUser();
    if (!$user) {
        respondJson(['error' => 'Unauthorized'], 401);
    }
    return $user;
}

// Password functions
function hashPassword($password) {
    return password_hash($password, PASSWORD_BCRYPT);
}

function verifyPassword($password, $hash) {
    return password_verify($password, $hash);
}

// Get JSON body
function getJsonBody() {
    $rawBody = file_get_contents('php://input');

    if ($rawBody === false || trim($rawBody) === '') {
        return [];
    }

    $decoded = json_decode($rawBody, true);
    return is_array($decoded) ? $decoded : [];
}

function sanitizeSlug($value) {
    $value = trim((string)$value);
    if ($value === '') {
        return '';
    }

    $transliterated = function_exists('iconv') ? iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $value) : $value;
    if ($transliterated === false || $transliterated === null) {
        $transliterated = $value;
    }

    $slug = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $transliterated));
    $slug = trim($slug, '-');

    return preg_replace('/-+/', '-', $slug) ?: '';
}
