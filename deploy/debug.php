<?php
header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html>
<head>
    <title>Tilisma Debug</title>
    <style>
        body { font-family: monospace; background: #1a1a2e; color: #eee; padding: 2rem; }
        .ok { color: #00ff00; }
        .error { color: #ff4444; }
        .warn { color: #ffaa00; }
        pre { background: #16213e; padding: 1rem; border-radius: 8px; overflow-x: auto; }
        a { color: #4da6ff; }
    </style>
</head>
<body>
<h1>🔧 Tilisma Deployment Debugger</h1>
<pre>
<?php
echo "Server Time: " . date('Y-m-d H:i:s') . "\n";
echo "Document Root: " . $_SERVER['DOCUMENT_ROOT'] . "\n";
echo "Current Script: " . __FILE__ . "\n\n";

// Check assets
echo "=== ASSETS CHECK ===\n";
$assetsPath = __DIR__ . '/assets';
if (is_dir($assetsPath)) {
    echo "<span class='ok'>[OK]</span> Assets folder found.\n";
    $files = scandir($assetsPath);
    echo "Files:\n";
    foreach ($files as $file) {
        if ($file != '.' && $file != '..') {
            $fullPath = $assetsPath . '/' . $file;
            $size = filesize($fullPath);
            $readable = is_readable($fullPath) ? 'readable' : 'NOT READABLE';
            echo "  - $file ($size bytes, $readable)\n";
        }
    }
} else {
    echo "<span class='error'>[ERROR]</span> Assets folder MISSING!\n";
}

echo "\n=== INDEX.HTML CHECK ===\n";
if (file_exists(__DIR__ . '/index.html')) {
    echo "<span class='ok'>[OK]</span> index.html found.\n";
    
    // Check what files it references
    $html = file_get_contents(__DIR__ . '/index.html');
    preg_match('/src=["\']([^"\']+\.js)["\']/', $html, $jsMatch);
    preg_match('/href=["\']([^"\']+\.css)["\']/', $html, $cssMatch);
    
    if ($jsMatch) {
        echo "  JS referenced: " . $jsMatch[1] . "\n";
        // Check if that exact file exists
        $jsPath = __DIR__ . '/' . ltrim(str_replace('./', '', $jsMatch[1]), '/');
        if (file_exists($jsPath)) {
            echo "  <span class='ok'>[OK]</span> JS file exists at: $jsPath\n";
        } else {
            echo "  <span class='error'>[ERROR]</span> JS file NOT FOUND at: $jsPath\n";
        }
    }
    if ($cssMatch) {
        echo "  CSS referenced: " . $cssMatch[1] . "\n";
    }
} else {
    echo "<span class='error'>[ERROR]</span> index.html MISSING!\n";
}

echo "\n=== .HTACCESS CHECK ===\n";
if (file_exists(__DIR__ . '/.htaccess')) {
    echo "<span class='ok'>[OK]</span> .htaccess found (" . filesize(__DIR__ . '/.htaccess') . " bytes)\n";
} else {
    echo "<span class='warn'>[WARN]</span> .htaccess missing\n";
}

echo "\n=== DIRECT FILE TEST ===\n";
$testJs = '/assets/index-NM8xplvr.js';
$testCss = '/assets/index-D9JR0drX.css';
echo "Try accessing these URLs directly:\n";
echo "  <a href='$testJs' target='_blank'>$testJs</a>\n";
echo "  <a href='$testCss' target='_blank'>$testCss</a>\n";
echo "\nIf clicking the JS link shows HTML code (not JavaScript), your server is misconfigured.\n";
echo "If it shows actual JavaScript code or downloads, the file is accessible.\n";
?>
</pre>

<h2>🧪 Direct Test Links</h2>
<p>Click these to test if files are accessible:</p>
<ul>
    <li><a href="./assets/index-NM8xplvr.js" target="_blank">Test JS File (should show JavaScript code)</a></li>
    <li><a href="./assets/index-D9JR0drX.css" target="_blank">Test CSS File (should show CSS code)</a></li>
</ul>

<p><strong>Expected:</strong> If you click the JS link and see actual JavaScript code (starts with something like <code>import</code> or <code>const</code> or minified code), the files are working.</p>
<p><strong>Problem:</strong> If you see HTML (your website homepage HTML), the server is incorrectly redirecting asset requests.</p>

</body>
</html>
