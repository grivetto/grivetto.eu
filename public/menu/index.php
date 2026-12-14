<?php
require_once __DIR__ . '/config.php';

header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: Wed, 11 Jan 1984 05:00:00 GMT');

$menu = menu_load_data();
$title = $menu['title'] !== '' ? $menu['title'] : 'Il Nostro Menù';
$subtitle = $menu['subtitle'];
$pages = $menu['pages'];
$updatedLabel = menu_format_updated_it($menu['updated_at']);
$totalPages = count($pages);
?>
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes">
  <meta name="theme-color" content="#FAF8F4">
  <meta name="robots" content="noindex, nofollow">
  <title><?php echo menu_esc($title); ?></title>
  <style>
    :root {
      --bg: #FAF8F4;
      --surface: #FFFFFF;
      --ink: #1E1916;
      --muted: #786D63;
      --accent: #A67C52;
      --accent-soft: rgba(166, 124, 82, 0.12);
      --border: #E8E1D5;
      --shadow: 0 10px 30px rgba(30, 25, 22, 0.08);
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

    .wrap {
      max-width: 780px;
      margin: 0 auto;
      padding: 22px 14px 48px;
    }

    .header {
      text-align: center;
      padding: 12px 10px 20px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--border);
    }

    .ornament {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      color: var(--accent);
      margin-bottom: 10px;
    }

    .ornament-line {
      width: 34px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--accent), transparent);
    }

    .title {
      font-family: Georgia, "Times New Roman", serif;
      font-size: clamp(1.65rem, 6vw, 2.35rem);
      font-weight: 700;
      letter-spacing: -0.01em;
      color: var(--ink);
      line-height: 1.15;
    }

    .subtitle {
      margin-top: 6px;
      font-size: 0.95rem;
      color: var(--muted);
      letter-spacing: 0.02em;
    }

    .meta-row {
      margin-top: 12px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 12px;
      border-radius: 999px;
      background: var(--accent-soft);
      color: #6F4E2E;
      font-size: 0.78rem;
      font-weight: 600;
    }

    .dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #2E8B57;
      display: inline-block;
    }

    .hint {
      text-align: center;
      font-size: 0.8rem;
      color: var(--muted);
      margin: 0 0 14px;
    }

    .pages {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .page-card {
      position: relative;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: var(--shadow);
      cursor: zoom-in;
    }

    .page-badge {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(30, 25, 22, 0.75);
      color: #FFF;
      font-size: 0.75rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 999px;
      backdrop-filter: blur(6px);
      pointer-events: none;
    }

    .page-card img {
      display: block;
      width: 100%;
      height: auto;
      background: #F2EDE4;
    }

    .empty-state {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 44px 24px;
      text-align: center;
      box-shadow: var(--shadow);
      margin-top: 16px;
    }

    .empty-icon {
      width: 56px;
      height: 56px;
      margin: 0 auto 14px;
      border-radius: 50%;
      background: var(--accent-soft);
      color: var(--accent);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .empty-state h2 {
      font-family: Georgia, serif;
      font-size: 1.25rem;
      margin-bottom: 8px;
    }

    .empty-state p {
      color: var(--muted);
      font-size: 0.95rem;
      max-width: 340px;
      margin: 0 auto;
    }

    .footer {
      text-align: center;
      margin-top: 28px;
      color: var(--muted);
      font-size: 0.76rem;
    }

    /* Lightbox per ingrandire comodamente il menù */
    .lightbox {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(15, 13, 12, 0.94);
      display: none;
      flex-direction: column;
    }

    .lightbox.open {
      display: flex;
    }

    .lb-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      color: #FFF;
      background: rgba(0, 0, 0, 0.45);
      flex-shrink: 0;
    }

    .lb-controls {
      display: flex;
      gap: 8px;
    }

    .lb-btn {
      background: rgba(255, 255, 255, 0.14);
      color: #FFF;
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: 10px;
      padding: 8px 13px;
      font-size: 0.92rem;
      font-weight: 600;
      cursor: pointer;
    }

    .lb-btn:active {
      background: rgba(255, 255, 255, 0.28);
    }

    .lb-stage {
      flex: 1;
      overflow: auto;
      -webkit-overflow-scrolling: touch;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: 12px;
    }

    .lb-stage img {
      max-width: none;
      width: 100%;
      height: auto;
      border-radius: 8px;
      transition: width 0.18s ease;
    }
  </style>
</head>
<body>
  <main class="wrap">
    <header class="header">
      <div class="ornament" aria-hidden="true">
        <span class="ornament-line"></span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
          <path d="M7 2v20"/>
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
        </svg>
        <span class="ornament-line"></span>
      </div>
      <h1 class="title"><?php echo menu_esc($title); ?></h1>
      <?php if ($subtitle !== ''): ?>
        <p class="subtitle"><?php echo menu_esc($subtitle); ?></p>
      <?php endif; ?>
      <?php if ($totalPages > 0 && $updatedLabel !== ''): ?>
        <div class="meta-row">
          <span class="dot" aria-hidden="true"></span>
          <span><?php echo menu_esc($updatedLabel); ?></span>
        </div>
      <?php endif; ?>
    </header>

    <?php if ($totalPages === 0): ?>
      <section class="empty-state">
        <div class="empty-icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>
          </svg>
        </div>
        <h2>Menù in preparazione</h2>
        <p>Il menù di oggi sta per essere pubblicato. Riprova tra qualche istante o chiedi al personale.</p>
      </section>
    <?php else: ?>
      <p class="hint">Tocca la foto per ingrandire · Pizzica con due dita per lo zoom</p>
      <section class="pages">
        <?php foreach ($pages as $index => $page):
          $imgUrl = 'uploads/' . rawurlencode($page['file']) . '?v=' . (int)$page['uploaded_at'];
        ?>
          <article class="page-card" data-zoom-src="<?php echo menu_esc($imgUrl); ?>" data-page-num="<?php echo $index + 1; ?>">
            <?php if ($totalPages > 1): ?>
              <span class="page-badge">Pagina <?php echo $index + 1; ?> / <?php echo $totalPages; ?></span>
            <?php endif; ?>
            <img
              src="<?php echo menu_esc($imgUrl); ?>"
              alt="<?php echo menu_esc($title . ' - Pagina ' . ($index + 1)); ?>"
              loading="<?php echo $index === 0 ? 'eager' : 'lazy'; ?>"
              decoding="async"
            >
          </article>
        <?php endforeach; ?>
      </section>
    <?php endif; ?>

    <footer class="footer">
      Buon appetito
    </footer>
  </main>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Menù ingrandito">
    <div class="lb-bar">
      <div class="lb-controls">
        <button type="button" class="lb-btn" id="zoomOut">−</button>
        <button type="button" class="lb-btn" id="zoomReset">100%</button>
        <button type="button" class="lb-btn" id="zoomIn">+</button>
      </div>
      <button type="button" class="lb-btn" id="lbClose">Chiudi ✕</button>
    </div>
    <div class="lb-stage" id="lbStage">
      <img id="lbImg" src="" alt="Menù ingrandito">
    </div>
  </div>

  <script>
    (function () {
      var lb = document.getElementById('lightbox');
      var lbImg = document.getElementById('lbImg');
      var lbStage = document.getElementById('lbStage');
      var zoomReset = document.getElementById('zoomReset');
      var scale = 100;

      function applyZoom() {
        lbImg.style.width = scale + '%';
        zoomReset.textContent = scale + '%';
      }

      document.querySelectorAll('.page-card').forEach(function (card) {
        card.addEventListener('click', function () {
          lbImg.src = card.getAttribute('data-zoom-src');
          scale = 140;
          applyZoom();
          lb.classList.add('open');
          document.body.style.overflow = 'hidden';
          lbStage.scrollTop = 0;
        });
      });

      function closeLb() {
        lb.classList.remove('open');
        document.body.style.overflow = '';
      }

      document.getElementById('lbClose').addEventListener('click', closeLb);
      document.getElementById('zoomIn').addEventListener('click', function () {
        scale = Math.min(300, scale + 40);
        applyZoom();
      });
      document.getElementById('zoomOut').addEventListener('click', function () {
        scale = Math.max(100, scale - 40);
        applyZoom();
      });
      zoomReset.addEventListener('click', function () {
        scale = scale === 100 ? 180 : 100;
        applyZoom();
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lb.classList.contains('open')) {
          closeLb();
        }
      });
    })();
  </script>
</body>
</html>
