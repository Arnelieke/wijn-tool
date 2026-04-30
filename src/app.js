import { WijnDB } from './firebase/firestoreDB.js'
import { PairingEngine } from './services/pairingEngine.js'
import { CellarMatcher } from './services/cellarMatcher.js'
import { ImageService } from './services/imageService.js'
import { onAuthChange, signInWithGoogle, signOutUser, getCurrentUser } from './firebase/auth.js'
import { getOrCreateProfile, addFriendByCode, getFriendCellar, getFriendReviews } from './firebase/userProfile.js'

  // ============================================
  // STATE
  // ============================================

  let currentPage = 'pairing';
  let currentWineId = null;
  let editingWine = null;
  let cellarFilter = 'actief';
  let addWineStock = 1;
  let selectedWineType = '';
  let photoData = null;
  let personCache = [];
  let currentRating = 0;
  let selectedOccasion = '';
  let selectedPersonId = null;
  let selectedPersonName = '';
  let currentWineFingerprint = null;
  let topFilter = 'alle';
  let reviewRatingsCache = {};

  // Auth & profile state
  let currentUser = null;
  let userProfile = null;
  let currentFriendUid = null;

  // Modal state
  let currentModalWineId = null;
  let editingReviewId = null;
  let editingReviewDate = null;

  // ============================================
  // UTILITIES
  // ============================================

  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function formatDate(isoString) {
    if (!isoString) return '';
    const d = new Date(isoString);
    const months = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  function renderStars(rating, size) {
    size = size || 'small';
    var full = Math.round(rating);
    var html = '';
    for (var i = 1; i <= 5; i++) {
      html += i <= full ? '\u2605' : '\u2606';
    }
    var sizeClass = size === 'large' ? 'stars-large' : 'stars-small';
    return '<span class="stars ' + sizeClass + '">' + html + '</span>';
  }

  function renderMiniStars(rating) {
    var full = Math.round(rating);
    var html = '';
    for (var i = 1; i <= 5; i++) {
      html += i <= full ? '\u2605' : '\u2606';
    }
    return '<span class="mini-stars">' + html + '</span>';
  }

  function occasionLabel(key) {
    var map = { borrel: '\uD83E\uDD42 Borrel', diner: '\uD83C\uDF7D\uFE0F Diner', feest: '\uD83C\uDF89 Feest', zomaar: '\uD83D\uDE0A Zomaar' };
    return map[key] || key || '';
  }

  function occasionEmoji(key) {
    var map = { borrel: '\uD83E\uDD42', diner: '\uD83C\uDF7D\uFE0F', feest: '\uD83C\uDF89', zomaar: '\uD83D\uDE0A' };
    return map[key] || '';
  }

  // ============================================
  // TOAST SYSTEM
  // ============================================

  function showToast(message, type, duration) {
    type = type || 'default';
    duration = duration || 3000;
    var container = document.querySelector('.toast-container');
    if (!container) return;

    var toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(function() {
      toast.classList.add('removing');
      setTimeout(function() { toast.remove(); }, 300);
    }, duration);
  }

  // ============================================
  // ROUTING / NAVIGATION
  // ============================================

  function navigate(page, data) {
    currentPage = page;
    if (data) {
      if (data.wineId !== undefined) currentWineId = data.wineId;
      if (data.wine) editingWine = data.wine;
      if (data.fingerprint) currentWineFingerprint = data.fingerprint;
    }
    if (page === 'addWine' && !data) {
      editingWine = null;
    }
    render();
  }

  function goBack() {
    editingWine = null;
    if (currentPage === 'wineDetail') {
      navigate('cellar');
    } else if (currentPage === 'addWine') {
      navigate('cellar');
    } else if (currentPage === 'wineHistory') {
      navigate('wineDetail', { wineId: currentWineId });
    } else {
      navigate('pairing');
    }
  }

  // ============================================
  // PERSON CACHE
  // ============================================

  async function loadPersons() {
    try {
      personCache = await WijnDB.persons.getAllPersons();
    } catch(e) {
      personCache = [];
    }
  }

  // ============================================
  // REVIEW RATINGS CACHE
  // ============================================

  async function loadReviewRatingsCache(wineIds) {
    reviewRatingsCache = {};
    try {
      var allReviews = await WijnDB.reviews.getAllReviews();
      for (var i = 0; i < wineIds.length; i++) {
        var wid = wineIds[i];
        var wineReviews = allReviews.filter(function(r) { return r.wineId === wid && r.rating; });
        if (wineReviews.length > 0) {
          var sum = wineReviews.reduce(function(s, r) { return s + r.rating; }, 0);
          reviewRatingsCache[wid] = { avg: sum / wineReviews.length, count: wineReviews.length };
        }
      }
    } catch(e) { /* ignore */ }
  }

  // ============================================
  // MAIN RENDER
  // ============================================

  function render() {
    var app = document.getElementById('app');
    if (!app) return;

    var headerTitle = 'Wijn-Tool';
    var showBack = false;
    var pageContent = '';

    switch (currentPage) {
      case 'login':
        headerTitle = 'Wijn-Tool';
        pageContent = renderLoginPage();
        break;
      case 'pairing':
        headerTitle = 'Wijn-Tool';
        pageContent = renderPairingPage();
        break;
      case 'cellar':
        headerTitle = currentFriendUid ? 'Kelder van vriend' : 'Mijn Kelder';
        pageContent = renderCellarPage();
        break;
      case 'addWine':
        headerTitle = editingWine ? 'Wijn Bewerken' : 'Wijn Toevoegen';
        showBack = true;
        pageContent = renderAddWinePage();
        break;
      case 'wineDetail':
        headerTitle = 'Wijn Details';
        showBack = true;
        pageContent = renderWineDetailPage();
        break;
      case 'topWijnen':
        headerTitle = currentFriendUid ? 'Top van vriend' : 'Top Wijnen';
        pageContent = renderTopWijnenPage();
        break;
      case 'wineHistory':
        headerTitle = 'Wijngeschiedenis';
        showBack = true;
        pageContent = renderWineHistoryPage();
        break;
      case 'friends':
        headerTitle = 'Vrienden';
        pageContent = renderFriendsPage();
        break;
    }

    var profileHtml = '';
    if (currentUser && currentPage !== 'login') {
      var avatar = currentUser.photoURL
        ? '<img src="' + currentUser.photoURL + '" class="header-avatar" />'
        : '<span class="header-avatar-initials">' + (currentUser.displayName || '?').charAt(0) + '</span>';
      profileHtml = '<button class="header-profile-btn" onclick="window.WijnApp.showProfileModal()">' + avatar + '</button>';
    }

    app.innerHTML =
      '<div class="toast-container"></div>' +
      '<header class="app-header">' +
        '<div class="header-content">' +
          (showBack ? '<button class="header-back" onclick="window.WijnApp.goBack()">\u2190</button>' : '') +
          '<span class="header-title">' + headerTitle + '</span>' +
          profileHtml +
        '</div>' +
      '</header>' +
      '<main class="page-content">' +
        pageContent +
      '</main>' +
      (!showBack ? renderBottomNav() : '');

    setTimeout(function() { initPage(); }, 0);
  }

  // ============================================
  // BOTTOM NAVIGATION
  // ============================================

  function renderBottomNav() {
    return '<nav class="bottom-nav">' +
      '<div class="nav-items">' +
        '<button class="nav-item ' + (currentPage === 'pairing' ? 'active' : '') + '" data-page="pairing" onclick="window.WijnApp.navigate(\'pairing\')">' +
          '<span class="nav-icon">\uD83C\uDF77</span>' +
          '<span class="nav-label">Pairing</span>' +
        '</button>' +
        '<button class="nav-item ' + (currentPage === 'cellar' ? 'active' : '') + '" data-page="cellar" onclick="window.WijnApp.navigate(\'cellar\')">' +
          '<span class="nav-icon">\uD83C\uDF7E</span>' +
          '<span class="nav-label">Kelder</span>' +
        '</button>' +
        '<button class="nav-item ' + (currentPage === 'addWine' ? 'active' : '') + '" data-page="addWine" onclick="window.WijnApp.navigate(\'addWine\')">' +
          '<span class="nav-icon">\u2795</span>' +
          '<span class="nav-label">Toevoegen</span>' +
        '</button>' +
        '<button class="nav-item ' + (currentPage === 'topWijnen' ? 'active' : '') + '" data-page="topWijnen" onclick="window.WijnApp.navigate(\'topWijnen\')">' +
          '<span class="nav-icon">\uD83C\uDFC6</span>' +
          '<span class="nav-label">Top</span>' +
        '</button>' +
        '<button class="nav-item ' + (currentPage === 'friends' ? 'active' : '') + '" onclick="window.WijnApp.navigate(\'friends\')">' +
          '<span class="nav-icon">\uD83D\uDC65</span>' +
          '<span class="nav-label">Vrienden</span>' +
        '</button>' +
      '</div>' +
    '</nav>';
  }

  // ============================================
  // PAGE INIT DISPATCHER
  // ============================================

  function initPage() {
    switch (currentPage) {
      case 'pairing':    initPairingPage();    break;
      case 'cellar':     initCellarPage();     break;
      case 'addWine':    initAddWinePage();    break;
      case 'wineDetail': initWineDetailPage(); break;
      case 'topWijnen':  initTopWijnenPage();  break;
      case 'wineHistory':initWineHistoryPage();break;
      case 'friends':    initFriendsPage();    break;
    }
  }

  // ============================================
  // PAIRING PAGE
  // ============================================

  function renderPairingPage() {
    var suggestions = PairingEngine ? PairingEngine.getSuggestions() : [];

    var chipsHtml = '';
    for (var i = 0; i < suggestions.length; i++) {
      chipsHtml += '<button class="suggestion-chip" onclick="window.WijnApp.searchPairing(\'' + escapeHtml(suggestions[i]) + '\')">' + escapeHtml(suggestions[i]) + '</button>';
    }

    return '<div class="pairing-hero">' +
      '<div class="pairing-hero-icon">\uD83C\uDF77\uD83C\uDF74</div>' +
      '<h1>Foodpairing</h1>' +
      '<p>Ontdek de perfecte wijn bij jouw gerecht</p>' +
    '</div>' +
    '<div class="search-container">' +
      '<div class="search-bar">' +
        '<span class="search-icon">\uD83D\uDD0D</span>' +
        '<input type="text" id="pairingSearch" placeholder="Wat ga je eten?" autocomplete="off" enterkeyhint="search" />' +
        '<button class="search-clear hidden" id="searchClear" onclick="window.WijnApp.clearSearch()">\u2715</button>' +
      '</div>' +
    '</div>' +
    '<div id="searchSuggestions" class="search-suggestions">' +
      '<div class="suggestions-label">Populair</div>' +
      '<div class="suggestion-chips">' + chipsHtml + '</div>' +
    '</div>' +
    '<div id="pairingResults"></div>';
  }

  function initPairingPage() {
    var input = document.getElementById('pairingSearch');
    var clearBtn = document.getElementById('searchClear');
    if (!input) return;

    input.addEventListener('input', function() {
      clearBtn.classList.toggle('hidden', !input.value);
    });

    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        searchPairing(input.value);
      }
    });
  }

  async function searchPairing(query) {
    if (!query || query.trim().length < 2) return;

    var input = document.getElementById('pairingSearch');
    if (input) input.value = query;

    var clearBtn = document.getElementById('searchClear');
    if (clearBtn) clearBtn.classList.remove('hidden');

    var suggestionsEl = document.getElementById('searchSuggestions');
    if (suggestionsEl) suggestionsEl.classList.add('hidden');

    if (WijnDB) {
      WijnDB.history.addSearch(query).catch(function() {});
    }

    var result = PairingEngine ? PairingEngine.findPairing(query) : null;

    var cellarWines = [];
    if (WijnDB) {
      try { cellarWines = await WijnDB.cellar.getAllWines(); } catch(e) {}
    }

    var cellarMatches = [];
    if (result && result.allWines && cellarWines.length > 0) {
      cellarMatches = CellarMatcher
        ? CellarMatcher.findMatches(result.allWines, cellarWines)
        : [];
    }

    renderPairingResult(result, cellarMatches, query);
  }

  function renderPairingResult(result, cellarMatches, query) {
    var container = document.getElementById('pairingResults');
    if (!container) return;

    if (!result) {
      container.innerHTML =
        '<div class="pairing-result">' +
          '<div class="result-card">' +
            '<div class="result-header">' +
              '<h2>Geen resultaat</h2>' +
              '<p>Probeer een ander gerecht</p>' +
            '</div>' +
            '<div class="result-advice">' +
              '<p class="result-explanation">We konden helaas geen specifieke wijn-match vinden. Probeer het met een ander gerecht of een andere omschrijving.</p>' +
            '</div>' +
          '</div>' +
        '</div>';
      return;
    }

    var cellarMatchHtml = '';
    if (cellarMatches.length > 0) {
      cellarMatchHtml =
        '<div class="cellar-match">' +
          '<div class="cellar-match-card">' +
            '<div class="cellar-match-icon">\u2705</div>' +
            '<div class="cellar-match-text">' +
              '<h3>In jouw kelder!</h3>' +
              '<p><strong>' + escapeHtml(cellarMatches[0].name) + '</strong></p>' +
              '<p class="stock-info">' + cellarMatches[0].stock + ' fles' + (cellarMatches[0].stock !== 1 ? 'sen' : '') + ' op voorraad</p>' +
            '</div>' +
          '</div>' +
        '</div>';
    } else {
      cellarMatchHtml =
        '<div class="cellar-match">' +
          '<div class="cellar-match-card no-cellar-match">' +
            '<div class="cellar-match-icon">\uD83D\uDD0E</div>' +
            '<div class="cellar-match-text">' +
              '<h3>Niet in je kelder</h3>' +
              '<p>Je hebt deze wijn nog niet in je virtuele kelder staan. Voeg hem toe!</p>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    var alternativesHtml = '';
    if (result.allWines && result.allWines.length > 1) {
      var altItems = '';
      var altWines = result.allWines.slice(1, 5);
      for (var i = 0; i < altWines.length; i++) {
        var wine = altWines[i];
        var detail = null;
        if (result.wineDetails) {
          for (var j = 0; j < result.wineDetails.length; j++) {
            if (result.wineDetails[j].name && result.wineDetails[j].name.toLowerCase().indexOf(wine.toLowerCase()) !== -1) {
              detail = result.wineDetails[j];
              break;
            }
          }
        }
        var type = detail ? detail.type : '';
        altItems +=
          '<div class="alternative-item">' +
            '<div class="alt-wine-dot ' + type + '"></div>' +
            '<span class="alt-wine-name">' + escapeHtml(wine) + '</span>' +
            (type ? '<span class="alt-wine-type">' + type + '</span>' : '') +
          '</div>';
      }
      alternativesHtml =
        '<div class="alternatives">' +
          '<div class="alternatives-title">Andere goede opties:</div>' +
          altItems +
        '</div>';
    }

    container.innerHTML =
      '<div class="pairing-result">' +
        '<div class="result-card">' +
          '<div class="result-header">' +
            '<h2>\uD83C\uDF77 Ons advies</h2>' +
            '<p>De beste match voor jouw gerecht</p>' +
          '</div>' +
          '<div class="result-advice">' +
            '<p class="result-dish">Je hebt <strong>' + escapeHtml(query) + '</strong>, daarbij past:</p>' +
            '<p class="result-wine-name">' + escapeHtml(result.topWine) + '</p>' +
            '<p class="result-explanation">' + escapeHtml(result.explanation || '') + '</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      cellarMatchHtml +
      alternativesHtml;
  }

  function clearSearch() {
    var input = document.getElementById('pairingSearch');
    if (input) { input.value = ''; input.focus(); }

    var clearBtn = document.getElementById('searchClear');
    if (clearBtn) clearBtn.classList.add('hidden');

    var suggestionsEl = document.getElementById('searchSuggestions');
    if (suggestionsEl) suggestionsEl.classList.remove('hidden');

    var results = document.getElementById('pairingResults');
    if (results) results.innerHTML = '';
  }

  // ============================================
  // CELLAR PAGE
  // ============================================

  function renderCellarPage() {
    return '<div id="cellarStats" class="cellar-header-stats"></div>' +
      '<div class="filter-tabs" id="filterTabs">' +
        '<button class="filter-tab ' + (cellarFilter === 'actief' ? 'active' : '') + '" onclick="window.WijnApp.filterCellar(\'actief\', this)">Actief</button>' +
        '<button class="filter-tab ' + (cellarFilter === 'rood' ? 'active' : '') + '" onclick="window.WijnApp.filterCellar(\'rood\', this)">Rood</button>' +
        '<button class="filter-tab ' + (cellarFilter === 'wit' ? 'active' : '') + '" onclick="window.WijnApp.filterCellar(\'wit\', this)">Wit</button>' +
        '<button class="filter-tab ' + (cellarFilter === 'ros\u00e9' ? 'active' : '') + '" onclick="window.WijnApp.filterCellar(\'ros\u00e9\', this)">Ros\u00e9</button>' +
        '<button class="filter-tab ' + (cellarFilter === 'mousserend' ? 'active' : '') + '" onclick="window.WijnApp.filterCellar(\'mousserend\', this)">Mousserend</button>' +
        '<button class="filter-tab ' + (cellarFilter === 'dessert' ? 'active' : '') + '" onclick="window.WijnApp.filterCellar(\'dessert\', this)">Dessert</button>' +
        '<button class="filter-tab ' + (cellarFilter === 'archief' ? 'active' : '') + '" onclick="window.WijnApp.filterCellar(\'archief\', this)">Archief</button>' +
      '</div>' +
      '<div id="cellarContent" class="cellar-grid"></div>';
  }

  async function initCellarPage() {
    await loadCellarStats();
    await loadCellarWines();
  }

  async function loadCellarStats() {
    var container = document.getElementById('cellarStats');
    if (!container) return;

    try {
      var stats = await WijnDB.cellar.getStats();
      var archivedWines = await WijnDB.cellar.getArchivedWines();
      container.innerHTML =
        '<div class="stat-card"><div class="stat-number">' + stats.totalWines + '</div><div class="stat-label">Wijnen</div></div>' +
        '<div class="stat-card"><div class="stat-number">' + stats.totalBottles + '</div><div class="stat-label">Flessen</div></div>' +
        '<div class="stat-card"><div class="stat-number">' + stats.inStock + '</div><div class="stat-label">Op voorraad</div></div>' +
        '<div class="stat-card"><div class="stat-number">' + archivedWines.length + '</div><div class="stat-label">Archief</div></div>';
    } catch(e) {
      container.innerHTML = '';
    }
  }

  async function loadCellarWines() {
    var container = document.getElementById('cellarContent');
    if (!container) return;

    try {
      var wines;
      if (cellarFilter === 'archief') {
        wines = await WijnDB.cellar.getArchivedWines();
      } else if (cellarFilter === 'actief') {
        wines = await WijnDB.cellar.getActiveWines();
      } else {
        wines = await WijnDB.cellar.getWinesByType(cellarFilter);
      }

      // Load ratings for these wines
      var wineIds = wines.map(function(w) { return w.id; });
      await loadReviewRatingsCache(wineIds);

      if (wines.length === 0) {
        var emptyTitle = 'Je kelder is leeg';
        var emptyText = 'Voeg je eerste wijn toe door op + Toevoegen te tikken.';
        if (cellarFilter === 'archief') {
          emptyTitle = 'Geen gearchiveerde wijnen';
          emptyText = 'Lege wijnen kun je archiveren vanuit de wijndetails.';
        } else if (cellarFilter !== 'actief') {
          emptyTitle = 'Geen ' + cellarFilter + 'e wijnen';
          emptyText = 'Je hebt nog geen ' + cellarFilter + 'e wijnen toegevoegd.';
        }

        container.innerHTML =
          '<div class="empty-state" style="grid-column: 1 / -1;">' +
            '<div class="empty-state-icon">\uD83C\uDF7E</div>' +
            '<h2>' + emptyTitle + '</h2>' +
            '<p>' + emptyText + '</p>' +
            (cellarFilter === 'actief' ? '<button class="btn btn-primary" onclick="window.WijnApp.navigate(\'addWine\')">\u2795 Eerste wijn toevoegen</button>' : '') +
          '</div>';
        container.className = '';
        return;
      }

      container.className = 'cellar-grid';
      var html = '';
      for (var i = 0; i < wines.length; i++) {
        html += renderWineCard(wines[i]);
      }
      container.innerHTML = html;
    } catch(e) {
      container.innerHTML = '<p style="padding:16px;color:var(--color-error);">Fout bij laden van kelder.</p>';
    }
  }

  function renderWineCard(wine) {
    var stockClass = wine.stock <= 0 ? 'low' : wine.stock <= 2 ? 'medium' : 'good';
    var ratingInfo = reviewRatingsCache[wine.id];
    var ratingHtml = '';
    if (ratingInfo) {
      ratingHtml = '<div class="wine-card-rating">' + renderMiniStars(ratingInfo.avg) + '</div>';
    }

    var badgeHtml = '';
    if (wine.archived) {
      badgeHtml = '<div class="wine-card-badge badge-archived">Archief</div>';
    } else if (wine.stock <= 0) {
      badgeHtml = '<div class="wine-card-badge badge-empty">Op</div>';
    }

    var drinkBtnHtml = '';
    if (wine.stock > 0 && !wine.archived) {
      drinkBtnHtml = '<button class="btn-drink" onclick="event.stopPropagation(); window.WijnApp.drinkWine(' + wine.id + ')">\uD83C\uDF77 Gedronken!</button>';
    }

    return '<div class="wine-card" onclick="window.WijnApp.navigate(\'wineDetail\', {wineId: ' + wine.id + '})">' +
      '<div class="wine-card-photo">' +
        (wine.photoBase64
          ? '<img src="' + wine.photoBase64 + '" alt="' + escapeHtml(wine.name) + '" loading="lazy" />'
          : '<div class="wine-card-placeholder">\uD83C\uDF77</div>') +
        badgeHtml +
      '</div>' +
      '<div class="wine-card-type-badge ' + (wine.type || '') + '"></div>' +
      '<div class="wine-card-info">' +
        '<div class="wine-card-name">' + escapeHtml(wine.name) + '</div>' +
        ratingHtml +
        '<div class="wine-card-meta">' + escapeHtml(wine.grape || '') + (wine.year ? ' \u00B7 ' + wine.year : '') + '</div>' +
        drinkBtnHtml +
        '<div class="stock-counter">' +
          '<button class="stock-btn" onclick="event.stopPropagation(); window.WijnApp.updateStock(' + wine.id + ', -1)">-</button>' +
          '<span class="stock-count ' + stockClass + '">' + (wine.stock || 0) + '</span>' +
          '<button class="stock-btn" onclick="event.stopPropagation(); window.WijnApp.updateStock(' + wine.id + ', 1)">+</button>' +
          '<span class="stock-label">fles' + ((wine.stock || 0) !== 1 ? 'sen' : '') + '</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function filterCellar(filter, btn) {
    cellarFilter = filter;
    document.querySelectorAll('.filter-tab').forEach(function(t) { t.classList.remove('active'); });
    if (btn) btn.classList.add('active');
    loadCellarWines();
  }

  async function updateStock(id, delta) {
    try {
      var wine = await WijnDB.cellar.updateStock(id, delta);
      if (wine) {
        if (currentPage === 'cellar') {
          await loadCellarStats();
          await loadCellarWines();
        } else if (currentPage === 'wineDetail') {
          render();
        }
      }
    } catch(e) {
      showToast('Fout bij bijwerken voorraad', 'error');
    }
  }

  // ============================================
  // ADD WINE PAGE
  // ============================================

  function renderAddWinePage() {
    var wine = editingWine || {};
    var currentStock = editingWine ? (editingWine.stock || 0) : addWineStock;
    var currentPhoto = editingWine ? editingWine.photoBase64 : (photoData ? photoData.base64 : null);

    var typeButtons = '';
    var types = ['rood', 'wit', 'ros\u00e9', 'mousserend', 'dessert'];
    for (var i = 0; i < types.length; i++) {
      var t = types[i];
      var sel = (editingWine ? wine.type === t : selectedWineType === t) ? 'selected' : '';
      var dotStyle = 'background: var(--color-' + (t === 'ros\u00e9' ? 'rose' : t) + ')';
      if (t === 'wit') dotStyle += '; border: 1px solid var(--color-border)';
      typeButtons +=
        '<button class="wine-type-btn ' + sel + '" data-type="' + t + '" onclick="window.WijnApp.selectWineType(\'' + t + '\', this)">' +
          '<div class="type-dot" style="' + dotStyle + '"></div>' +
          '<div class="type-label">' + t.charAt(0).toUpperCase() + t.slice(1) + '</div>' +
        '</button>';
    }

    return '<div class="add-wine-form">' +
      '<div class="photo-capture">' +
        '<div class="photo-preview" id="photoPreview" onclick="document.getElementById(\'photoInput\').click()">' +
          (currentPhoto
            ? '<img src="' + currentPhoto + '" alt="Etiket" />' +
              '<button class="photo-remove" onclick="event.stopPropagation(); window.WijnApp.removePhoto()">\u2715</button>'
            : '<div class="photo-preview-empty">' +
                '<div class="photo-preview-icon">\uD83D\uDCF7</div>' +
                '<div class="photo-preview-text">Tik om een foto van het etiket te maken</div>' +
              '</div>') +
        '</div>' +
        '<input type="file" id="photoInput" accept="image/*" capture="environment" style="display:none" onchange="window.WijnApp.handlePhoto(this)" />' +
      '</div>' +
      '<div class="form-group">' +
        '<label class="form-label">Naam *</label>' +
        '<input type="text" class="form-input" id="wineName" placeholder="Bijv. Ch\u00e2teau Margaux" value="' + escapeHtml(wine.name || '') + '" />' +
      '</div>' +
      '<div class="form-group">' +
        '<label class="form-label">Type</label>' +
        '<div class="wine-type-selector">' + typeButtons + '</div>' +
      '</div>' +
      '<div class="form-group">' +
        '<label class="form-label">Druif</label>' +
        '<input type="text" class="form-input" id="wineGrape" placeholder="Bijv. Cabernet Sauvignon" value="' + escapeHtml(wine.grape || '') + '" />' +
      '</div>' +
      '<div class="flex gap-12">' +
        '<div class="form-group flex-1">' +
          '<label class="form-label">Regio</label>' +
          '<input type="text" class="form-input" id="wineRegion" placeholder="Bijv. Bordeaux" value="' + escapeHtml(wine.region || '') + '" />' +
        '</div>' +
        '<div class="form-group flex-1">' +
          '<label class="form-label">Land</label>' +
          '<input type="text" class="form-input" id="wineCountry" placeholder="Bijv. Frankrijk" value="' + escapeHtml(wine.country || '') + '" />' +
        '</div>' +
      '</div>' +
      '<div class="flex gap-12">' +
        '<div class="form-group flex-1">' +
          '<label class="form-label">Jaar</label>' +
          '<input type="number" class="form-input" id="wineYear" placeholder="Bijv. 2020" min="1900" max="2099" value="' + (wine.year || '') + '" />' +
        '</div>' +
        '<div class="form-group flex-1">' +
          '<label class="form-label">Prijsklasse</label>' +
          '<select class="form-input" id="winePriceRange">' +
            '<option value="">Kies...</option>' +
            '<option value="budget"' + (wine.priceRange === 'budget' ? ' selected' : '') + '>Budget (&lt; \u20ac7)</option>' +
            '<option value="midden"' + (wine.priceRange === 'midden' ? ' selected' : '') + '>Midden (\u20ac7-15)</option>' +
            '<option value="premium"' + (wine.priceRange === 'premium' ? ' selected' : '') + '>Premium (&gt; \u20ac15)</option>' +
          '</select>' +
        '</div>' +
      '</div>' +
      '<div class="form-group">' +
        '<label class="form-label">Aantal flessen</label>' +
        '<div class="stock-counter-large">' +
          '<button class="stock-btn-large" onclick="window.WijnApp.adjustAddStock(-1)">-</button>' +
          '<div>' +
            '<div class="stock-count-large" id="addWineStock">' + currentStock + '</div>' +
            '<div class="stock-unit">' + (currentStock !== 1 ? 'flessen' : 'fles') + '</div>' +
          '</div>' +
          '<button class="stock-btn-large" onclick="window.WijnApp.adjustAddStock(1)">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="form-group">' +
        '<label class="form-label">Notities</label>' +
        '<textarea class="form-input" id="wineNotes" placeholder="Proefnotities, gelegenheid, etc.">' + escapeHtml(wine.notes || '') + '</textarea>' +
      '</div>' +
      '<button class="btn btn-primary btn-block mt-16" onclick="window.WijnApp.saveWine()">' +
        (editingWine ? '\u2714 Opslaan' : '\u2795 Toevoegen aan kelder') +
      '</button>' +
      (editingWine
        ? '<button class="btn btn-danger btn-block mt-8" onclick="window.WijnApp.deleteWine(' + editingWine.id + ')">\uD83D\uDDD1 Wijn verwijderen</button>'
        : '') +
    '</div>';
  }

  function initAddWinePage() {
    if (editingWine) {
      addWineStock = editingWine.stock || 0;
      selectedWineType = editingWine.type || '';
      photoData = editingWine.photoBase64 ? {
        base64: editingWine.photoBase64,
        mimeType: editingWine.photoMimeType
      } : null;
    } else if (!editingWine && currentPage === 'addWine') {
      if (!photoData) {
        addWineStock = 1;
        selectedWineType = '';
      }
    }
  }

  function selectWineType(type, btn) {
    selectedWineType = type;
    document.querySelectorAll('.wine-type-btn').forEach(function(b) { b.classList.remove('selected'); });
    if (btn) btn.classList.add('selected');
  }

  function adjustAddStock(delta) {
    addWineStock = Math.max(0, addWineStock + delta);
    var el = document.getElementById('addWineStock');
    if (el) {
      el.textContent = addWineStock;
      var unitEl = el.parentElement.querySelector('.stock-unit');
      if (unitEl) unitEl.textContent = addWineStock !== 1 ? 'flessen' : 'fles';
    }
  }

  async function handlePhoto(input) {
    if (!input.files || !input.files[0]) return;

    try {
      var result = await ImageService.compressImage(input.files[0]);
      photoData = result;

      var preview = document.getElementById('photoPreview');
      if (preview) {
        preview.innerHTML =
          '<img src="' + result.base64 + '" alt="Etiket" />' +
          '<button class="photo-remove" onclick="event.stopPropagation(); window.WijnApp.removePhoto()">\u2715</button>';
      }
    } catch(e) {
      showToast('Kon foto niet verwerken', 'error');
    }
  }

  function removePhoto() {
    photoData = null;
    var preview = document.getElementById('photoPreview');
    if (preview) {
      preview.innerHTML =
        '<div class="photo-preview-empty">' +
          '<div class="photo-preview-icon">\uD83D\uDCF7</div>' +
          '<div class="photo-preview-text">Tik om een foto van het etiket te maken</div>' +
        '</div>';
    }
    var input = document.getElementById('photoInput');
    if (input) input.value = '';
  }

  async function saveWine() {
    var name = document.getElementById('wineName').value.trim();
    if (!name) {
      showToast('Vul een naam in', 'error');
      return;
    }

    var wineData = {
      name: name,
      type: selectedWineType || 'rood',
      grape: document.getElementById('wineGrape').value.trim(),
      region: document.getElementById('wineRegion').value.trim(),
      country: document.getElementById('wineCountry').value.trim(),
      year: parseInt(document.getElementById('wineYear').value) || null,
      priceRange: document.getElementById('winePriceRange').value,
      stock: addWineStock,
      notes: document.getElementById('wineNotes').value.trim(),
      photoBase64: photoData ? photoData.base64 : null,
      photoMimeType: photoData ? photoData.mimeType : null
    };

    try {
      if (editingWine) {
        wineData.id = editingWine.id;
        wineData.dateAdded = editingWine.dateAdded;
        wineData.archived = editingWine.archived || false;
        await WijnDB.cellar.updateWine(wineData);
        showToast('Wijn bijgewerkt!', 'success');
      } else {
        await WijnDB.cellar.addWine(wineData);
        showToast('Wijn toegevoegd aan je kelder!', 'success');
      }

      editingWine = null;
      photoData = null;
      selectedWineType = '';
      addWineStock = 1;
      navigate('cellar');
    } catch(e) {
      showToast('Fout bij opslaan', 'error');
    }
  }

  async function deleteWine(id) {
    if (!confirm('Weet je zeker dat je deze wijn wilt verwijderen? Dit kan niet ongedaan worden.')) return;

    try {
      await WijnDB.cellar.deleteWine(id);
      showToast('Wijn verwijderd', 'success');
      editingWine = null;
      navigate('cellar');
    } catch(e) {
      showToast('Fout bij verwijderen', 'error');
    }
  }

  async function editWine(id) {
    try {
      var wine = await WijnDB.cellar.getWine(id);
      if (wine) {
        navigate('addWine', { wine: wine });
      }
    } catch(e) {
      showToast('Kon wijn niet laden', 'error');
    }
  }

  // ============================================
  // WINE DETAIL PAGE
  // ============================================

  function renderWineDetailPage() {
    return '<div id="wineDetailContent"><div class="loading-screen"><div class="loading-icon">\uD83C\uDF77</div><p>Laden...</p></div></div>';
  }

  async function initWineDetailPage() {
    var container = document.getElementById('wineDetailContent');
    if (!container || !currentWineId) return;

    try {
      var wine = await WijnDB.cellar.getWine(currentWineId);
      if (!wine) {
        container.innerHTML = '<div class="empty-state"><h2>Wijn niet gevonden</h2></div>';
        return;
      }

      var stockClass = wine.stock <= 0 ? 'low' : wine.stock <= 2 ? 'medium' : 'good';
      var stockPercent = Math.min(100, (wine.stock / 12) * 100);

      // Load reviews for this wine
      var reviews = [];
      try {
        reviews = await WijnDB.reviews.getReviewsForWine(wine.id);
      } catch(e) {}

      // Calculate average rating
      var avgRating = null;
      var ratingCount = 0;
      if (reviews.length > 0) {
        var ratedReviews = reviews.filter(function(r) { return r.rating; });
        if (ratedReviews.length > 0) {
          var sum = ratedReviews.reduce(function(s, r) { return s + r.rating; }, 0);
          avgRating = sum / ratedReviews.length;
          ratingCount = ratedReviews.length;
        }
      }

      // Check for fingerprint matches (other instances)
      var hasOtherInstances = false;
      if (wine.wineFingerprint) {
        try {
          var fingerprintMatches = await WijnDB.cellar.findByFingerprint(wine.wineFingerprint);
          hasOtherInstances = fingerprintMatches.length > 1;
        } catch(e) {}
      }

      // Build metadata grid
      var metaHtml = '';
      if (wine.grape) metaHtml += '<div class="meta-item"><div class="meta-label">Druif</div><div class="meta-value">' + escapeHtml(wine.grape) + '</div></div>';
      if (wine.region) metaHtml += '<div class="meta-item"><div class="meta-label">Regio</div><div class="meta-value">' + escapeHtml(wine.region) + '</div></div>';
      if (wine.country) metaHtml += '<div class="meta-item"><div class="meta-label">Land</div><div class="meta-value">' + escapeHtml(wine.country) + '</div></div>';
      if (wine.priceRange) metaHtml += '<div class="meta-item"><div class="meta-label">Prijsklasse</div><div class="meta-value">' + (wine.priceRange.charAt(0).toUpperCase() + wine.priceRange.slice(1)) + '</div></div>';

      // Build reviews section
      var reviewsHtml = '<div class="wine-detail-reviews">' +
        '<div class="reviews-header">' +
          '<h3>Beoordelingen</h3>' +
          '<button class="btn btn-small btn-primary" onclick="window.WijnApp.showReviewModal(' + wine.id + ')">+ Beoordeling</button>' +
        '</div>';

      if (avgRating !== null) {
        reviewsHtml += '<div class="reviews-avg">' +
          renderStars(avgRating, 'large') +
          '<span class="reviews-avg-text">' + avgRating.toFixed(1) + ' gemiddeld \u00B7 ' + ratingCount + ' beoordeling' + (ratingCount !== 1 ? 'en' : '') + '</span>' +
        '</div>';
      }

      if (reviews.length > 0) {
        for (var i = 0; i < reviews.length; i++) {
          var review = reviews[i];
          var personName = 'Onbekend';
          if (review.personId) {
            var person = personCache.find(function(p) { return p.id === review.personId; });
            if (person) personName = person.name;
          }

          reviewsHtml += '<div class="review-item">' +
            '<div class="review-item-header">' +
              '<span class="review-person">' + escapeHtml(personName) + '</span>' +
              (review.rating ? renderMiniStars(review.rating) : '') +
            '</div>' +
            (review.occasion ? '<div class="review-occasion">' + occasionLabel(review.occasion) + '</div>' : '') +
            (review.comment ? '<div class="review-comment">' + escapeHtml(review.comment) + '</div>' : '') +
            '<div class="review-footer">' +
              '<span class="review-date">' + formatDate(review.date) + '</span>' +
              '<button class="btn-text" onclick="window.WijnApp.showReviewModal(' + wine.id + ', ' + review.id + ')">Bewerken</button>' +
            '</div>' +
          '</div>';
        }
      } else {
        reviewsHtml += '<div class="reviews-empty"><p>Nog geen beoordelingen. Voeg de eerste toe!</p></div>';
      }

      if (hasOtherInstances && wine.wineFingerprint) {
        reviewsHtml += '<div class="reviews-history-link">' +
          '<button class="btn-text" onclick="window.WijnApp.navigate(\'wineHistory\', {wineId: ' + wine.id + ', fingerprint: \'' + escapeHtml(wine.wineFingerprint) + '\'})">' +
            '\uD83D\uDCDC Bekijk eerdere beoordelingen' +
          '</button>' +
        '</div>';
      }

      reviewsHtml += '</div>';

      // Build action buttons
      var actionsHtml = '<div class="detail-actions">' +
        '<button class="btn btn-secondary flex-1" onclick="window.WijnApp.editWine(' + wine.id + ')">\u270E Bewerken</button>';

      if (wine.stock <= 0 && !wine.archived) {
        actionsHtml += '<button class="btn btn-secondary flex-1" onclick="window.WijnApp.archiveWine(' + wine.id + ')">\uD83D\uDCE6 Archiveren</button>';
      }
      if (wine.archived) {
        actionsHtml += '<button class="btn btn-secondary flex-1" onclick="window.WijnApp.unarchiveWine(' + wine.id + ')">\u21A9 Terugzetten</button>';
      }
      actionsHtml += '<button class="btn btn-danger flex-1" onclick="window.WijnApp.deleteWine(' + wine.id + ')">\uD83D\uDDD1 Verwijderen</button>';
      actionsHtml += '</div>';

      container.innerHTML =
        '<div class="wine-detail-photo">' +
          (wine.photoBase64
            ? '<img src="' + wine.photoBase64 + '" alt="' + escapeHtml(wine.name) + '" />'
            : '<div class="wine-detail-placeholder">\uD83C\uDF77</div>') +
        '</div>' +
        '<div class="wine-detail-body">' +
          '<h1 class="wine-detail-name">' + escapeHtml(wine.name) + '</h1>' +
          '<div class="wine-detail-type">' +
            '<div class="alt-wine-dot ' + (wine.type || '') + '"></div>' +
            (wine.type ? wine.type.charAt(0).toUpperCase() + wine.type.slice(1) : 'Onbekend') +
            (wine.year ? ' \u00B7 ' + wine.year : '') +
          '</div>' +
          (metaHtml ? '<div class="wine-detail-meta">' + metaHtml + '</div>' : '') +
          '<div class="wine-detail-stock">' +
            '<h3>Voorraad</h3>' +
            '<div class="stock-counter-large">' +
              '<button class="stock-btn-large" onclick="window.WijnApp.updateStock(' + wine.id + ', -1)">-</button>' +
              '<div>' +
                '<div class="stock-count-large">' + (wine.stock || 0) + '</div>' +
                '<div class="stock-unit">' + ((wine.stock || 0) !== 1 ? 'flessen' : 'fles') + '</div>' +
              '</div>' +
              '<button class="stock-btn-large" onclick="window.WijnApp.updateStock(' + wine.id + ', 1)">+</button>' +
            '</div>' +
            '<div class="stock-bar">' +
              '<div class="stock-bar-fill ' + stockClass + '" style="width: ' + stockPercent + '%"></div>' +
            '</div>' +
          '</div>' +
          reviewsHtml +
          (wine.notes ? '<div class="wine-detail-notes"><h3>Notities</h3><p>' + escapeHtml(wine.notes) + '</p></div>' : '') +
          actionsHtml +
        '</div>';
    } catch(e) {
      container.innerHTML = '<div class="empty-state"><h2>Fout bij laden</h2><p>' + escapeHtml(e.message || '') + '</p></div>';
    }
  }

  async function archiveWine(id) {
    try {
      await WijnDB.cellar.archiveWine(id);
      showToast('Wijn gearchiveerd', 'success');
      render();
    } catch(e) {
      showToast('Fout bij archiveren', 'error');
    }
  }

  async function unarchiveWine(id) {
    try {
      await WijnDB.cellar.unarchiveWine(id);
      showToast('Wijn teruggezet', 'success');
      render();
    } catch(e) {
      showToast('Fout bij terugzetten', 'error');
    }
  }

  // ============================================
  // TOP WIJNEN PAGE
  // ============================================

  function renderTopWijnenPage() {
    return '<div class="top-hero">' +
      '<div class="top-hero-icon">\uD83C\uDFC6</div>' +
      '<h1>Top Wijnen</h1>' +
      '<p>De best beoordeelde wijnen in jouw kelder</p>' +
    '</div>' +
    '<div class="filter-tabs" id="topFilterTabs">' +
      '<button class="filter-tab ' + (topFilter === 'alle' ? 'active' : '') + '" onclick="window.WijnApp.filterTop(\'alle\', this)">Alle</button>' +
      '<button class="filter-tab ' + (topFilter === 'borrel' ? 'active' : '') + '" onclick="window.WijnApp.filterTop(\'borrel\', this)">\uD83E\uDD42 Borrel</button>' +
      '<button class="filter-tab ' + (topFilter === 'diner' ? 'active' : '') + '" onclick="window.WijnApp.filterTop(\'diner\', this)">\uD83C\uDF7D\uFE0F Diner</button>' +
      '<button class="filter-tab ' + (topFilter === 'feest' ? 'active' : '') + '" onclick="window.WijnApp.filterTop(\'feest\', this)">\uD83C\uDF89 Feest</button>' +
      '<button class="filter-tab ' + (topFilter === 'zomaar' ? 'active' : '') + '" onclick="window.WijnApp.filterTop(\'zomaar\', this)">\uD83D\uDE0A Zomaar</button>' +
    '</div>' +
    '<div id="topContent" class="top-list"></div>';
  }

  async function initTopWijnenPage() {
    await loadTopWines();
  }

  async function loadTopWines() {
    var container = document.getElementById('topContent');
    if (!container) return;

    try {
      var allReviews = await WijnDB.reviews.getAllReviews();

      // Filter by occasion if needed
      var filteredReviews = allReviews;
      if (topFilter !== 'alle') {
        filteredReviews = allReviews.filter(function(r) { return r.occasion === topFilter; });
      }

      // Group by wineId and calculate averages
      var wineScores = {};
      for (var i = 0; i < filteredReviews.length; i++) {
        var r = filteredReviews[i];
        if (!r.rating || !r.wineId) continue;
        if (!wineScores[r.wineId]) {
          wineScores[r.wineId] = { wineId: r.wineId, total: 0, count: 0 };
        }
        wineScores[r.wineId].total += r.rating;
        wineScores[r.wineId].count++;
      }

      var ranked = Object.values(wineScores)
        .map(function(s) { return { wineId: s.wineId, avg: s.total / s.count, count: s.count }; })
        .sort(function(a, b) {
          if (b.avg !== a.avg) return b.avg - a.avg;
          return b.count - a.count;
        })
        .slice(0, 20);

      if (ranked.length === 0) {
        container.innerHTML =
          '<div class="empty-state">' +
            '<div class="empty-state-icon">\uD83C\uDFC6</div>' +
            '<h2>Nog geen beoordelingen</h2>' +
            '<p>Beoordeel wijnen om de ranking te zien. Gebruik de "Gedronken!" knop of voeg beoordelingen toe bij een wijn.</p>' +
          '</div>';
        return;
      }

      // Load wine data for each ranked item
      var html = '';
      for (var j = 0; j < ranked.length; j++) {
        var item = ranked[j];
        var wine = null;
        try { wine = await WijnDB.cellar.getWine(item.wineId); } catch(e) {}
        if (!wine) continue;

        var rank = j + 1;
        var rankIcon = '';
        if (rank === 1) rankIcon = '\uD83E\uDD47';
        else if (rank === 2) rankIcon = '\uD83E\uDD48';
        else if (rank === 3) rankIcon = '\uD83E\uDD49';
        else rankIcon = '#' + rank;

        html += '<div class="top-item" onclick="window.WijnApp.navigate(\'wineDetail\', {wineId: ' + wine.id + '})">' +
          '<div class="top-rank">' + rankIcon + '</div>' +
          '<div class="top-photo">' +
            (wine.photoBase64
              ? '<img src="' + wine.photoBase64 + '" alt="' + escapeHtml(wine.name) + '" loading="lazy" />'
              : '<div class="top-photo-placeholder">\uD83C\uDF77</div>') +
          '</div>' +
          '<div class="top-info">' +
            '<div class="top-wine-name">' + escapeHtml(wine.name) + '</div>' +
            '<div class="top-wine-rating">' + renderMiniStars(item.avg) + '</div>' +
            '<div class="top-wine-meta">' + item.avg.toFixed(1) + ' gemiddeld \u00B7 ' + item.count + ' beoordeling' + (item.count !== 1 ? 'en' : '') + '</div>' +
          '</div>' +
        '</div>';
      }

      container.innerHTML = html;
    } catch(e) {
      container.innerHTML = '<p style="padding:16px;color:var(--color-error);">Fout bij laden van top wijnen.</p>';
    }
  }

  function filterTop(filter, btn) {
    topFilter = filter;
    document.querySelectorAll('#topFilterTabs .filter-tab').forEach(function(t) { t.classList.remove('active'); });
    if (btn) btn.classList.add('active');
    loadTopWines();
  }

  // ============================================
  // WINE HISTORY PAGE
  // ============================================

  function renderWineHistoryPage() {
    return '<div id="wineHistoryContent"><div class="loading-screen"><div class="loading-icon">\uD83C\uDF77</div><p>Laden...</p></div></div>';
  }

  async function initWineHistoryPage() {
    var container = document.getElementById('wineHistoryContent');
    if (!container) return;

    try {
      var wine = null;
      if (currentWineId) {
        wine = await WijnDB.cellar.getWine(currentWineId);
      }

      var fingerprint = currentWineFingerprint || (wine ? wine.wineFingerprint : null);
      if (!fingerprint) {
        container.innerHTML = '<div class="empty-state"><h2>Geen wijngeschiedenis beschikbaar</h2></div>';
        return;
      }

      // Get all reviews matching this fingerprint
      var reviews = await WijnDB.reviews.getReviewsByFingerprint(fingerprint);

      // Get all wine instances with this fingerprint
      var wineInstances = await WijnDB.cellar.findByFingerprint(fingerprint);
      var wineMap = {};
      for (var w = 0; w < wineInstances.length; w++) {
        wineMap[wineInstances[w].id] = wineInstances[w];
      }

      var html = '<div class="history-header">' +
        '<h2>' + escapeHtml(wine ? wine.name : 'Wijngeschiedenis') + '</h2>' +
        '<p>' + reviews.length + ' beoordeling' + (reviews.length !== 1 ? 'en' : '') + ' over ' + wineInstances.length + ' exempla' + (wineInstances.length !== 1 ? 'ren' : 'ar') + '</p>' +
      '</div>';

      if (reviews.length === 0) {
        html += '<div class="empty-state"><p>Geen beoordelingen gevonden voor deze wijn.</p></div>';
        container.innerHTML = html;
        return;
      }

      // Sort reviews by date descending
      reviews.sort(function(a, b) { return new Date(b.date) - new Date(a.date); });

      for (var i = 0; i < reviews.length; i++) {
        var review = reviews[i];
        var personName = 'Onbekend';
        if (review.personId) {
          var person = personCache.find(function(p) { return p.id === review.personId; });
          if (person) personName = person.name;
        }

        var instanceWine = wineMap[review.wineId];
        var instanceLabel = instanceWine ? escapeHtml(instanceWine.name) : 'Onbekend exemplaar';
        if (instanceWine && instanceWine.year) instanceLabel += ' (' + instanceWine.year + ')';

        html += '<div class="review-item">' +
          '<div class="review-item-header">' +
            '<span class="review-person">' + escapeHtml(personName) + '</span>' +
            (review.rating ? renderMiniStars(review.rating) : '') +
          '</div>' +
          (review.occasion ? '<div class="review-occasion">' + occasionLabel(review.occasion) + '</div>' : '') +
          (review.comment ? '<div class="review-comment">' + escapeHtml(review.comment) + '</div>' : '') +
          '<div class="review-footer">' +
            '<span class="review-date">' + formatDate(review.date) + '</span>' +
            '<span class="review-instance">' + instanceLabel + '</span>' +
          '</div>' +
        '</div>';
      }

      container.innerHTML = html;
    } catch(e) {
      container.innerHTML = '<div class="empty-state"><h2>Fout bij laden</h2></div>';
    }
  }

  // ============================================
  // MODAL SYSTEM
  // ============================================

  function showModal(html) {
    var existing = document.getElementById('modalOverlay');
    if (existing) existing.remove();

    var overlay = document.createElement('div');
    overlay.id = 'modalOverlay';
    overlay.className = 'modal-overlay';
    overlay.innerHTML =
      '<div class="modal-backdrop" onclick="window.WijnApp.closeModal()"></div>' +
      '<div class="modal-container">' +
        '<div class="modal-handle"></div>' +
        html +
      '</div>';

    document.body.appendChild(overlay);

    // Trigger animation
    requestAnimationFrame(function() {
      overlay.classList.add('modal-visible');
    });
  }

  function closeModal() {
    var overlay = document.getElementById('modalOverlay');
    if (overlay) {
      overlay.classList.remove('modal-visible');
      setTimeout(function() {
        overlay.remove();
      }, 300);
    }
    // Reset modal state
    currentModalWineId = null;
    editingReviewId = null;
    editingReviewDate = null;
    currentRating = 0;
    selectedOccasion = '';
    selectedPersonId = null;
    selectedPersonName = '';
  }

  // ============================================
  // REVIEW MODAL
  // ============================================

  async function showReviewModal(wineId, existingReviewId) {
    currentModalWineId = wineId;
    editingReviewId = null;
    editingReviewDate = null;
    currentRating = 0;
    selectedOccasion = '';
    selectedPersonId = null;
    selectedPersonName = '';

    var title = 'Beoordeling toevoegen';
    var deleteBtn = '';
    var personValue = '';
    var commentValue = '';

    if (existingReviewId) {
      try {
        var review = await WijnDB.reviews.getReview(existingReviewId);
        if (review) {
          editingReviewId = review.id;
          editingReviewDate = review.date;
          currentRating = review.rating || 0;
          selectedOccasion = review.occasion || '';
          title = 'Beoordeling bewerken';
          commentValue = review.comment || '';

          if (review.personId) {
            selectedPersonId = review.personId;
            var person = personCache.find(function(p) { return p.id === review.personId; });
            if (person) {
              selectedPersonName = person.name;
              personValue = person.name;
            }
          }

          deleteBtn = '<button class="btn btn-danger btn-block mt-8" onclick="window.WijnApp.deleteReview(' + review.id + ')">\uD83D\uDDD1 Verwijderen</button>';
        }
      } catch(e) {}
    }

    // Build star buttons
    var starsHtml = '';
    for (var s = 1; s <= 5; s++) {
      var starClass = s <= currentRating ? 'star-btn active' : 'star-btn';
      starsHtml += '<button class="' + starClass + '" data-rating="' + s + '" onclick="window.WijnApp.setRating(' + s + ')">' +
        (s <= currentRating ? '\u2605' : '\u2606') +
      '</button>';
    }

    // Build occasion chips
    var occasions = ['borrel', 'diner', 'feest', 'zomaar'];
    var occasionChipsHtml = '';
    for (var o = 0; o < occasions.length; o++) {
      var occ = occasions[o];
      var occSelected = selectedOccasion === occ ? 'selected' : '';
      occasionChipsHtml += '<button class="occasion-chip ' + occSelected + '" onclick="window.WijnApp.selectOccasion(\'' + occ + '\')">' + occasionLabel(occ) + '</button>';
    }

    var html =
      '<div class="modal-content">' +
        '<h2 class="modal-title">' + title + '</h2>' +
        '<div class="form-group">' +
          '<label class="form-label">Persoon</label>' +
          '<div class="person-autocomplete" id="personAutocomplete">' +
            '<input type="text" class="form-input" id="personInput" placeholder="Naam van de proever..." value="' + escapeHtml(personValue) + '" autocomplete="off" />' +
            '<div class="person-dropdown hidden" id="personDropdown"></div>' +
          '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">Beoordeling</label>' +
          '<div class="star-rating" id="starRating">' + starsHtml + '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">Gelegenheid</label>' +
          '<div class="occasion-chips">' + occasionChipsHtml + '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">Opmerking</label>' +
          '<textarea class="form-input" id="reviewComment" placeholder="Hoe smaakte de wijn?">' + escapeHtml(commentValue) + '</textarea>' +
        '</div>' +
        '<button class="btn btn-primary btn-block" onclick="window.WijnApp.saveReview()">Opslaan</button>' +
        deleteBtn +
      '</div>';

    showModal(html);

    // Initialize person autocomplete after modal is shown
    setTimeout(function() {
      initPersonAutocomplete();
    }, 50);
  }

  // ============================================
  // PERSON AUTOCOMPLETE
  // ============================================

  function initPersonAutocomplete() {
    var input = document.getElementById('personInput');
    var dropdown = document.getElementById('personDropdown');
    if (!input || !dropdown) return;

    input.addEventListener('input', function() {
      var query = input.value.trim().toLowerCase();
      selectedPersonId = null;
      selectedPersonName = input.value.trim();

      if (query.length === 0) {
        dropdown.classList.add('hidden');
        return;
      }

      var matches = personCache.filter(function(p) {
        return p.name.toLowerCase().indexOf(query) !== -1;
      });

      var html = '';
      for (var i = 0; i < matches.length; i++) {
        html += '<div class="person-option" data-id="' + matches[i].id + '" data-name="' + escapeHtml(matches[i].name) + '" onclick="window.WijnApp.selectPerson(' + matches[i].id + ', \'' + escapeHtml(matches[i].name).replace(/'/g, "\\'") + '\')">' +
          escapeHtml(matches[i].name) +
        '</div>';
      }

      // Check if exact match exists
      var exactMatch = personCache.find(function(p) { return p.name.toLowerCase() === query; });
      if (!exactMatch && query.length > 0) {
        html += '<div class="person-option person-option-new" onclick="window.WijnApp.addNewPerson(\'' + escapeHtml(input.value.trim()).replace(/'/g, "\\'") + '\')">' +
          '+ Nieuw: ' + escapeHtml(input.value.trim()) +
        '</div>';
      }

      if (html) {
        dropdown.innerHTML = html;
        dropdown.classList.remove('hidden');
      } else {
        dropdown.classList.add('hidden');
      }
    });

    input.addEventListener('focus', function() {
      if (input.value.trim().length > 0) {
        input.dispatchEvent(new Event('input'));
      }
    });

    // Close dropdown on outside click
    document.addEventListener('click', function(e) {
      if (!e.target.closest('#personAutocomplete')) {
        dropdown.classList.add('hidden');
      }
    });
  }

  function selectPerson(id, name) {
    selectedPersonId = id;
    selectedPersonName = name;
    var input = document.getElementById('personInput');
    if (input) input.value = name;
    var dropdown = document.getElementById('personDropdown');
    if (dropdown) dropdown.classList.add('hidden');
  }

  function addNewPerson(name) {
    selectedPersonId = null;
    selectedPersonName = name;
    var input = document.getElementById('personInput');
    if (input) input.value = name;
    var dropdown = document.getElementById('personDropdown');
    if (dropdown) dropdown.classList.add('hidden');
  }

  // ============================================
  // STAR RATING INTERACTION
  // ============================================

  function setRating(rating) {
    currentRating = rating;
    var container = document.getElementById('starRating');
    if (!container) return;

    var buttons = container.querySelectorAll('.star-btn');
    for (var i = 0; i < buttons.length; i++) {
      var starVal = i + 1;
      if (starVal <= rating) {
        buttons[i].classList.add('active');
        buttons[i].textContent = '\u2605';
      } else {
        buttons[i].classList.remove('active');
        buttons[i].textContent = '\u2606';
      }
    }
  }

  // ============================================
  // OCCASION SELECTION
  // ============================================

  function selectOccasion(occasion) {
    if (selectedOccasion === occasion) {
      selectedOccasion = '';
    } else {
      selectedOccasion = occasion;
    }

    var chips = document.querySelectorAll('.occasion-chip');
    chips.forEach(function(chip) {
      chip.classList.remove('selected');
    });

    if (selectedOccasion) {
      var activeChip = document.querySelector('.occasion-chip[onclick*="' + selectedOccasion + '"]');
      if (activeChip) activeChip.classList.add('selected');
    }
  }

  // ============================================
  // SAVE / DELETE REVIEW
  // ============================================

  async function saveReview() {
    if (!currentRating) {
      showToast('Geef een beoordeling met sterren', 'error');
      return;
    }

    try {
      // Get or create person
      var personId = selectedPersonId;
      if (!personId && selectedPersonName) {
        var person = await WijnDB.persons.addPerson(selectedPersonName);
        personId = person.id;
        personCache = await WijnDB.persons.getAllPersons();
      }

      var wine = await WijnDB.cellar.getWine(currentModalWineId);
      var reviewData = {
        wineId: currentModalWineId,
        wineFingerprint: wine ? wine.wineFingerprint : '',
        personId: personId,
        rating: currentRating,
        comment: document.getElementById('reviewComment').value.trim(),
        occasion: selectedOccasion
      };

      if (editingReviewId) {
        reviewData.id = editingReviewId;
        reviewData.date = editingReviewDate;
        await WijnDB.reviews.updateReview(reviewData);
      } else {
        await WijnDB.reviews.addReview(reviewData);
      }

      var savedWineId = currentModalWineId;
      closeModal();
      showToast('Beoordeling opgeslagen!', 'success');

      // Check if stock is now 0 and prompt archive
      if (wine && wine.stock <= 0 && !wine.archived) {
        showArchivePrompt(savedWineId);
      }

      render();
    } catch(e) {
      showToast('Fout bij opslaan beoordeling', 'error');
    }
  }

  async function deleteReview(reviewId) {
    if (!confirm('Weet je zeker dat je deze beoordeling wilt verwijderen?')) return;

    try {
      await WijnDB.reviews.deleteReview(reviewId);
      closeModal();
      showToast('Beoordeling verwijderd', 'success');
      render();
    } catch(e) {
      showToast('Fout bij verwijderen beoordeling', 'error');
    }
  }

  // ============================================
  // "GEDRONKEN!" FLOW
  // ============================================

  async function drinkWine(wineId) {
    try {
      // 1. Decrement stock
      var wine = await WijnDB.cellar.updateStock(wineId, -1);
      if (!wine) return;

      // 2. Update display if on cellar page
      if (currentPage === 'cellar') {
        await loadCellarStats();
        await loadCellarWines();
      }

      // 3. Show review modal
      showReviewModal(wineId);

    } catch(e) {
      showToast('Fout bij bijwerken voorraad', 'error');
    }
  }

  // ============================================
  // ARCHIVE PROMPT
  // ============================================

  function showArchivePrompt(wineId) {
    var html =
      '<div class="modal-content">' +
        '<h2 class="modal-title">Wijn is op!</h2>' +
        '<p style="text-align:center;margin-bottom:16px;">Je hebt geen flessen meer van deze wijn. Wil je hem archiveren?</p>' +
        '<div class="flex gap-12">' +
          '<button class="btn btn-secondary flex-1" onclick="window.WijnApp.closeModal()">Later</button>' +
          '<button class="btn btn-primary flex-1" onclick="window.WijnApp.archiveWine(' + wineId + '); window.WijnApp.closeModal()">Archiveren</button>' +
        '</div>' +
      '</div>';
    showModal(html);
  }

  // ============================================
  // LOGIN PAGE
  // ============================================

  function renderLoginPage() {
    return '<div class="login-page">' +
      '<div class="login-hero">' +
        '<div class="login-logo">\uD83C\uDF77</div>' +
        '<h1>Wijn-Tool</h1>' +
        '<p>Beheer je kelder, ontdek pairings<br>en deel met vrienden</p>' +
      '</div>' +
      '<div class="login-actions">' +
        '<button class="btn-google-signin" onclick="window.WijnApp.googleSignIn()">' +
          '<svg viewBox="0 0 24 24" width="20" height="20"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>' +
          'Inloggen met Google' +
        '</button>' +
      '</div>' +
    '</div>';
  }

  async function googleSignIn() {
    try {
      await signInWithGoogle();
    } catch(e) {
      showToast('Inloggen mislukt. Probeer opnieuw.', 'error');
    }
  }

  // ============================================
  // PROFILE MODAL
  // ============================================

  function showProfileModal() {
    if (!userProfile) return;
    var html =
      '<div class="modal-content">' +
        '<div class="profile-modal-header">' +
          (currentUser.photoURL
            ? '<img src="' + currentUser.photoURL + '" class="profile-modal-avatar" />'
            : '<div class="profile-modal-avatar-placeholder">' + (currentUser.displayName || '?').charAt(0) + '</div>') +
          '<h2>' + escapeHtml(currentUser.displayName || 'Gebruiker') + '</h2>' +
          '<p class="profile-email">' + escapeHtml(currentUser.email || '') + '</p>' +
        '</div>' +
        '<div class="profile-friend-code">' +
          '<div class="friend-code-label">Jouw vriendencode</div>' +
          '<div class="friend-code-value" id="friendCodeDisplay">' + escapeHtml(userProfile.friendCode || '') + '</div>' +
          '<button class="btn btn-secondary btn-small mt-8" onclick="window.WijnApp.copyFriendCode()">\uD83D\uDCCB Kopieer code</button>' +
        '</div>' +
        '<button class="btn btn-secondary btn-block mt-16" onclick="window.WijnApp.closeModal(); window.WijnApp.navigate(\'friends\')">\uD83D\uDC65 Vrienden beheren</button>' +
        '<button class="btn btn-danger btn-block mt-8" onclick="window.WijnApp.doSignOut()">Uitloggen</button>' +
      '</div>';
    showModal(html);
  }

  function copyFriendCode() {
    if (!userProfile) return;
    navigator.clipboard.writeText(userProfile.friendCode).then(function() {
      showToast('Code gekopieerd!', 'success');
    }).catch(function() {
      showToast('Code: ' + userProfile.friendCode, 'default', 5000);
    });
  }

  async function doSignOut() {
    closeModal();
    try {
      await signOutUser();
    } catch(e) {
      showToast('Uitloggen mislukt', 'error');
    }
  }

  // ============================================
  // FRIENDS PAGE
  // ============================================

  function renderFriendsPage() {
    return '<div id="friendsContent"><div class="loading-screen"><div class="loading-icon">\uD83D\uDC65</div><p>Laden...</p></div></div>';
  }

  async function initFriendsPage() {
    var container = document.getElementById('friendsContent');
    if (!container || !userProfile) return;

    var friends = userProfile.friends || [];

    var html =
      '<div class="friends-hero">' +
        '<h1>\uD83D\uDC65 Vrienden</h1>' +
        '<p>Koppel via een vriendencode</p>' +
      '</div>' +

      '<div class="friend-add-section">' +
        '<label class="form-label">Vriendencode invoeren</label>' +
        '<div class="friend-code-input-row">' +
          '<input type="text" class="form-input" id="friendCodeInput" placeholder="Bijv. AB1C2D" maxlength="6" style="text-transform:uppercase" />' +
          '<button class="btn btn-primary" onclick="window.WijnApp.addFriend()">Toevoegen</button>' +
        '</div>' +
      '</div>' +

      '<div class="friends-your-code">' +
        '<div class="friend-code-label">Jouw code \u2014 deel met vrienden</div>' +
        '<div class="friend-code-big">' + escapeHtml(userProfile.friendCode || '') + '</div>' +
        '<button class="btn btn-secondary btn-small" onclick="window.WijnApp.copyFriendCode()">\uD83D\uDCCB Kopieer</button>' +
      '</div>';

    if (friends.length === 0) {
      html += '<div class="empty-state"><div class="empty-state-icon">\uD83D\uDC65</div><h2>Nog geen vrienden</h2><p>Deel jouw code of voer de code van een vriend in.</p></div>';
    } else {
      html += '<div class="friends-list">';
      for (var i = 0; i < friends.length; i++) {
        var f = friends[i];
        html +=
          '<div class="friend-item">' +
            (f.photoURL
              ? '<img src="' + escapeHtml(f.photoURL) + '" class="friend-avatar" />'
              : '<div class="friend-avatar-placeholder">' + escapeHtml((f.displayName || '?').charAt(0)) + '</div>') +
            '<div class="friend-info">' +
              '<div class="friend-name">' + escapeHtml(f.displayName) + '</div>' +
            '</div>' +
            '<div class="friend-actions">' +
              '<button class="btn btn-small btn-secondary" onclick="window.WijnApp.viewFriendCellar(\'' + f.uid + '\', \'' + escapeHtml(f.displayName) + '\')">\uD83C\uDF7E Kelder</button>' +
              '<button class="btn btn-small btn-secondary" onclick="window.WijnApp.viewFriendTop(\'' + f.uid + '\', \'' + escapeHtml(f.displayName) + '\')">\uD83C\uDFC6 Top</button>' +
            '</div>' +
          '</div>';
      }
      html += '</div>';
    }

    container.innerHTML = html;
  }

  async function addFriend() {
    var input = document.getElementById('friendCodeInput');
    if (!input || !input.value.trim()) {
      showToast('Voer een code in', 'error');
      return;
    }
    try {
      var friend = await addFriendByCode(input.value.trim());
      // Refresh profile
      userProfile.friends = userProfile.friends || [];
      userProfile.friends.push({ uid: friend.uid, displayName: friend.displayName, photoURL: friend.photoURL });
      input.value = '';
      showToast(friend.displayName + ' toegevoegd als vriend!', 'success');
      await initFriendsPage();
    } catch(e) {
      showToast(e.message || 'Kon vriend niet toevoegen', 'error');
    }
  }

  async function viewFriendCellar(friendUid, friendName) {
    currentFriendUid = friendUid;
    navigate('cellar');
  }

  async function viewFriendTop(friendUid, friendName) {
    currentFriendUid = friendUid;
    navigate('topWijnen');
  }

  // ============================================
  // PUBLIC API
  // ============================================

  window.WijnApp = {
    navigate: navigate,
    goBack: goBack,
    searchPairing: searchPairing,
    clearSearch: clearSearch,
    filterCellar: filterCellar,
    updateStock: updateStock,
    selectWineType: selectWineType,
    adjustAddStock: adjustAddStock,
    handlePhoto: handlePhoto,
    removePhoto: removePhoto,
    saveWine: saveWine,
    deleteWine: deleteWine,
    editWine: editWine,
    archiveWine: archiveWine,
    unarchiveWine: unarchiveWine,
    drinkWine: drinkWine,
    showReviewModal: showReviewModal,
    saveReview: saveReview,
    deleteReview: deleteReview,
    setRating: setRating,
    selectOccasion: selectOccasion,
    selectPerson: selectPerson,
    addNewPerson: addNewPerson,
    filterTop: filterTop,
    showToast: showToast,
    closeModal: closeModal,
    googleSignIn: googleSignIn,
    doSignOut: doSignOut,
    showProfileModal: showProfileModal,
    copyFriendCode: copyFriendCode,
    addFriend: addFriend,
    viewFriendCellar: viewFriendCellar,
    viewFriendTop: viewFriendTop,
  };

  // ============================================
  // INIT
  // ============================================

onAuthChange(async function(user) {
  currentUser = user;
  if (user) {
    try {
      userProfile = await getOrCreateProfile(user);
    } catch(e) {
      userProfile = null;
    }
    if (currentPage === 'login') currentPage = 'pairing';
    await loadPersons();
    render();
  } else {
    userProfile = null;
    currentPage = 'login';
    render();
  }
});
