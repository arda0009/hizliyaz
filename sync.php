<?php
/**
 * HızlıYaz Çift PC Oda Senkronizasyon Rölesi (Güzel Hosting / PHP)
 * - WebRTC (PeerJS) güvenlik duvarı / CGNAT sebebiyle bağlanamazsa otomatik devreye girer.
 * - Oda dosyaları geçici dizinde 1 saat saklanır; katı girdi doğrulamalıdır.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('X-Content-Type-Options: nosniff');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'GET' && $method !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'method_not_allowed']);
    exit;
}

$storageDir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'ardakaya_hz_rooms';
if (!is_dir($storageDir)) {
    @mkdir($storageDir, 0750, true);
}

// 1 saatten eski oda dosyalarını temizle (max ~%5 ihtimalle veya dosya sayısı yüksekse)
if (is_dir($storageDir) && mt_rand(1, 20) === 1) {
    $now = time();
    foreach (@glob($storageDir . DIRECTORY_SEPARATOR . '*.json') ?: [] as $f) {
        if ($now - @filemtime($f) > 3600) {
            @unlink($f);
        }
    }
}

function sanitize_room(string $raw): string {
    $code = strtoupper(trim($raw));
    $code = preg_replace('/\s+/', '', $code) ?? '';
    if (preg_match('/^\d{3,5}$/', $code)) {
        $code = 'ARDA-' . $code;
    }
    if (!preg_match('/^[A-Z0-9]{2,10}-[A-Z0-9]{2,10}$/', $code)) {
        return '';
    }
    return $code;
}

function room_file(string $dir, string $room): string {
    return $dir . DIRECTORY_SEPARATOR . $room . '.json';
}

if ($method === 'GET') {
    $room = sanitize_room((string)($_GET['room'] ?? ''));
    if ($room === '') {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'invalid_room']);
        exit;
    }
    $file = room_file($storageDir, $room);
    if (!is_file($file)) {
        http_response_code(404);
        echo json_encode(['ok' => false, 'error' => 'room_not_found']);
        exit;
    }
    $raw = @file_get_contents($file);
    $data = json_decode($raw ?: '{}', true);
    if (!is_array($data)) {
        http_response_code(404);
        echo json_encode(['ok' => false, 'error' => 'room_corrupt']);
        exit;
    }
    echo json_encode(['ok' => true, 'state' => $data], JSON_UNESCAPED_UNICODE);
    exit;
}

// POST: create | join | sync
$rawBody = file_get_contents('php://input', false, null, 0, 24576);
if ($rawBody === false || strlen($rawBody) >= 24576) {
    http_response_code(413);
    echo json_encode(['ok' => false, 'error' => 'payload_too_large']);
    exit;
}

$input = json_decode($rawBody, true);
if (!is_array($input)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'invalid_json']);
    exit;
}

$action = (string)($input['action'] ?? '');
$room = sanitize_room((string)($input['room'] ?? ''));
if ($room === '' || !in_array($action, ['create', 'join', 'sync'], true)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'bad_request']);
    exit;
}

$file = room_file($storageDir, $room);
$allowedDiffs = ['kolay', 'orta', 'zor', 'kod'];

if ($action === 'create') {
    $diff = in_array(($input['diff'] ?? 'orta'), $allowedDiffs, true) ? (string)$input['diff'] : 'orta';
    $rawWords = is_array($input['words'] ?? null) ? array_slice($input['words'], 0, 250) : [];
    $words = [];
    foreach ($rawWords as $w) {
        $words[] = mb_substr(trim((string)$w), 0, 64, 'UTF-8');
    }

    $state = [
        'room' => $room,
        'diff' => $diff,
        'words' => $words,
        'matchVersion' => (int)($input['matchVersion'] ?? 1),
        'bJoined' => false,
        'updatedAt' => time(),
        'A' => ['idx' => 0, 'ok' => 0, 'err' => 0, 'wpm' => 0, 'acc' => 100, 'done' => false],
        'B' => ['idx' => 0, 'ok' => 0, 'err' => 0, 'wpm' => 0, 'acc' => 100, 'done' => false],
    ];
    @file_put_contents($file, json_encode($state, JSON_UNESCAPED_UNICODE), LOCK_EX);
    echo json_encode(['ok' => true, 'state' => $state], JSON_UNESCAPED_UNICODE);
    exit;
}

// join or sync requires existing room
if (!is_file($file)) {
    http_response_code(404);
    echo json_encode(['ok' => false, 'error' => 'room_not_found']);
    exit;
}

$fp = @fopen($file, 'c+');
if (!$fp) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'io_error']);
    exit;
}

flock($fp, LOCK_EX);
$contents = stream_get_contents($fp);
$state = json_decode($contents ?: '{}', true);
if (!is_array($state) || !isset($state['room'])) {
    flock($fp, LOCK_UN);
    fclose($fp);
    http_response_code(404);
    echo json_encode(['ok' => false, 'error' => 'room_not_found']);
    exit;
}

if ($action === 'join') {
    $state['bJoined'] = true;
    $state['updatedAt'] = time();
} elseif ($action === 'sync') {
    $role = ($input['from'] ?? '') === 'B' ? 'B' : 'A';
    $type = (string)($input['type'] ?? 'progress');
    if ($type === 'start_match' && $role === 'A') {
        $diff = in_array(($input['diff'] ?? 'orta'), $allowedDiffs, true) ? (string)$input['diff'] : 'orta';
        $rawWords = is_array($input['words'] ?? null) ? array_slice($input['words'], 0, 250) : [];
        $words = [];
        foreach ($rawWords as $w) {
            $words[] = mb_substr(trim((string)$w), 0, 64, 'UTF-8');
        }
        $state['diff'] = $diff;
        $state['words'] = $words;
        $state['matchVersion'] = (int)($state['matchVersion'] ?? 1) + 1;
        $state['A'] = ['idx' => 0, 'ok' => 0, 'err' => 0, 'wpm' => 0, 'acc' => 100, 'done' => false];
        $state['B'] = ['idx' => 0, 'ok' => 0, 'err' => 0, 'wpm' => 0, 'acc' => 100, 'done' => false];
    } elseif ($type === 'progress') {
        $state[$role] = [
            'idx' => max(0, min(500, (int)($input['idx'] ?? 0))),
            'ok' => max(0, min(500, (int)($input['ok'] ?? 0))),
            'err' => max(0, min(500, (int)($input['err'] ?? 0))),
            'wpm' => max(0, min(350, (int)($input['wpm'] ?? 0))),
            'acc' => max(0, min(100, (int)($input['acc'] ?? 100))),
            'done' => (bool)($input['done'] ?? false),
        ];
    }
    $state['updatedAt'] = time();
}

ftruncate($fp, 0);
rewind($fp);
fwrite($fp, json_encode($state, JSON_UNESCAPED_UNICODE));
fflush($fp);
flock($fp, LOCK_UN);
fclose($fp);

echo json_encode(['ok' => true, 'state' => $state], JSON_UNESCAPED_UNICODE);
