<?php
require_once __DIR__ . '/config.php';

header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: Wed, 11 Jan 1984 05:00:00 GMT');

$authed = menu_is_authenticated();
$initialMenu = $authed ? menu_load_data() : null;
if ($initialMenu !== null) {
    $initialMenu['updated_label'] = menu_format_updated_it($initialMenu['updated_at']);
    $initialMenu['public_url'] = MENU_PUBLIC_URL;
}
?>
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="theme-color" content="#1C1917">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
  <meta name="apple-mobile-web-app-title" content="Menù QR">
  <meta name="robots" content="noindex, nofollow">
  <link rel="manifest" href="manifest.json">
  <title>Aggiorna Menù · QR Tavoli</title>
  <style>
    :root {
      --bg: #141210;
      --surface: #1F1C19;
      --surface-2: #2A2521;
      --ink: #FAF6F0;
      --muted: #A69C91;
      --accent: #D49B54;
      --accent-dark: #B57D38;
      --green: #22C55E;
      --green-dark: #16A34A;
      --danger: #EF4444;
      --border: rgba(255, 245, 230, 0.1);
      --radius: 16px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      background: var(--bg);
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      min-height: 100%;
      line-height: 1.45;
    }

    .app {
      max-width: 560px;
      margin: 0 auto;
      padding: 16px 14px 48px;
    }

    .hidden {
      display: none !important;
    }

    /* LOGIN SCREEN */
    .login-card {
      margin-top: 10vh;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 22px;
      padding: 32px 22px;
      text-align: center;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
    }

    .login-badge {
      width: 58px;
      height: 58px;
      margin: 0 auto 14px;
      border-radius: 16px;
      background: rgba(212, 155, 84, 0.14);
      color: var(--accent);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .login-card h1 {
      font-size: 1.45rem;
      margin-bottom: 6px;
    }

    .login-card p {
      color: var(--muted);
      font-size: 0.92rem;
      margin-bottom: 22px;
    }

    .pin-input {
      width: 100%;
      max-width: 240px;
      text-align: center;
      font-size: 1.85rem;
      letter-spacing: 0.35em;
      padding: 14px 16px;
      border-radius: 14px;
      border: 2px solid var(--border);
      background: var(--bg);
      color: var(--ink);
      outline: none;
      margin-bottom: 14px;
    }

    .pin-input:focus {
      border-color: var(--accent);
    }

    /* TOPBAR */
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 14px;
    }

    .brand h1 {
      font-size: 1.18rem;
      font-weight: 700;
    }

    .brand small {
      display: block;
      color: var(--muted);
      font-size: 0.78rem;
    }

    .top-actions {
      display: flex;
      gap: 8px;
    }

    .chip-btn {
      background: var(--surface);
      color: var(--ink);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 8px 11px;
      font-size: 0.82rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }

    .chip-btn:active {
      background: var(--surface-2);
    }

    /* TABS */
    .tabs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      background: var(--surface);
      padding: 5px;
      border-radius: 14px;
      border: 1px solid var(--border);
      margin-bottom: 16px;
    }

    .tab-btn {
      background: transparent;
      color: var(--muted);
      border: none;
      border-radius: 10px;
      padding: 10px 6px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
    }

    .tab-btn.active {
      background: var(--accent);
      color: #16120E;
    }

    /* CARDS & BUTTONS */
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 16px;
      margin-bottom: 14px;
    }

    .card-title {
      font-size: 0.96rem;
      font-weight: 700;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .btn {
      width: 100%;
      border: none;
      border-radius: 14px;
      padding: 15px 18px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      text-decoration: none;
      transition: transform 0.08s ease, opacity 0.15s ease;
    }

    .btn:active {
      transform: scale(0.985);
    }

    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-camera {
      background: linear-gradient(135deg, #E2AC63, #C5863A);
      color: #18130E;
      padding: 18px 20px;
      font-size: 1.08rem;
      box-shadow: 0 10px 26px rgba(212, 155, 84, 0.28);
    }

    .btn-secondary {
      background: var(--surface-2);
      color: var(--ink);
      border: 1px solid var(--border);
      margin-top: 10px;
      font-size: 0.94rem;
      padding: 13px 16px;
    }

    .btn-publish {
      background: linear-gradient(135deg, #22C55E, #16A34A);
      color: #062110;
      box-shadow: 0 8px 24px rgba(34, 197, 94, 0.25);
    }

    .btn-outline {
      background: transparent;
      color: var(--accent);
      border: 1px solid rgba(212, 155, 84, 0.45);
      margin-top: 10px;
      font-size: 0.93rem;
      padding: 13px 16px;
    }

    .btn-danger-ghost {
      background: transparent;
      color: #FCA5A5;
      border: 1px solid rgba(239, 68, 68, 0.35);
      font-size: 0.84rem;
      padding: 9px 12px;
      width: auto;
      border-radius: 10px;
    }

    /* TOAST / STATUS */
    .toast {
      padding: 13px 15px;
      border-radius: 12px;
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 14px;
      display: none;
    }

    .toast.show {
      display: block;
    }

    .toast.success {
      background: rgba(34, 197, 94, 0.16);
      border: 1px solid rgba(34, 197, 94, 0.45);
      color: #86EFAC;
    }

    .toast.error {
      background: rgba(239, 68, 68, 0.16);
      border: 1px solid rgba(239, 68, 68, 0.45);
      color: #FCA5A5;
    }

    /* STAGED PHOTO PREVIEW */
    .staged-box {
      margin-top: 14px;
      padding-top: 14px;
      border-top: 1px solid var(--border);
    }

    .staged-grid {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 14px;
    }

    .staged-item {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 14px;
      overflow: hidden;
    }

    .staged-item img {
      display: block;
      width: 100%;
      max-height: 360px;
      object-fit: contain;
      background: #0D0C0B;
    }

    .staged-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 12px;
      font-size: 0.8rem;
      color: var(--muted);
    }

    .mini-actions {
      display: flex;
      gap: 6px;
    }

    .mini-btn {
      background: var(--surface-2);
      color: var(--ink);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mini-btn.del {
      color: #FCA5A5;
      border-color: rgba(239, 68, 68, 0.35);
    }

    /* LIVE PAGES LIST */
    .live-meta {
      font-size: 0.82rem;
      color: var(--muted);
      margin-bottom: 12px;
    }

    .live-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .live-item {
      display: flex;
      align-items: center;
      gap: 12px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 8px;
    }

    .live-thumb {
      width: 66px;
      height: 84px;
      border-radius: 8px;
      object-fit: cover;
      background: #000;
      flex-shrink: 0;
    }

    .live-info {
      flex: 1;
      min-width: 0;
    }

    .live-info strong {
      display: block;
      font-size: 0.92rem;
    }

    .live-info span {
      font-size: 0.78rem;
      color: var(--muted);
    }

    /* FORM FIELDS */
    .field {
      margin-bottom: 14px;
    }

    .field label {
      display: block;
      font-size: 0.84rem;
      color: var(--muted);
      margin-bottom: 6px;
      font-weight: 600;
    }

    .field input {
      width: 100%;
      padding: 13px 14px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--ink);
      font-size: 1rem;
      outline: none;
    }

    .field input:focus {
      border-color: var(--accent);
    }

    /* QR TAB */
    .qr-preview-box {
      background: #FFFFFF;
      border-radius: 16px;
      padding: 18px;
      text-align: center;
      margin-bottom: 14px;
    }

    .qr-preview-box img {
      width: 220px;
      max-width: 100%;
      height: auto;
      display: block;
      margin: 0 auto 8px;
    }

    .qr-url {
      color: #2B2623;
      font-weight: 700;
      font-size: 0.88rem;
      word-break: break-all;
    }

    .qr-links {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .tip {
      margin-top: 12px;
      font-size: 0.8rem;
      color: var(--muted);
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="app">

    <!-- LOGIN -->
    <section id="loginView" class="login-card <?php echo $authed ? 'hidden' : ''; ?>">
      <div class="login-badge" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      </div>
      <h1>Gestione Menù QR</h1>
      <p>Inserisci il PIN per scattare e pubblicare il menù sui tavoli.</p>
      <form id="loginForm">
        <input
          type="password"
          id="pinInput"
          class="pin-input"
          inputmode="numeric"
          pattern="[0-9]*"
          maxlength="12"
          placeholder="••••••"
          autocomplete="current-password"
          required
        >
        <div id="loginError" class="toast error" style="max-width:280px;margin:0 auto 12px;"></div>
        <button type="submit" class="btn btn-camera" id="loginBtn" style="max-width:280px;margin:0 auto;">
          Accedi
        </button>
      </form>
    </section>

    <!-- DASHBOARD -->
    <section id="adminView" class="<?php echo $authed ? '' : 'hidden'; ?>">
      <header class="topbar">
        <div class="brand">
          <h1>Menù QR Tavoli</h1>
          <small>grivetto.eu/menu</small>
        </div>
        <div class="top-actions">
          <a href="./" target="_blank" rel="noopener" class="chip-btn">Apri Menù ↗</a>
          <button type="button" id="logoutBtn" class="chip-btn">Esci</button>
        </div>
      </header>

      <div id="toast" class="toast"></div>

      <nav class="tabs" role="tablist">
        <button type="button" class="tab-btn active" data-tab="camera">📸 Foto</button>
        <button type="button" class="tab-btn" data-tab="info">✏️ Titolo</button>
        <button type="button" class="tab-btn" data-tab="qr">🖨️ QR Tavoli</button>
      </nav>

      <!-- TAB 1: CAMERA & UPLOAD -->
      <div id="tab-camera">
        <div class="card">
          <input type="file" id="cameraInput" accept="image/*" capture="environment" class="hidden">
          <input type="file" id="galleryInput" accept="image/*" multiple class="hidden">

          <button type="button" id="openCameraBtn" class="btn btn-camera">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
              <circle cx="12" cy="13" r="3"/>
            </svg>
            Scatta Foto al Menù
          </button>

          <button type="button" id="openGalleryBtn" class="btn btn-secondary">
            🖼️ Oppure scegli dalla Galleria
          </button>

          <div id="stagedBox" class="staged-box hidden">
            <div class="card-title">
              <span>Anteprima pronta da pubblicare</span>
              <button type="button" id="clearStagedBtn" class="mini-btn">Annulla</button>
            </div>
            <div id="stagedGrid" class="staged-grid"></div>
            <button type="button" id="publishReplaceBtn" class="btn btn-publish">
              ✅ Pubblica e Sostituisci Menù sui Tavoli
            </button>
            <button type="button" id="publishAppendBtn" class="btn btn-outline hidden">
              ➕ Aggiungi come Pagina Extra al Menù Attuale
            </button>
          </div>
        </div>

        <div class="card">
          <div class="card-title">
            <span>Visibile ora sui QR dei tavoli</span>
            <button type="button" id="clearAllBtn" class="btn-danger-ghost hidden">Svuota tutto</button>
          </div>
          <p id="liveMeta" class="live-meta"></p>
          <div id="liveList" class="live-list"></div>
        </div>
      </div>

      <!-- TAB 2: INFO -->
      <div id="tab-info" class="hidden">
        <div class="card">
          <div class="card-title">Intestazione pagina clienti</div>
          <form id="metaForm">
            <div class="field">
              <label for="titleInput">Nome del Locale / Titolo</label>
              <input type="text" id="titleInput" maxlength="80" placeholder="Es. Trattoria Da Mario">
            </div>
            <div class="field">
              <label for="subtitleInput">Sottotitolo o Nota del Giorno (opzionale)</label>
              <input type="text" id="subtitleInput" maxlength="140" placeholder="Es. Menù del Giorno · Coperto €2">
            </div>
            <button type="submit" class="btn btn-camera" id="saveMetaBtn">Salva Intestazione</button>
          </form>
        </div>
      </div>

      <!-- TAB 3: QR CODE -->
      <div id="tab-qr" class="hidden">
        <div class="card">
          <div class="card-title">Il tuo QR Code Fisso</div>
          <div class="qr-preview-box">
            <img src="qr/qr-menu-clean.svg" alt="QR Code Menù grivetto.eu/menu">
            <div class="qr-url">https://grivetto.eu/menu/</div>
          </div>
          <div class="qr-links">
            <a href="qr/stampa-tavoli.html" target="_blank" class="btn btn-camera">🖨️ Stampa Cartelli da Tavolo (4 su A4)</a>
            <a href="qr/cartello-tavolo-menu.png" download="cartello-tavolo-menu.png" class="btn btn-secondary">⬇️ Scarica Cartello Singolo HD (PNG)</a>
            <a href="qr/qr-menu-clean.png" download="qr-menu-clean.png" class="btn btn-secondary">⬇️ Solo QR Code HD (PNG)</a>
            <a href="qr/qr-menu-clean.svg" download="qr-menu-clean.svg" class="btn btn-secondary">⬇️ Solo QR Code Vettoriale (SVG)</a>
          </div>
          <p class="tip">
            💡 Questo QR code <strong>non cambia mai</strong>. Stampalo una volta sola per i tavoli: ogni volta che scatti una foto nuova nella scheda <em>Foto</em>, i clienti vedranno subito il menù aggiornato.
            <br><br>
            📱 <strong>Consiglio:</strong> aggiungi questa pagina alla schermata Home del telefono per aprirla con un solo tocco come un'app.
          </p>
        </div>
      </div>
    </section>

  </div>

  <script>
    (function () {
      var state = {
        menu: <?php echo $initialMenu !== null ? json_encode($initialMenu, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) : 'null'; ?>,
        staged: [] // { id, fileBlob, dataUrl, rotation, sizeLabel }
      };

      var loginView = document.getElementById('loginView');
      var adminView = document.getElementById('adminView');
      var loginForm = document.getElementById('loginForm');
      var pinInput = document.getElementById('pinInput');
      var loginError = document.getElementById('loginError');
      var toastEl = document.getElementById('toast');

      var cameraInput = document.getElementById('cameraInput');
      var galleryInput = document.getElementById('galleryInput');
      var stagedBox = document.getElementById('stagedBox');
      var stagedGrid = document.getElementById('stagedGrid');
      var publishReplaceBtn = document.getElementById('publishReplaceBtn');
      var publishAppendBtn = document.getElementById('publishAppendBtn');
      var liveMeta = document.getElementById('liveMeta');
      var liveList = document.getElementById('liveList');
      var clearAllBtn = document.getElementById('clearAllBtn');
      var titleInput = document.getElementById('titleInput');
      var subtitleInput = document.getElementById('subtitleInput');

      function showToast(msg, type) {
        toastEl.textContent = msg;
        toastEl.className = 'toast show ' + (type || 'success');
        clearTimeout(showToast._t);
        showToast._t = setTimeout(function () {
          toastEl.classList.remove('show');
        }, 4500);
      }

      function formatKB(bytes) {
        if (bytes < 1024 * 1024) {
          return Math.round(bytes / 1024) + ' KB';
        }
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
      }

      // Tabs
      document.querySelectorAll('.tab-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-tab');
          document.querySelectorAll('.tab-btn').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          ['camera', 'info', 'qr'].forEach(function (name) {
            document.getElementById('tab-' + name).classList.toggle('hidden', name !== target);
          });
        });
      });

      // API helper
      function apiPost(action, body, isFormData) {
        var headers = { 'X-Requested-With': 'MenuAdmin' };
        var opts = { method: 'POST', credentials: 'same-origin', headers: headers };
        if (isFormData) {
          opts.body = body;
        } else {
          headers['Content-Type'] = 'application/json';
          opts.body = JSON.stringify(body || {});
        }
        return fetch('api.php?action=' + encodeURIComponent(action), opts).then(function (res) {
          return res.json().then(function (data) {
            if (res.status === 401 && action !== 'login') {
              loginView.classList.remove('hidden');
              adminView.classList.add('hidden');
            }
            if (!res.ok || !data.ok) {
              throw new Error(data.error || 'Errore di comunicazione col server.');
            }
            return data;
          });
        });
      }

      // Login
      loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        loginError.classList.remove('show');
        var pin = pinInput.value.trim();
        if (!pin) return;
        document.getElementById('loginBtn').disabled = true;
        apiPost('login', { pin: pin }).then(function (data) {
          pinInput.value = '';
          state.menu = data.menu;
          loginView.classList.add('hidden');
          adminView.classList.remove('hidden');
          renderMenuState();
        }).catch(function (err) {
          loginError.textContent = err.message;
          loginError.classList.add('show');
          pinInput.select();
        }).finally(function () {
          document.getElementById('loginBtn').disabled = false;
        });
      });

      // Logout
      document.getElementById('logoutBtn').addEventListener('click', function () {
        apiPost('logout', {}).finally(function () {
          state.menu = null;
          state.staged = [];
          loginView.classList.remove('hidden');
          adminView.classList.add('hidden');
        });
      });

      // Image compression & rotation via Canvas (max 1800px, JPEG 0.88)
      function processImageFile(file, rotationDeg) {
        return new Promise(function (resolve, reject) {
          var reader = new FileReader();
          reader.onerror = function () { reject(new Error('Impossibile leggere la foto.')); };
          reader.onload = function () {
            var img = new Image();
            img.onerror = function () { reject(new Error('Formato immagine non valido.')); };
            img.onload = function () {
              var maxDim = 1800;
              var w = img.naturalWidth || img.width;
              var h = img.naturalHeight || img.height;
              var scale = Math.min(1, maxDim / Math.max(w, h));
              var tw = Math.max(1, Math.round(w * scale));
              var th = Math.max(1, Math.round(h * scale));

              var rot = ((rotationDeg || 0) % 360 + 360) % 360;
              var canvas = document.createElement('canvas');
              if (rot === 90 || rot === 270) {
                canvas.width = th;
                canvas.height = tw;
              } else {
                canvas.width = tw;
                canvas.height = th;
              }
              var ctx = canvas.getContext('2d');
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.translate(canvas.width / 2, canvas.height / 2);
              ctx.rotate((rot * Math.PI) / 180);
              ctx.drawImage(img, -tw / 2, -th / 2, tw, th);

              canvas.toBlob(function (blob) {
                if (!blob) {
                  reject(new Error('Errore durante la compressione della foto.'));
                  return;
                }
                resolve({
                  blob: blob,
                  dataUrl: URL.createObjectURL(blob),
                  width: canvas.width,
                  height: canvas.height
                });
              }, 'image/jpeg', 0.88);
            };
            img.src = reader.result;
          };
          reader.readAsDataURL(file);
        });
      }

      function handleSelectedFiles(fileList) {
        var files = Array.prototype.slice.call(fileList || []);
        if (!files.length) return;
        showToast('Ottimizzazione foto in corso...', 'success');

        var promises = files.map(function (file) {
          return processImageFile(file, 0).then(function (processed) {
            return {
              id: Math.random().toString(36).slice(2),
              sourceFile: file,
              rotation: 0,
              blob: processed.blob,
              dataUrl: processed.dataUrl,
              width: processed.width,
              height: processed.height
            };
          });
        });

        Promise.all(promises).then(function (items) {
          state.staged = state.staged.concat(items);
          renderStaged();
          toastEl.classList.remove('show');
        }).catch(function (err) {
          showToast(err.message, 'error');
        });
      }

      document.getElementById('openCameraBtn').addEventListener('click', function () {
        cameraInput.value = '';
        cameraInput.click();
      });

      document.getElementById('openGalleryBtn').addEventListener('click', function () {
        galleryInput.value = '';
        galleryInput.click();
      });

      cameraInput.addEventListener('change', function () { handleSelectedFiles(cameraInput.files); });
      galleryInput.addEventListener('change', function () { handleSelectedFiles(galleryInput.files); });

      document.getElementById('clearStagedBtn').addEventListener('click', function () {
        state.staged.forEach(function (it) { URL.revokeObjectURL(it.dataUrl); });
        state.staged = [];
        renderStaged();
      });

      function renderStaged() {
        if (!state.staged.length) {
          stagedBox.classList.add('hidden');
          stagedGrid.innerHTML = '';
          return;
        }
        stagedBox.classList.remove('hidden');
        var hasLive = state.menu && state.menu.pages && state.menu.pages.length > 0;
        publishAppendBtn.classList.toggle('hidden', !hasLive);
        publishReplaceBtn.textContent = hasLive
          ? '✅ Pubblica e Sostituisci Menù sui Tavoli'
          : '✅ Pubblica Menù sui Tavoli';

        stagedGrid.innerHTML = '';
        state.staged.forEach(function (item, idx) {
          var div = document.createElement('div');
          div.className = 'staged-item';
          div.innerHTML =
            '<img src="' + item.dataUrl + '" alt="Anteprima foto">' +
            '<div class="staged-bar">' +
              '<span>Foto ' + (idx + 1) + ' · ' + formatKB(item.blob.size) + '</span>' +
              '<div class="mini-actions">' +
                '<button type="button" class="mini-btn rot-btn">↻ Ruota</button>' +
                '<button type="button" class="mini-btn del rm-btn">✕</button>' +
              '</div>' +
            '</div>';

          div.querySelector('.rot-btn').addEventListener('click', function () {
            item.rotation = (item.rotation + 90) % 360;
            processImageFile(item.sourceFile, item.rotation).then(function (processed) {
              URL.revokeObjectURL(item.dataUrl);
              item.blob = processed.blob;
              item.dataUrl = processed.dataUrl;
              renderStaged();
            });
          });

          div.querySelector('.rm-btn').addEventListener('click', function () {
            URL.revokeObjectURL(item.dataUrl);
            state.staged.splice(idx, 1);
            renderStaged();
          });

          stagedGrid.appendChild(div);
        });
      }

      function uploadStaged(mode) {
        if (!state.staged.length) return;
        publishReplaceBtn.disabled = true;
        publishAppendBtn.disabled = true;
        publishReplaceBtn.textContent = 'Caricamento in corso...';

        var fd = new FormData();
        fd.append('mode', mode);
        state.staged.forEach(function (item, i) {
          fd.append('files[]', item.blob, 'menu_page_' + (i + 1) + '.jpg');
        });

        apiPost('upload', fd, true).then(function (data) {
          state.staged.forEach(function (it) { URL.revokeObjectURL(it.dataUrl); });
          state.staged = [];
          state.menu = data.menu;
          renderStaged();
          renderMenuState();
          showToast('✅ ' + (data.message || 'Menù pubblicato su tutti i tavoli!'), 'success');
        }).catch(function (err) {
          showToast(err.message, 'error');
        }).finally(function () {
          publishReplaceBtn.disabled = false;
          publishAppendBtn.disabled = false;
          renderStaged();
        });
      }

      publishReplaceBtn.addEventListener('click', function () { uploadStaged('replace'); });
      publishAppendBtn.addEventListener('click', function () { uploadStaged('append'); });

      // Live menu rendering
      function renderMenuState() {
        if (!state.menu) return;
        titleInput.value = state.menu.title || '';
        subtitleInput.value = state.menu.subtitle || '';

        var pages = state.menu.pages || [];
        clearAllBtn.classList.toggle('hidden', pages.length === 0);

        if (pages.length === 0) {
          liveMeta.textContent = 'Nessuna foto pubblicata al momento. Scatta una foto qui sopra per attivare il menù sui tavoli.';
          liveList.innerHTML = '';
          return;
        }

        liveMeta.textContent = (pages.length === 1 ? '1 pagina attiva' : pages.length + ' pagine attive') +
          (state.menu.updated_label ? ' · ' + state.menu.updated_label : '');

        liveList.innerHTML = '';
        pages.forEach(function (page, idx) {
          var row = document.createElement('div');
          row.className = 'live-item';
          var thumbUrl = 'uploads/' + encodeURIComponent(page.file) + '?v=' + page.uploaded_at;
          row.innerHTML =
            '<img class="live-thumb" src="' + thumbUrl + '" alt="Pagina ' + (idx + 1) + '">' +
            '<div class="live-info">' +
              '<strong>Pagina ' + (idx + 1) + '</strong>' +
              '<span>' + formatKB(page.size || 0) + '</span>' +
            '</div>' +
            '<div class="mini-actions">' +
              (idx > 0 ? '<button type="button" class="mini-btn up-btn" title="Sposta su">↑</button>' : '') +
              (idx < pages.length - 1 ? '<button type="button" class="mini-btn dn-btn" title="Sposta giù">↓</button>' : '') +
              '<button type="button" class="mini-btn del del-btn" title="Elimina">🗑️</button>' +
            '</div>';

          var upBtn = row.querySelector('.up-btn');
          if (upBtn) {
            upBtn.addEventListener('click', function () { movePage(idx, idx - 1); });
          }
          var dnBtn = row.querySelector('.dn-btn');
          if (dnBtn) {
            dnBtn.addEventListener('click', function () { movePage(idx, idx + 1); });
          }
          row.querySelector('.del-btn').addEventListener('click', function () {
            if (!confirm('Eliminare questa pagina dal menù sui tavoli?')) return;
            apiPost('delete_page', { id: page.id }).then(function (data) {
              state.menu = data.menu;
              renderMenuState();
              showToast('Pagina rimossa.', 'success');
            }).catch(function (err) { showToast(err.message, 'error'); });
          });

          liveList.appendChild(row);
        });
      }

      function movePage(fromIdx, toIdx) {
        var ids = state.menu.pages.map(function (p) { return p.id; });
        var moved = ids.splice(fromIdx, 1)[0];
        ids.splice(toIdx, 0, moved);
        apiPost('reorder', { order: ids }).then(function (data) {
          state.menu = data.menu;
          renderMenuState();
        }).catch(function (err) { showToast(err.message, 'error'); });
      }

      clearAllBtn.addEventListener('click', function () {
        if (!confirm('Vuoi rimuovere tutte le foto del menù attualmente online?')) return;
        apiPost('clear_all', {}).then(function (data) {
          state.menu = data.menu;
          renderMenuState();
          showToast('Menù svuotato.', 'success');
        }).catch(function (err) { showToast(err.message, 'error'); });
      });

      // Save metadata
      document.getElementById('metaForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = document.getElementById('saveMetaBtn');
        btn.disabled = true;
        apiPost('update_meta', {
          title: titleInput.value.trim(),
          subtitle: subtitleInput.value.trim()
        }).then(function (data) {
          state.menu = data.menu;
          renderMenuState();
          showToast('✅ Intestazione aggiornata!', 'success');
        }).catch(function (err) {
          showToast(err.message, 'error');
        }).finally(function () {
          btn.disabled = false;
        });
      });

      if (state.menu) {
        renderMenuState();
      }
    })();
  </script>
</body>
</html>
