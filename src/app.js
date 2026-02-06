/* ============================================
   WIJN-TOOL - Hoofdapplicatie
   Vanilla JS Single Page Application
   ============================================ */

(function() {
  'use strict';

  // Current page state
  let currentPage = 'pairing';
  let currentWineId = null;
  let editingWine = null;

  // Toast system
  const toasts = [];

  function showToast(message, type = 'default', duration = 3000) {
    const container = document.querySelector('.toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // ============================================
  // ROUTING
  // ============================================

  function navigate(page, data) {
    currentPage = page;
    if (data) {
      if (data.wineId) currentWineId = data.wineId;
      if (data.wine) editingWine = data.wine;
    }
    render();
  }

  // ============================================
  // MAIN RENDER
  // ============================================

  function render() {
    const app = document.getElementById('app');

    let headerTitle = 'Wijn-Tool';
    let showBack = false;
    let pageContent = '';

    switch (currentPage) {
      case 'pairing':
        headerTitle = 'Wijn-Tool';
        pageContent = renderPairingPage();
        break;
      case 'cellar':
        headerTitle = 'Mijn Kelder';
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
    }

    app.innerHTML = `
      <div class="toast-container"></div>

      <header class="app-header">
        <div class="header-content">
          ${showBack ? `<button class="header-back" onclick="window.WijnApp.goBack()">&#8592;</button>` : ''}
          <span class="header-title">${headerTitle}</span>
        </div>
      </header>

      <main class="page-content">
        ${pageContent}
      </main>

      ${!showBack ? renderBottomNav() : ''}
    `;

    // Initialize page-specific logic after render
    setTimeout(() => initPage(), 0);
  }

  // ============================================
  // BOTTOM NAVIGATION
  // ============================================

  function renderBottomNav() {
    return `
      <nav class="bottom-nav">
        <div class="nav-items">
          <button class="nav-item ${currentPage === 'pairing' ? 'active' : ''}"
                  onclick="window.WijnApp.navigate('pairing')">
            <span class="nav-icon">&#127863;</span>
            <span class="nav-label">Pairing</span>
          </button>
          <button class="nav-item ${currentPage === 'cellar' ? 'active' : ''}"
                  onclick="window.WijnApp.navigate('cellar')">
            <span class="nav-icon">&#127870;</span>
            <span class="nav-label">Mijn Kelder</span>
          </button>
          <button class="nav-item ${currentPage === 'addWine' ? 'active' : ''}"
                  onclick="window.WijnApp.navigate('addWine')">
            <span class="nav-icon">&#10133;</span>
            <span class="nav-label">Toevoegen</span>
          </button>
        </div>
      </nav>
    `;
  }

  // ============================================
  // PAIRING PAGE
  // ============================================

  function renderPairingPage() {
    const suggestions = window.PairingEngine ? window.PairingEngine.getSuggestions() : [];

    return `
      <div class="pairing-hero">
        <div class="pairing-hero-icon">&#127863;&#127860;</div>
        <h1>Foodpairing</h1>
        <p>Ontdek de perfecte wijn bij jouw gerecht</p>
      </div>

      <div class="search-container">
        <div class="search-bar">
          <span class="search-icon">&#128269;</span>
          <input type="text"
                 id="pairingSearch"
                 placeholder="Wat ga je eten?"
                 autocomplete="off"
                 enterkeyhint="search" />
          <button class="search-clear hidden" id="searchClear" onclick="window.WijnApp.clearSearch()">&#10005;</button>
        </div>
      </div>

      <div id="searchSuggestions" class="search-suggestions">
        <div class="suggestions-label">Populair</div>
        <div class="suggestion-chips">
          ${suggestions.map(s => `
            <button class="suggestion-chip" onclick="window.WijnApp.searchPairing('${s}')">${s}</button>
          `).join('')}
        </div>
      </div>

      <div id="pairingResults"></div>
    `;
  }

  function initPairingPage() {
    const input = document.getElementById('pairingSearch');
    const clearBtn = document.getElementById('searchClear');
    if (!input) return;

    input.addEventListener('input', () => {
      clearBtn.classList.toggle('hidden', !input.value);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        searchPairing(input.value);
      }
    });
  }

  async function searchPairing(query) {
    if (!query || query.trim().length < 2) return;

    const input = document.getElementById('pairingSearch');
    if (input) input.value = query;

    const clearBtn = document.getElementById('searchClear');
    if (clearBtn) clearBtn.classList.remove('hidden');

    // Hide suggestions
    const suggestions = document.getElementById('searchSuggestions');
    if (suggestions) suggestions.classList.add('hidden');

    // Save to history
    if (window.WijnDB) {
      window.WijnDB.history.addSearch(query).catch(() => {});
    }

    // Get pairing result
    const result = window.PairingEngine ? window.PairingEngine.findPairing(query) : null;

    // Get cellar wines for matching
    let cellarWines = [];
    if (window.WijnDB) {
      try { cellarWines = await window.WijnDB.cellar.getAllWines(); } catch(e) {}
    }

    // Find cellar matches
    let cellarMatches = [];
    if (result && result.allWines && cellarWines.length > 0) {
      cellarMatches = window.CellarMatcher
        ? window.CellarMatcher.findMatches(result.allWines, cellarWines)
        : [];
    }

    renderPairingResult(result, cellarMatches, query);
  }

  function renderPairingResult(result, cellarMatches, query) {
    const container = document.getElementById('pairingResults');
    if (!container) return;

    if (!result) {
      container.innerHTML = `
        <div class="pairing-result">
          <div class="result-card">
            <div class="result-header">
              <h2>Geen resultaat</h2>
              <p>Probeer een ander gerecht</p>
            </div>
            <div class="result-advice">
              <p class="result-explanation">We konden helaas geen specifieke wijn-match vinden. Probeer het met een ander gerecht of een andere omschrijving.</p>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // Main recommendation
    container.innerHTML = `
      <div class="pairing-result">
        <div class="result-card">
          <div class="result-header">
            <h2>&#127863; Ons advies</h2>
            <p>De beste match voor jouw gerecht</p>
          </div>
          <div class="result-advice">
            <p class="result-dish">Je hebt <strong>${escapeHtml(query)}</strong>, daarbij past:</p>
            <p class="result-wine-name">${escapeHtml(result.topWine)}</p>
            <p class="result-explanation">${escapeHtml(result.explanation || '')}</p>
          </div>
        </div>
      </div>

      ${cellarMatches.length > 0 ? `
        <div class="cellar-match">
          <div class="cellar-match-card">
            <div class="cellar-match-icon">&#9989;</div>
            <div class="cellar-match-text">
              <h3>In jouw kelder!</h3>
              <p><strong>${escapeHtml(cellarMatches[0].name)}</strong></p>
              <p class="stock-info">${cellarMatches[0].stock} fles${cellarMatches[0].stock !== 1 ? 'sen' : ''} op voorraad</p>
            </div>
          </div>
        </div>
      ` : `
        <div class="cellar-match">
          <div class="cellar-match-card no-cellar-match">
            <div class="cellar-match-icon">&#128270;</div>
            <div class="cellar-match-text">
              <h3>Niet in je kelder</h3>
              <p>Je hebt deze wijn nog niet in je virtuele kelder staan. Voeg hem toe!</p>
            </div>
          </div>
        </div>
      `}

      ${result.allWines && result.allWines.length > 1 ? `
        <div class="alternatives">
          <div class="alternatives-title">Andere goede opties:</div>
          ${result.allWines.slice(1, 5).map(wine => {
            const detail = (result.wineDetails || []).find(d =>
              d.name && d.name.toLowerCase().includes(wine.toLowerCase())
            );
            const type = detail ? detail.type : '';
            return `
              <div class="alternative-item">
                <div class="alt-wine-dot ${type}"></div>
                <span class="alt-wine-name">${escapeHtml(wine)}</span>
                ${type ? `<span class="alt-wine-type">${type}</span>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}
    `;
  }

  function clearSearch() {
    const input = document.getElementById('pairingSearch');
    if (input) { input.value = ''; input.focus(); }

    const clearBtn = document.getElementById('searchClear');
    if (clearBtn) clearBtn.classList.add('hidden');

    const suggestions = document.getElementById('searchSuggestions');
    if (suggestions) suggestions.classList.remove('hidden');

    const results = document.getElementById('pairingResults');
    if (results) results.innerHTML = '';
  }

  // ============================================
  // CELLAR PAGE
  // ============================================

  function renderCellarPage() {
    return `
      <div id="cellarStats" class="cellar-header-stats"></div>

      <div class="filter-tabs" id="filterTabs">
        <button class="filter-tab active" data-filter="alle" onclick="window.WijnApp.filterCellar('alle', this)">Alle</button>
        <button class="filter-tab" data-filter="rood" onclick="window.WijnApp.filterCellar('rood', this)">Rood</button>
        <button class="filter-tab" data-filter="wit" onclick="window.WijnApp.filterCellar('wit', this)">Wit</button>
        <button class="filter-tab" data-filter="ros\u00e9" onclick="window.WijnApp.filterCellar('ros\u00e9', this)">Ros\u00e9</button>
        <button class="filter-tab" data-filter="mousserend" onclick="window.WijnApp.filterCellar('mousserend', this)">Mousserend</button>
        <button class="filter-tab" data-filter="dessert" onclick="window.WijnApp.filterCellar('dessert', this)">Dessert</button>
      </div>

      <div id="cellarContent" class="cellar-grid"></div>
    `;
  }

  let cellarFilter = 'alle';

  async function initCellarPage() {
    await loadCellarStats();
    await loadCellarWines();
  }

  async function loadCellarStats() {
    const container = document.getElementById('cellarStats');
    if (!container) return;

    try {
      const stats = await window.WijnDB.cellar.getStats();
      container.innerHTML = `
        <div class="stat-card">
          <div class="stat-number">${stats.totalWines}</div>
          <div class="stat-label">Wijnen</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${stats.totalBottles}</div>
          <div class="stat-label">Flessen</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${stats.inStock}</div>
          <div class="stat-label">Op voorraad</div>
        </div>
        ${Object.entries(stats.types).map(([type, count]) => `
          <div class="stat-card">
            <div class="stat-number">${count}</div>
            <div class="stat-label">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
          </div>
        `).join('')}
      `;
    } catch(e) {
      container.innerHTML = '';
    }
  }

  async function loadCellarWines() {
    const container = document.getElementById('cellarContent');
    if (!container) return;

    try {
      let wines = await window.WijnDB.cellar.getAllWines();

      if (cellarFilter !== 'alle') {
        wines = wines.filter(w => w.type === cellarFilter);
      }

      if (wines.length === 0) {
        container.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">&#127870;</div>
            <h2>${cellarFilter !== 'alle' ? 'Geen ' + cellarFilter + 'e wijnen' : 'Je kelder is leeg'}</h2>
            <p>${cellarFilter !== 'alle' ? 'Je hebt nog geen ' + cellarFilter + 'e wijnen toegevoegd.' : 'Voeg je eerste wijn toe door op + Toevoegen te tikken.'}</p>
            ${cellarFilter === 'alle' ? `
              <button class="btn btn-primary" onclick="window.WijnApp.navigate('addWine')">
                &#10133; Eerste wijn toevoegen
              </button>
            ` : ''}
          </div>
        `;
        container.className = '';
        return;
      }

      container.className = 'cellar-grid';
      container.innerHTML = wines.map(wine => renderWineCard(wine)).join('');
    } catch(e) {
      container.innerHTML = '<p style="padding:16px;color:red;">Fout bij laden van kelder.</p>';
    }
  }

  function renderWineCard(wine) {
    const stockClass = wine.stock <= 0 ? 'low' : wine.stock <= 2 ? 'medium' : 'good';

    return `
      <div class="wine-card" onclick="window.WijnApp.navigate('wineDetail', {wineId: ${wine.id}})">
        <div class="wine-card-photo">
          ${wine.photoBase64
            ? `<img src="${wine.photoBase64}" alt="${escapeHtml(wine.name)}" loading="lazy" />`
            : `<div class="wine-card-placeholder">&#127863;</div>`
          }
        </div>
        <div class="wine-card-type-badge ${wine.type || ''}"></div>
        <div class="wine-card-info">
          <div class="wine-card-name">${escapeHtml(wine.name)}</div>
          <div class="wine-card-meta">${escapeHtml(wine.grape || '')} ${wine.year ? '&middot; ' + wine.year : ''}</div>
          <div class="stock-counter">
            <button class="stock-btn" onclick="event.stopPropagation(); window.WijnApp.updateStock(${wine.id}, -1)">-</button>
            <span class="stock-count ${stockClass}">${wine.stock || 0}</span>
            <button class="stock-btn" onclick="event.stopPropagation(); window.WijnApp.updateStock(${wine.id}, 1)">+</button>
            <span class="stock-label">fles${(wine.stock || 0) !== 1 ? 'sen' : ''}</span>
          </div>
        </div>
      </div>
    `;
  }

  function filterCellar(filter, btn) {
    cellarFilter = filter;

    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    if (btn) btn.classList.add('active');

    loadCellarWines();
  }

  async function updateStock(id, delta) {
    try {
      const wine = await window.WijnDB.cellar.updateStock(id, delta);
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
    const wine = editingWine || {};

    return `
      <div class="add-wine-form">
        <div class="photo-capture">
          <div class="photo-preview" id="photoPreview" onclick="document.getElementById('photoInput').click()">
            ${wine.photoBase64
              ? `<img src="${wine.photoBase64}" alt="Etiket" />
                 <button class="photo-remove" onclick="event.stopPropagation(); window.WijnApp.removePhoto()">&#10005;</button>`
              : `<div class="photo-preview-empty">
                   <div class="photo-preview-icon">&#128247;</div>
                   <div class="photo-preview-text">Tik om een foto van het etiket te maken</div>
                 </div>`
            }
          </div>
          <input type="file"
                 id="photoInput"
                 accept="image/*"
                 capture="environment"
                 style="display:none"
                 onchange="window.WijnApp.handlePhoto(this)" />
        </div>

        <div class="form-group">
          <label class="form-label">Naam *</label>
          <input type="text" class="form-input" id="wineName" placeholder="Bijv. Ch\u00e2teau Margaux" value="${escapeHtml(wine.name || '')}" />
        </div>

        <div class="form-group">
          <label class="form-label">Type</label>
          <div class="wine-type-selector">
            ${['rood', 'wit', 'ros\u00e9', 'mousserend', 'dessert'].map(type => `
              <button class="wine-type-btn ${wine.type === type ? 'selected' : ''}"
                      data-type="${type}"
                      onclick="window.WijnApp.selectWineType('${type}', this)">
                <div class="type-dot" style="background: var(--color-${type === 'ros\u00e9' ? 'rose' : type})${type === 'wit' ? '; border: 1px solid var(--color-border)' : ''}"></div>
                <div class="type-label">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Druif</label>
          <input type="text" class="form-input" id="wineGrape" placeholder="Bijv. Cabernet Sauvignon" value="${escapeHtml(wine.grape || '')}" />
        </div>

        <div class="flex gap-12">
          <div class="form-group flex-1">
            <label class="form-label">Regio</label>
            <input type="text" class="form-input" id="wineRegion" placeholder="Bijv. Bordeaux" value="${escapeHtml(wine.region || '')}" />
          </div>
          <div class="form-group flex-1">
            <label class="form-label">Land</label>
            <input type="text" class="form-input" id="wineCountry" placeholder="Bijv. Frankrijk" value="${escapeHtml(wine.country || '')}" />
          </div>
        </div>

        <div class="flex gap-12">
          <div class="form-group flex-1">
            <label class="form-label">Jaar</label>
            <input type="number" class="form-input" id="wineYear" placeholder="Bijv. 2020" min="1900" max="2099" value="${wine.year || ''}" />
          </div>
          <div class="form-group flex-1">
            <label class="form-label">Prijsklasse</label>
            <select class="form-input" id="winePriceRange">
              <option value="">Kies...</option>
              <option value="budget" ${wine.priceRange === 'budget' ? 'selected' : ''}>Budget (&lt; \u20ac7)</option>
              <option value="midden" ${wine.priceRange === 'midden' ? 'selected' : ''}>Midden (\u20ac7-15)</option>
              <option value="premium" ${wine.priceRange === 'premium' ? 'selected' : ''}>Premium (&gt; \u20ac15)</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Aantal flessen</label>
          <div class="stock-counter-large">
            <button class="stock-btn-large" onclick="window.WijnApp.adjustAddStock(-1)">-</button>
            <div>
              <div class="stock-count-large" id="addWineStock">${wine.stock || 1}</div>
              <div class="stock-unit">fles${(wine.stock || 1) !== 1 ? 'sen' : ''}</div>
            </div>
            <button class="stock-btn-large" onclick="window.WijnApp.adjustAddStock(1)">+</button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Notities</label>
          <textarea class="form-input" id="wineNotes" placeholder="Proefnotities, gelegenheid, etc.">${escapeHtml(wine.notes || '')}</textarea>
        </div>

        <button class="btn btn-primary btn-block mt-16" onclick="window.WijnApp.saveWine()">
          ${editingWine ? '&#10004; Opslaan' : '&#10133; Toevoegen aan kelder'}
        </button>

        ${editingWine ? `
          <button class="btn btn-danger btn-block mt-8" onclick="window.WijnApp.deleteWine(${editingWine.id})">
            &#128465; Wijn verwijderen
          </button>
        ` : ''}
      </div>
    `;
  }

  let addWineStock = 1;
  let selectedWineType = '';
  let photoData = null;

  function initAddWinePage() {
    if (editingWine) {
      addWineStock = editingWine.stock || 1;
      selectedWineType = editingWine.type || '';
      photoData = editingWine.photoBase64 ? {
        base64: editingWine.photoBase64,
        mimeType: editingWine.photoMimeType
      } : null;
    } else {
      addWineStock = 1;
      selectedWineType = '';
      photoData = null;
    }
  }

  function selectWineType(type, btn) {
    selectedWineType = type;
    document.querySelectorAll('.wine-type-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  }

  function adjustAddStock(delta) {
    addWineStock = Math.max(0, addWineStock + delta);
    const el = document.getElementById('addWineStock');
    if (el) {
      el.textContent = addWineStock;
      el.nextElementSibling && (el.parentElement.querySelector('.stock-unit').textContent =
        addWineStock !== 1 ? 'flessen' : 'fles');
    }
  }

  async function handlePhoto(input) {
    if (!input.files || !input.files[0]) return;

    try {
      const result = await window.ImageService.compressImage(input.files[0]);
      photoData = result;

      const preview = document.getElementById('photoPreview');
      if (preview) {
        preview.innerHTML = `
          <img src="${result.base64}" alt="Etiket" />
          <button class="photo-remove" onclick="event.stopPropagation(); window.WijnApp.removePhoto()">&#10005;</button>
        `;
      }
    } catch(e) {
      showToast('Kon foto niet verwerken', 'error');
    }
  }

  function removePhoto() {
    photoData = null;
    const preview = document.getElementById('photoPreview');
    if (preview) {
      preview.innerHTML = `
        <div class="photo-preview-empty">
          <div class="photo-preview-icon">&#128247;</div>
          <div class="photo-preview-text">Tik om een foto van het etiket te maken</div>
        </div>
      `;
    }
    // Reset file input
    const input = document.getElementById('photoInput');
    if (input) input.value = '';
  }

  async function saveWine() {
    const name = document.getElementById('wineName').value.trim();
    if (!name) {
      showToast('Vul een naam in', 'error');
      return;
    }

    const wineData = {
      name,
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
        await window.WijnDB.cellar.updateWine(wineData);
        showToast('Wijn bijgewerkt!', 'success');
      } else {
        await window.WijnDB.cellar.addWine(wineData);
        showToast('Wijn toegevoegd aan je kelder!', 'success');
      }

      editingWine = null;
      navigate('cellar');
    } catch(e) {
      showToast('Fout bij opslaan', 'error');
    }
  }

  async function deleteWine(id) {
    if (!confirm('Weet je zeker dat je deze wijn wilt verwijderen?')) return;

    try {
      await window.WijnDB.cellar.deleteWine(id);
      showToast('Wijn verwijderd', 'success');
      editingWine = null;
      navigate('cellar');
    } catch(e) {
      showToast('Fout bij verwijderen', 'error');
    }
  }

  // ============================================
  // WINE DETAIL PAGE
  // ============================================

  function renderWineDetailPage() {
    return `<div id="wineDetailContent"><div class="loading-screen"><div class="loading-icon">&#127863;</div><p>Laden...</p></div></div>`;
  }

  async function initWineDetailPage() {
    const container = document.getElementById('wineDetailContent');
    if (!container || !currentWineId) return;

    try {
      const wine = await window.WijnDB.cellar.getWine(currentWineId);
      if (!wine) {
        container.innerHTML = '<div class="empty-state"><h2>Wijn niet gevonden</h2></div>';
        return;
      }

      const stockClass = wine.stock <= 0 ? 'low' : wine.stock <= 2 ? 'medium' : 'good';
      const stockPercent = Math.min(100, (wine.stock / 12) * 100);

      container.innerHTML = `
        <div class="wine-detail-photo">
          ${wine.photoBase64
            ? `<img src="${wine.photoBase64}" alt="${escapeHtml(wine.name)}" />`
            : `<div class="wine-detail-placeholder">&#127863;</div>`
          }
        </div>

        <div class="wine-detail-body">
          <h1 class="wine-detail-name">${escapeHtml(wine.name)}</h1>
          <div class="wine-detail-type">
            <div class="alt-wine-dot ${wine.type || ''}"></div>
            ${(wine.type || 'Onbekend').charAt(0).toUpperCase() + (wine.type || 'onbekend').slice(1)}
            ${wine.year ? ' &middot; ' + wine.year : ''}
          </div>

          <div class="wine-detail-meta">
            ${wine.grape ? `<div class="meta-item"><div class="meta-label">Druif</div><div class="meta-value">${escapeHtml(wine.grape)}</div></div>` : ''}
            ${wine.region ? `<div class="meta-item"><div class="meta-label">Regio</div><div class="meta-value">${escapeHtml(wine.region)}</div></div>` : ''}
            ${wine.country ? `<div class="meta-item"><div class="meta-label">Land</div><div class="meta-value">${escapeHtml(wine.country)}</div></div>` : ''}
            ${wine.priceRange ? `<div class="meta-item"><div class="meta-label">Prijsklasse</div><div class="meta-value">${wine.priceRange.charAt(0).toUpperCase() + wine.priceRange.slice(1)}</div></div>` : ''}
          </div>

          <div class="wine-detail-stock">
            <h3>Voorraad</h3>
            <div class="stock-counter-large">
              <button class="stock-btn-large" onclick="window.WijnApp.updateStock(${wine.id}, -1)">-</button>
              <div>
                <div class="stock-count-large">${wine.stock || 0}</div>
                <div class="stock-unit">${(wine.stock || 0) !== 1 ? 'flessen' : 'fles'}</div>
              </div>
              <button class="stock-btn-large" onclick="window.WijnApp.updateStock(${wine.id}, 1)">+</button>
            </div>
            <div class="stock-bar">
              <div class="stock-bar-fill ${stockClass}" style="width: ${stockPercent}%"></div>
            </div>
          </div>

          ${wine.notes ? `
            <div class="wine-detail-notes">
              <h3>Notities</h3>
              <p>${escapeHtml(wine.notes)}</p>
            </div>
          ` : ''}

          <div class="detail-actions">
            <button class="btn btn-secondary flex-1" onclick="window.WijnApp.editWine(${wine.id})">
              &#9998; Bewerken
            </button>
            <button class="btn btn-danger flex-1" onclick="window.WijnApp.deleteWine(${wine.id})">
              &#128465; Verwijderen
            </button>
          </div>
        </div>
      `;
    } catch(e) {
      container.innerHTML = '<div class="empty-state"><h2>Fout bij laden</h2></div>';
    }
  }

  async function editWine(id) {
    try {
      const wine = await window.WijnDB.cellar.getWine(id);
      if (wine) {
        navigate('addWine', { wine });
      }
    } catch(e) {
      showToast('Kon wijn niet laden', 'error');
    }
  }

  // ============================================
  // PAGE INIT DISPATCHER
  // ============================================

  function initPage() {
    switch (currentPage) {
      case 'pairing': initPairingPage(); break;
      case 'cellar': initCellarPage(); break;
      case 'addWine': initAddWinePage(); break;
      case 'wineDetail': initWineDetailPage(); break;
    }
  }

  function goBack() {
    editingWine = null;
    if (currentPage === 'wineDetail' || currentPage === 'addWine') {
      navigate('cellar');
    } else {
      navigate('pairing');
    }
  }

  // ============================================
  // UTILITY
  // ============================================

  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ============================================
  // PUBLIC API
  // ============================================

  window.WijnApp = {
    navigate,
    goBack,
    searchPairing,
    clearSearch,
    filterCellar,
    updateStock,
    selectWineType,
    adjustAddStock,
    handlePhoto,
    removePhoto,
    saveWine,
    deleteWine,
    editWine,
    showToast
  };

  // ============================================
  // INIT
  // ============================================

  // Wait for DB to be ready, then render
  window.WijnDB.open().then(() => {
    render();
  }).catch(() => {
    // Render anyway, some features may not work
    render();
  });

})();
