<?php
require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

function api_json($payload, $status = 200) {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function api_require_auth() {
    if (!menu_is_authenticated()) {
        api_json(array('ok' => false, 'error' => 'Sessione scaduta. Inserisci di nuovo il PIN.'), 401);
    }
    // Protezione CSRF leggera per richieste POST
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $hdr = isset($_SERVER['HTTP_X_REQUESTED_WITH']) ? $_SERVER['HTTP_X_REQUESTED_WITH'] : '';
        if ($hdr !== 'MenuAdmin') {
            api_json(array('ok' => false, 'error' => 'Richiesta non valida.'), 403);
        }
    }
}

function api_menu_payload() {
    $data = menu_load_data();
    $data['updated_label'] = menu_format_updated_it($data['updated_at']);
    $data['public_url'] = MENU_PUBLIC_URL;
    return $data;
}

function api_delete_file_safe($filename) {
    $base = basename((string)$filename);
    if ($base === '' || $base === '.' || $base === '..') {
        return;
    }
    $path = MENU_UPLOADS_DIR . '/' . $base;
    if (is_file($path)) {
        @unlink($path);
    }
}

$action = isset($_REQUEST['action']) ? trim((string)$_REQUEST['action']) : '';

// 1. STATUS
if ($action === 'status') {
    $authed = menu_is_authenticated();
    if (!$authed) {
        api_json(array('ok' => true, 'authenticated' => false));
    }
    api_json(array(
        'ok' => true,
        'authenticated' => true,
        'menu' => api_menu_payload(),
    ));
}

// 2. LOGIN
if ($action === 'login' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $rl = menu_rate_limit_check();
    if (!$rl['allowed']) {
        $mins = (int)ceil($rl['retry_after'] / 60);
        api_json(array(
            'ok' => false,
            'error' => 'Troppi tentativi errati. Riprova tra ' . $mins . ' min.',
        ), 429);
    }

    $pin = '';
    if (isset($_POST['pin'])) {
        $pin = (string)$_POST['pin'];
    } else {
        $rawBody = json_decode((string)file_get_contents('php://input'), true);
        if (is_array($rawBody) && isset($rawBody['pin'])) {
            $pin = (string)$rawBody['pin'];
        }
    }

    if (!menu_verify_pin($pin)) {
        menu_rate_limit_record_failure();
        usleep(350000);
        api_json(array('ok' => false, 'error' => 'PIN non corretto.'), 401);
    }

    menu_rate_limit_clear();
    menu_set_auth_cookie();
    api_json(array(
        'ok' => true,
        'authenticated' => true,
        'menu' => api_menu_payload(),
    ));
}

// 3. LOGOUT
if ($action === 'logout' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    menu_clear_auth_cookie();
    api_json(array('ok' => true, 'authenticated' => false));
}

// Tutte le altre azioni richiedono autenticazione
api_require_auth();

// 4. UPLOAD FOTO MENÙ (replace o append)
if ($action === 'upload' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    menu_ensure_uploads_dir();
    if (!is_writable(MENU_UPLOADS_DIR)) {
        api_json(array('ok' => false, 'error' => 'La cartella uploads sul server non è scrivibile.'), 500);
    }

    $mode = isset($_POST['mode']) && $_POST['mode'] === 'append' ? 'append' : 'replace';

    if (empty($_FILES['files'])) {
        api_json(array('ok' => false, 'error' => 'Nessuna immagine ricevuta.'), 400);
    }

    // Normalizza array $_FILES['files'] (singolo o multiplo)
    $rawFiles = $_FILES['files'];
    $filesList = array();
    if (is_array($rawFiles['name'])) {
        $count = count($rawFiles['name']);
        for ($i = 0; $i < $count; $i++) {
            $filesList[] = array(
                'name' => $rawFiles['name'][$i],
                'tmp_name' => $rawFiles['tmp_name'][$i],
                'error' => $rawFiles['error'][$i],
                'size' => $rawFiles['size'][$i],
            );
        }
    } else {
        $filesList[] = $rawFiles;
    }

    $data = menu_load_data();
    $allowedMimeToExt = array(
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp',
    );

    $existingCount = ($mode === 'append') ? count($data['pages']) : 0;
    if ($existingCount + count($filesList) > MENU_MAX_PAGES) {
        api_json(array(
            'ok' => false,
            'error' => 'Massimo ' . MENU_MAX_PAGES . ' pagine consentite nel menù.',
        ), 400);
    }

    $savedNewPages = array();
    $now = time();

    foreach ($filesList as $idx => $file) {
        if ($file['error'] !== UPLOAD_ERR_OK) {
            foreach ($savedNewPages as $p) {
                api_delete_file_safe($p['file']);
            }
            api_json(array('ok' => false, 'error' => 'Errore nel caricamento del file (codice ' . (int)$file['error'] . ').'), 400);
        }
        if ($file['size'] <= 0 || $file['size'] > MENU_MAX_FILE_BYTES) {
            foreach ($savedNewPages as $p) {
                api_delete_file_safe($p['file']);
            }
            api_json(array('ok' => false, 'error' => 'Immagine troppo grande (massimo 12 MB).'), 400);
        }

        $imgInfo = @getimagesize($file['tmp_name']);
        if ($imgInfo === false || empty($imgInfo['mime']) || !isset($allowedMimeToExt[$imgInfo['mime']])) {
            foreach ($savedNewPages as $p) {
                api_delete_file_safe($p['file']);
            }
            api_json(array('ok' => false, 'error' => 'Formato non supportato. Carica una foto JPG, PNG o WebP.'), 400);
        }

        $ext = $allowedMimeToExt[$imgInfo['mime']];
        $rand = bin2hex(random_bytes(4));
        $filename = 'menu_' . $now . '_' . $idx . '_' . $rand . '.' . $ext;
        $dest = MENU_UPLOADS_DIR . '/' . $filename;

        if (!move_uploaded_file($file['tmp_name'], $dest)) {
            foreach ($savedNewPages as $p) {
                api_delete_file_safe($p['file']);
            }
            api_json(array('ok' => false, 'error' => 'Impossibile salvare la foto sul server.'), 500);
        }
        @chmod($dest, 0644);

        $savedNewPages[] = array(
            'id' => $rand . '_' . $now . '_' . $idx,
            'file' => $filename,
            'width' => (int)$imgInfo[0],
            'height' => (int)$imgInfo[1],
            'size' => (int)filesize($dest),
            'uploaded_at' => $now,
        );
    }

    if ($mode === 'replace') {
        $oldPages = $data['pages'];
        $data['pages'] = $savedNewPages;
        foreach ($oldPages as $old) {
            if (!empty($old['file'])) {
                api_delete_file_safe($old['file']);
            }
        }
    } else {
        foreach ($savedNewPages as $np) {
            $data['pages'][] = $np;
        }
    }

    $data['updated_at'] = $now;
    if (!menu_save_data($data)) {
        api_json(array('ok' => false, 'error' => 'Errore nel salvataggio dei dati del menù.'), 500);
    }

    api_json(array(
        'ok' => true,
        'message' => ($mode === 'replace') ? 'Menù aggiornato su tutti i tavoli!' : 'Pagina aggiunta al menù!',
        'menu' => api_menu_payload(),
    ));
}

// 5. ELIMINA SINGOLA PAGINA
if ($action === 'delete_page' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = json_decode((string)file_get_contents('php://input'), true);
    $pageId = is_array($body) && isset($body['id']) ? (string)$body['id'] : (isset($_POST['id']) ? (string)$_POST['id'] : '');

    $data = menu_load_data();
    $remaining = array();
    $deleted = false;
    foreach ($data['pages'] as $p) {
        if (isset($p['id']) && $p['id'] === $pageId) {
            api_delete_file_safe($p['file']);
            $deleted = true;
        } else {
            $remaining[] = $p;
        }
    }

    if (!$deleted) {
        api_json(array('ok' => false, 'error' => 'Pagina non trovata.'), 404);
    }

    $data['pages'] = $remaining;
    $data['updated_at'] = time();
    menu_save_data($data);

    api_json(array('ok' => true, 'menu' => api_menu_payload()));
}

// 6. RIORDINA PAGINE
if ($action === 'reorder' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = json_decode((string)file_get_contents('php://input'), true);
    $order = is_array($body) && isset($body['order']) && is_array($body['order']) ? $body['order'] : array();

    $data = menu_load_data();
    $byId = array();
    foreach ($data['pages'] as $p) {
        $byId[$p['id']] = $p;
    }

    $reordered = array();
    foreach ($order as $id) {
        $id = (string)$id;
        if (isset($byId[$id])) {
            $reordered[] = $byId[$id];
            unset($byId[$id]);
        }
    }
    foreach ($byId as $p) {
        $reordered[] = $p;
    }

    $data['pages'] = $reordered;
    $data['updated_at'] = time();
    menu_save_data($data);

    api_json(array('ok' => true, 'menu' => api_menu_payload()));
}

// 7. SVUOTA TUTTE LE FOTO
if ($action === 'clear_all' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = menu_load_data();
    foreach ($data['pages'] as $p) {
        if (!empty($p['file'])) {
            api_delete_file_safe($p['file']);
        }
    }
    $data['pages'] = array();
    $data['updated_at'] = time();
    menu_save_data($data);

    api_json(array('ok' => true, 'menu' => api_menu_payload()));
}

// 8. AGGIORNA TITOLO E SOTTOTITOLO
if ($action === 'update_meta' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = json_decode((string)file_get_contents('php://input'), true);
    $title = is_array($body) && isset($body['title']) ? trim((string)$body['title']) : '';
    $subtitle = is_array($body) && isset($body['subtitle']) ? trim((string)$body['subtitle']) : '';

    if ($title === '') {
        $title = 'Il Nostro Menù';
    }
    $title = function_exists('mb_substr') ? mb_substr($title, 0, 80, 'UTF-8') : substr($title, 0, 80);
    $subtitle = function_exists('mb_substr') ? mb_substr($subtitle, 0, 140, 'UTF-8') : substr($subtitle, 0, 140);

    $data = menu_load_data();
    $data['title'] = $title;
    $data['subtitle'] = $subtitle;
    menu_save_data($data);

    api_json(array(
        'ok' => true,
        'message' => 'Intestazione salvata!',
        'menu' => api_menu_payload(),
    ));
}

api_json(array('ok' => false, 'error' => 'Azione non riconosciuta.'), 400);
