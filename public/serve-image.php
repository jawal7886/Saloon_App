<?php
// Simple image server to bypass Apache static file serving issues
$path = $_GET['path'] ?? '';
$filename = $_GET['filename'] ?? '';

if (empty($path) && empty($filename)) {
    http_response_code(404);
    exit('No file specified');
}

// Construct the full path
if ($filename) {
    $fullPath = __DIR__ . '/../storage/app/public/logos/' . $filename;
} else {
    $fullPath = __DIR__ . '/../storage/app/public/' . $path;
}

// Security check - only allow files in storage/app/public
if (!str_starts_with(realpath($fullPath), realpath(__DIR__ . '/../storage/app/public/'))) {
    http_response_code(403);
    exit('Access denied');
}

if (!file_exists($fullPath)) {
    http_response_code(404);
    exit('File not found');
}

// Get file info
$mimeType = mime_content_type($fullPath);
$fileSize = filesize($fullPath);

// Set headers
header('Content-Type: ' . $mimeType);
header('Content-Length: ' . $fileSize);
header('Cache-Control: public, max-age=3600');

// Output the file
readfile($fullPath);
?>












