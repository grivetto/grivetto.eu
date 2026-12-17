<?php
// Blocca l'accesso diretto via HTTP
if (basename($_SERVER['PHP_SELF']) === 'config.php') {
    http_response_code(403);
    exit('Forbidden');
}

date_default_timezone_set('Europe/Rome');

// =========================================================================
// CONFIGURAZIONE MENÙ QR - grivetto.eu/menu
// =========================================================================
// Per cambiare il PIN in futuro:
// Calcola sha256(MENU_PIN_SALT . NUOVO_PIN) e sostituisci MENU_PIN_HASH,
// oppure imposta temporaneamente una stringa non vuota in MENU_PIN_OVERRIDE.
define('MENU_PUBLIC_URL', 'https://www.grivetto.eu/menu/');
define('MENU_PIN_SALT', 'grivetto_menu_2026_s9x4k');
define('MENU_PIN_HASH', 'd9f20eb42691529b1b60148b23cb98faaa58f40071082dd69ed4bf19d599da66');
define('MENU_PIN_OVERRIDE', ''); // Lascia vuoto per usare MENU_PIN_HASH

define('MENU_COOKIE_NAME', 'grivetto_menu_admin');
define('MENU_COOKIE_SECRET', '2e1451f6f78cf134b2f19c462623c9bf2111943b3a0baf4fdea900f4c6efbc22');
define('MENU_COOKIE_TTL', 60 * 60 * 24 * 30); // 30 giorni

define('MENU_UPLOADS_DIR', __DIR__ . '/uploads');
define('MENU_DATA_FILE', MENU_UPLOADS_DIR . '/menu.json');
define('MENU_RATELIMIT_FILE', MENU_UPLOADS_DIR . '/.ratelimit.json');
define('MENU_MAX_FILE_BYTES', 12 * 1024 * 1024); // 12 MB
define('MENU_MAX_PAGES', 12);

// Assicura che la cartella uploads esista
function menu_ensure_uploads_dir() {
    if (!is_dir(MENU_UPLOADS_DIR)) {
        @mkdir(MENU_UPLOADS_DIR, 0755, true);
    }
}

// Verifica HTTPS (compatibile con proxy/Cloudflare/Aruba)
function menu_is_https() {
    if (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') {
        return true;
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower($_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https') {
        return true;
    }
    return false;
}

// Verifica PIN
function menu_verify_pin($pin) {
    $pin = trim((string)$pin);
    if ($pin === '') {
        return false;
    }
    if (MENU_PIN_OVERRIDE !== '') {
        return hash_equals(MENU_PIN_OVERRIDE, $pin);
    }
    $computed = hash('sha256', MENU_PIN_SALT . $pin);
    return hash_equals(MENU_PIN_HASH, $computed);
}

// Genera e verifica cookie firmato HMAC
function menu_sign_token($expires) {
    $payload = 'admin|' . $expires . '|' . substr(MENU_PIN_HASH, 0, 12);
    $sig = hash_hmac('sha256', $payload, MENU_COOKIE_SECRET);
    return base64_encode($payload . '|' . $sig);
}

function menu_set_auth_cookie() {
    $expires = time() + MENU_COOKIE_TTL;
    $token = menu_sign_token($expires);
    $secure = menu_is_https();
    if (PHP_VERSION_ID >= 70300) {
        setcookie(MENU_COOKIE_NAME, $token, array(
            'expires' => $expires,
            'path' => '/',
            'secure' => $secure,
            'httponly' => true,
            'samesite' => 'Lax',
        ));
    } else {
        setcookie(MENU_COOKIE_NAME, $token, $expires, '/; samesite=Lax', '', $secure, true);
    }
}

function menu_clear_auth_cookie() {
    $secure = menu_is_https();
    if (PHP_VERSION_ID >= 70300) {
        setcookie(MENU_COOKIE_NAME, '', array(
            'expires' => time() - 3600,
            'path' => '/',
            'secure' => $secure,
            'httponly' => true,
            'samesite' => 'Lax',
        ));
    } else {
        setcookie(MENU_COOKIE_NAME, '', time() - 3600, '/', '', $secure, true);
    }
}

function menu_is_authenticated() {
    if (empty($_COOKIE[MENU_COOKIE_NAME])) {
        return false;
    }
    $raw = base64_decode((string)$_COOKIE[MENU_COOKIE_NAME], true);
    if ($raw === false) {
        return false;
    }
    $parts = explode('|', $raw);
    if (count($parts) !== 4) {
        return false;
    }
    list($role, $expires, $pinPrefix, $sig) = $parts;
    if ($role !== 'admin' || !ctype_digit($expires)) {
        return false;
    }
    if ((int)$expires < time()) {
        return false;
    }
    if (!hash_equals(substr(MENU_PIN_HASH, 0, 12), $pinPrefix)) {
        return false;
    }
    $expected = hash_hmac('sha256', $role . '|' . $expires . '|' . $pinPrefix, MENU_COOKIE_SECRET);
    return hash_equals($expected, $sig);
}

// Rate limit semplice per prevenire tentativi brute-force sul PIN (max 10 tentativi / 10 min per IP)
function menu_client_ip_hash() {
    $ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'unknown';
    return hash('sha256', $ip . MENU_PIN_SALT);
}

function menu_rate_limit_check() {
    menu_ensure_uploads_dir();
    if (!is_file(MENU_RATELIMIT_FILE)) {
        return array('allowed' => true, 'retry_after' => 0);
    }
    $raw = @file_get_contents(MENU_RATELIMIT_FILE);
    $data = json_decode((string)$raw, true);
    if (!is_array($data)) {
        return array('allowed' => true, 'retry_after' => 0);
    }
    $key = menu_client_ip_hash();
    $now = time();
    $window = 600;
    $attempts = isset($data[$key]) && is_array($data[$key]) ? $data[$key] : array();
    $recent = array();
    foreach ($attempts as $ts) {
        if ($now - (int)$ts < $window) {
            $recent[] = (int)$ts;
        }
    }
    if (count($recent) >= 10) {
        $oldest = min($recent);
        return array('allowed' => false, 'retry_after' => max(1, $window - ($now - $oldest)));
    }
    return array('allowed' => true, 'retry_after' => 0);
}

function menu_rate_limit_record_failure() {
    menu_ensure_uploads_dir();
    $data = array();
    if (is_file(MENU_RATELIMIT_FILE)) {
        $decoded = json_decode((string)@file_get_contents(MENU_RATELIMIT_FILE), true);
        if (is_array($decoded)) {
            $data = $decoded;
        }
    }
    $key = menu_client_ip_hash();
    $now = time();
    $window = 600;
    // Pulisce voci vecchie
    foreach ($data as $k => $list) {
        if (!is_array($list)) {
            unset($data[$k]);
            continue;
        }
        $filtered = array();
        foreach ($list as $ts) {
            if ($now - (int)$ts < $window) {
                $filtered[] = (int)$ts;
            }
        }
        if (empty($filtered)) {
            unset($data[$k]);
        } else {
            $data[$k] = $filtered;
        }
    }
    if (!isset($data[$key])) {
        $data[$key] = array();
    }
    $data[$key][] = $now;
    @file_put_contents(MENU_RATELIMIT_FILE, json_encode($data), LOCK_EX);
}

function menu_rate_limit_clear() {
    if (!is_file(MENU_RATELIMIT_FILE)) {
        return;
    }
    $decoded = json_decode((string)@file_get_contents(MENU_RATELIMIT_FILE), true);
    if (!is_array($decoded)) {
        return;
    }
    $key = menu_client_ip_hash();
    if (isset($decoded[$key])) {
        unset($decoded[$key]);
        @file_put_contents(MENU_RATELIMIT_FILE, json_encode($decoded), LOCK_EX);
    }
}

// Lettura e salvataggio metadati menù
function menu_default_data() {
    return array(
        'title' => 'Il Nostro Menù',
        'subtitle' => 'Menù del Giorno',
        'updated_at' => 0,
        'pages' => array(),
    );
}

function menu_load_data() {
    menu_ensure_uploads_dir();
    $defaults = menu_default_data();
    if (!is_file(MENU_DATA_FILE)) {
        return $defaults;
    }
    $raw = @file_get_contents(MENU_DATA_FILE);
    $decoded = json_decode((string)$raw, true);
    if (!is_array($decoded)) {
        return $defaults;
    }
    $data = array_merge($defaults, $decoded);
    // Filtra eventuali file mancanti su disco
    $validPages = array();
    if (isset($data['pages']) && is_array($data['pages'])) {
        foreach ($data['pages'] as $page) {
            if (!is_array($page) || empty($page['file'])) {
                continue;
            }
            $basename = basename($page['file']);
            if (is_file(MENU_UPLOADS_DIR . '/' . $basename)) {
                $page['file'] = $basename;
                $validPages[] = $page;
            }
        }
    }
    $data['pages'] = $validPages;
    return $data;
}

function menu_save_data($data) {
    menu_ensure_uploads_dir();
    $json = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    return @file_put_contents(MENU_DATA_FILE, $json, LOCK_EX) !== false;
}

function menu_format_updated_it($timestamp) {
    $ts = (int)$timestamp;
    if ($ts <= 0) {
        return '';
    }
    $today = date('Y-m-d');
    $yesterday = date('Y-m-d', strtotime('-1 day'));
    $day = date('Y-m-d', $ts);
    $time = date('H:i', $ts);
    if ($day === $today) {
        return 'Aggiornato oggi alle ' . $time;
    }
    if ($day === $yesterday) {
        return 'Aggiornato ieri alle ' . $time;
    }
    return 'Aggiornato il ' . date('d/m/Y', $ts) . ' alle ' . $time;
}

function menu_esc($str) {
    return htmlspecialchars((string)$str, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}
