/* ============================================
   DATABASE MODULE v2 - IndexedDB Wrapper
   Stores: cellarWines, persons, reviews,
           favoritePairings, searchHistory
   ============================================ */

export const WijnDB = (function() {
  const DB_NAME = 'WijnToolDB';
  const DB_VERSION = 2;
  let db = null;

  // === UTILITY ===
  function generateWineFingerprint(wine) {
    return [
      (wine.name || '').toLowerCase().trim(),
      (wine.type || '').toLowerCase().trim(),
      (wine.grape || '').toLowerCase().trim(),
      (wine.region || '').toLowerCase().trim(),
      (wine.country || '').toLowerCase().trim(),
      (wine.year || '')
    ].join('|');
  }

  // Open/create the database
  function open() {
    return new Promise((resolve, reject) => {
      if (db) { resolve(db); return; }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const database = event.target.result;
        const tx = event.target.transaction;

        // === V1 stores ===
        if (!database.objectStoreNames.contains('cellarWines')) {
          const wineStore = database.createObjectStore('cellarWines', {
            keyPath: 'id', autoIncrement: true
          });
          wineStore.createIndex('name', 'name', { unique: false });
          wineStore.createIndex('type', 'type', { unique: false });
          wineStore.createIndex('grape', 'grape', { unique: false });
          wineStore.createIndex('dateAdded', 'dateAdded', { unique: false });
        }

        if (!database.objectStoreNames.contains('favoritePairings')) {
          const pairingStore = database.createObjectStore('favoritePairings', {
            keyPath: 'id', autoIncrement: true
          });
          pairingStore.createIndex('dish', 'dish', { unique: false });
        }

        if (!database.objectStoreNames.contains('searchHistory')) {
          const historyStore = database.createObjectStore('searchHistory', {
            keyPath: 'id', autoIncrement: true
          });
          historyStore.createIndex('query', 'query', { unique: false });
          historyStore.createIndex('timestamp', 'timestamp', { unique: false });
        }

        // === V2 new stores ===
        if (!database.objectStoreNames.contains('persons')) {
          const personStore = database.createObjectStore('persons', {
            keyPath: 'id', autoIncrement: true
          });
          personStore.createIndex('name', 'name', { unique: true });

          // Seed default persons
          ['Janna', 'Kees', 'Marlene', 'Piet', 'Rieneke', 'Strydom', 'Truus'].forEach(name => {
            personStore.add({ name });
          });
        }

        if (!database.objectStoreNames.contains('reviews')) {
          const reviewStore = database.createObjectStore('reviews', {
            keyPath: 'id', autoIncrement: true
          });
          reviewStore.createIndex('wineId', 'wineId', { unique: false });
          reviewStore.createIndex('personId', 'personId', { unique: false });
          reviewStore.createIndex('wineFingerprint', 'wineFingerprint', { unique: false });
          reviewStore.createIndex('date', 'date', { unique: false });
        }

        // === V2 new indexes on existing cellarWines ===
        if (event.oldVersion < 2) {
          const wineStore = tx.objectStore('cellarWines');
          if (!wineStore.indexNames.contains('archived')) {
            wineStore.createIndex('archived', 'archived', { unique: false });
          }
          if (!wineStore.indexNames.contains('wineFingerprint')) {
            wineStore.createIndex('wineFingerprint', 'wineFingerprint', { unique: false });
          }
        }
      };

      request.onsuccess = (event) => {
        db = event.target.result;
        // Backfill fingerprints on existing wines
        backfillFingerprints().then(() => resolve(db)).catch(() => resolve(db));
      };

      request.onerror = (event) => {
        console.error('Database error:', event.target.error);
        reject(event.target.error);
      };
    });
  }

  // Backfill wineFingerprint on existing wines that don't have one
  async function backfillFingerprints() {
    if (!db) return;
    try {
      const wines = await getAll('cellarWines');
      for (const wine of wines) {
        if (!wine.wineFingerprint) {
          wine.wineFingerprint = generateWineFingerprint(wine);
          if (wine.archived === undefined) wine.archived = false;
          await put('cellarWines', wine);
        }
      }
    } catch(e) { /* ignore */ }
  }

  // === GENERIC CRUD ===

  function add(storeName, item) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.add(item);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function put(storeName, item) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.put(item);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function get(storeName, id) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const request = store.get(id);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  function getAll(storeName) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  function remove(storeName, id) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.delete(id);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  function clear(storeName) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // === CELLAR WINES ===

  const cellar = {
    async addWine(wine) {
      await open();
      const now = new Date().toISOString();
      const wineData = {
        ...wine,
        stock: wine.stock || 1,
        archived: false,
        wineFingerprint: generateWineFingerprint(wine),
        dateAdded: now,
        lastModified: now
      };
      const id = await add('cellarWines', wineData);
      return { ...wineData, id };
    },

    async updateWine(wine) {
      await open();
      wine.lastModified = new Date().toISOString();
      wine.wineFingerprint = generateWineFingerprint(wine);
      await put('cellarWines', wine);
      return wine;
    },

    async getWine(id) {
      await open();
      return get('cellarWines', id);
    },

    async getAllWines(includeArchived = false) {
      await open();
      const wines = await getAll('cellarWines');
      const filtered = includeArchived ? wines : wines.filter(w => !w.archived);
      return filtered.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    },

    async getActiveWines() {
      await open();
      const wines = await getAll('cellarWines');
      return wines.filter(w => !w.archived).sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    },

    async getArchivedWines() {
      await open();
      const wines = await getAll('cellarWines');
      return wines.filter(w => w.archived === true).sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    },

    async getWinesByType(type) {
      await open();
      const wines = await getAll('cellarWines');
      return wines.filter(w => w.type === type && !w.archived);
    },

    async getInStockWines() {
      await open();
      const wines = await getAll('cellarWines');
      return wines.filter(w => w.stock > 0 && !w.archived);
    },

    async updateStock(id, delta) {
      await open();
      const wine = await get('cellarWines', id);
      if (!wine) return null;
      wine.stock = Math.max(0, (wine.stock || 0) + delta);
      wine.lastModified = new Date().toISOString();
      await put('cellarWines', wine);
      return wine;
    },

    async archiveWine(id) {
      await open();
      const wine = await get('cellarWines', id);
      if (!wine) return null;
      wine.archived = true;
      wine.lastModified = new Date().toISOString();
      await put('cellarWines', wine);
      return wine;
    },

    async unarchiveWine(id) {
      await open();
      const wine = await get('cellarWines', id);
      if (!wine) return null;
      wine.archived = false;
      wine.lastModified = new Date().toISOString();
      await put('cellarWines', wine);
      return wine;
    },

    async findByFingerprint(fingerprint) {
      await open();
      const wines = await getAll('cellarWines');
      return wines.filter(w => w.wineFingerprint === fingerprint);
    },

    async deleteWine(id) {
      await open();
      return remove('cellarWines', id);
    },

    async getStats() {
      await open();
      const wines = await getAll('cellarWines');
      const active = wines.filter(w => !w.archived);
      const totalWines = active.length;
      const totalBottles = active.reduce((sum, w) => sum + (w.stock || 0), 0);
      const inStock = active.filter(w => w.stock > 0).length;
      const archived = wines.filter(w => w.archived).length;
      const types = {};
      active.forEach(w => {
        types[w.type] = (types[w.type] || 0) + 1;
      });
      return { totalWines, totalBottles, inStock, archived, types };
    }
  };

  // === PERSONS ===

  const persons = {
    async addPerson(name) {
      await open();
      const trimmed = name.trim();
      if (!trimmed) throw new Error('Naam is verplicht');
      try {
        const id = await add('persons', { name: trimmed });
        return { id, name: trimmed };
      } catch(e) {
        // Likely duplicate name
        const all = await getAll('persons');
        const existing = all.find(p => p.name.toLowerCase() === trimmed.toLowerCase());
        if (existing) return existing;
        throw e;
      }
    },

    async getAllPersons() {
      await open();
      const all = await getAll('persons');
      return all.sort((a, b) => a.name.localeCompare(b.name, 'nl'));
    },

    async getPerson(id) {
      await open();
      return get('persons', id);
    },

    async getPersonByName(name) {
      await open();
      const all = await getAll('persons');
      return all.find(p => p.name.toLowerCase() === name.toLowerCase().trim()) || null;
    },

    async updatePerson(person) {
      await open();
      await put('persons', person);
      return person;
    },

    async deletePerson(id) {
      await open();
      return remove('persons', id);
    }
  };

  // === REVIEWS ===

  const reviews = {
    async addReview(review) {
      await open();
      const now = new Date().toISOString();
      const reviewData = {
        ...review,
        date: review.date || now
      };
      const id = await add('reviews', reviewData);
      return { ...reviewData, id };
    },

    async updateReview(review) {
      await open();
      await put('reviews', review);
      return review;
    },

    async deleteReview(id) {
      await open();
      return remove('reviews', id);
    },

    async getReview(id) {
      await open();
      return get('reviews', id);
    },

    async getReviewsForWine(wineId) {
      await open();
      const all = await getAll('reviews');
      return all.filter(r => r.wineId === wineId).sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    async getReviewsByFingerprint(fingerprint) {
      await open();
      const all = await getAll('reviews');
      return all.filter(r => r.wineFingerprint === fingerprint).sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    async getReviewsByPerson(personId) {
      await open();
      const all = await getAll('reviews');
      return all.filter(r => r.personId === personId).sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    async getAverageRating(wineId) {
      await open();
      const all = await getAll('reviews');
      const wineReviews = all.filter(r => r.wineId === wineId && r.rating);
      if (wineReviews.length === 0) return null;
      const sum = wineReviews.reduce((s, r) => s + r.rating, 0);
      return { avg: sum / wineReviews.length, count: wineReviews.length };
    },

    async getAllReviews() {
      await open();
      return getAll('reviews');
    },

    async getTopRatedWines(limit = 20) {
      await open();
      const allReviews = await getAll('reviews');
      const wineScores = {};

      for (const review of allReviews) {
        if (!review.rating || !review.wineId) continue;
        if (!wineScores[review.wineId]) {
          wineScores[review.wineId] = { wineId: review.wineId, total: 0, count: 0 };
        }
        wineScores[review.wineId].total += review.rating;
        wineScores[review.wineId].count++;
      }

      return Object.values(wineScores)
        .map(s => ({ ...s, avg: s.total / s.count }))
        .sort((a, b) => {
          if (b.avg !== a.avg) return b.avg - a.avg;
          return b.count - a.count;
        })
        .slice(0, limit);
    }
  };

  // === SEARCH HISTORY ===

  const history = {
    async addSearch(query) {
      await open();
      const existing = await getAll('searchHistory');
      const duplicate = existing.find(h => h.query.toLowerCase() === query.toLowerCase());
      if (duplicate) {
        duplicate.timestamp = new Date().toISOString();
        await put('searchHistory', duplicate);
        return;
      }
      await add('searchHistory', { query, timestamp: new Date().toISOString() });
      if (existing.length >= 20) {
        const oldest = existing.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))[0];
        if (oldest) await remove('searchHistory', oldest.id);
      }
    },

    async getRecent(limit = 10) {
      await open();
      const all = await getAll('searchHistory');
      return all.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, limit);
    },

    async clearHistory() {
      await open();
      return clear('searchHistory');
    }
  };

  // Initialize
  open().catch(err => console.error('DB init failed:', err));

  return { open, cellar, history, persons, reviews, generateWineFingerprint };
})();
