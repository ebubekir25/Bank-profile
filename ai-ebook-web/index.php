<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI E-Book: Yapay Zeka ve Gelecek</title>
    <link rel="stylesheet" href="css/style.css">
    <!-- Chart.js CDN -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <!-- Lucide Icons (Development version for simplicity in non-build env) -->
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body>

    <div class="app-container">
        <!-- Sidebar -->
        <div id="sidebar" class="sidebar">
            <div class="sidebar-header">
                <div class="brand">
                    <i data-lucide="bot" color="#2563eb"></i>
                    <h3>AI Asistan</h3>
                </div>
                <!-- Mobile close button could go here -->
            </div>

            <div id="chat-messages" class="chat-messages">
                <div class="message bot">
                    Merhaba! Ben AI asistanınızım. Okuduğunuz sayfa veya kitap hakkında bana soru sorabilirsiniz.
                </div>
            </div>

            <div class="chat-input-area">
                <input type="text" id="chat-input" placeholder="Bir soru sorun...">
                <button id="send-btn"><i data-lucide="send" size="18"></i></button>
            </div>
        </div>

        <!-- Main Content -->
        <div class="reader-container">
            <header class="main-header">
                <div class="header-left">
                    <button id="toggle-sidebar" class="icon-btn"><i data-lucide="menu"></i></button>
                    <div class="book-title">
                        <i data-lucide="book" color="#2563eb"></i>
                        <h1>AI E-Book</h1>
                    </div>
                </div>
                <div class="header-right">
                    <!-- Progress bar or other info could go here -->
                </div>
            </header>

            <div id="reader-content" class="reader-content">
                <!-- Dynamic Content Will Be Loaded Here -->
            </div>

            <div class="reader-controls">
                <button id="prev-btn" disabled><i data-lucide="chevron-left" style="vertical-align: middle"></i> Önceki</button>
                <span id="page-indicator">Sayfa 1 / 10</span>
                <button id="next-btn">Sonraki <i data-lucide="chevron-right" style="vertical-align: middle"></i></button>
            </div>
        </div>
    </div>

    <!-- Modal Container -->
    <div id="modal-overlay" class="modal-overlay hidden">
        <div class="modal-content">
            <h2 id="modal-title">Başlık</h2>
            <div id="modal-body">İçerik...</div>
            <div id="modal-footer">
                <!-- Actions -->
            </div>
        </div>
    </div>

    <script src="js/content.js"></script>
    <script src="js/app.js"></script>
    <script>
        lucide.createIcons();
    </script>
</body>
</html>
