/* ─── HTML ─────────────────────────────────────────────────── */
const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Alisala-PhotoGallery — Photo Gallery</title>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet"/>
<link rel="stylesheet" href="/styles.css"/>
</head>
<body>

<div id="auth-screen" class="auth-screen hidden">
  <div class="auth-bg"></div>
  <div class="auth-panel">
    <div class="auth-brand">
      <span class="auth-logo">◈</span>
      <h1>Alisala-PhotoGallery</h1>
      <p>Your personal photo archive</p>
    </div>

    <div class="auth-tabs">
      <button class="tab-btn active" data-tab="login">Sign In</button>
      <button class="tab-btn" data-tab="register">Register</button>
    </div>

    <form id="login-form" class="auth-form">
      <div class="field">
        <label>Username</label>
        <input type="text" name="username" placeholder="Enter username" autocomplete="username" required/>
      </div>
      <div class="field">
        <label>Password</label>
        <input type="password" name="password" placeholder="Enter password" autocomplete="current-password" required/>
      </div>
      <div id="login-error" class="form-error hidden"></div>
      <button type="submit" class="btn-primary">Sign In</button>
    </form>

    <form id="register-form" class="auth-form hidden">
      <div class="field">
        <label>Username</label>
        <input type="text" name="username" placeholder="Choose a username" autocomplete="username" required/>
      </div>
      <div class="field">
        <label>Password</label>
        <input type="password" name="password" placeholder="Create a password" autocomplete="new-password" required/>
      </div>
      <div id="register-error" class="form-error hidden"></div>
      <button type="submit" class="btn-primary">Create Account</button>
    </form>
  </div>
</div>

<div id="app" class="hidden">

  <nav class="navbar">
    <div class="nav-brand">
      <span class="nav-logo">◈</span>
      <span class="nav-title">Alisala-PhotoGallery</span>
    </div>
    <div class="nav-search">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
      <input id="search-input" type="text" placeholder="Search photos…"/>
    </div>
    <div class="nav-actions">
      <button class="btn-upload-trigger" id="upload-toggle">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        Upload
      </button>
      <div class="nav-user" id="nav-user">
        <span id="nav-username"></span>
        <button class="btn-logout" id="logout-btn">Sign out</button>
      </div>
    </div>
  </nav>

  <main class="main">
    <div class="gallery-header">
      <h2 id="gallery-title">All Photos</h2>
      <span id="photo-count" class="photo-count"></span>
    </div>
    <div id="gallery" class="gallery"></div>
    <div id="empty-state" class="empty-state hidden">
      <div class="empty-icon">◈</div>
      <p>No photos yet. Upload your first one!</p>
    </div>
  </main>
</div>
</body>
</html>\`;