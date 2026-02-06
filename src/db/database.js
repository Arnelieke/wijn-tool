/* ============================================
   DATABASE MODULE - IndexedDB Wrapper
   Lightweight Dexie-like API without dependencies
   ============================================ */

window.WijnDB = (function() {
  const DB_NAME = 'WijnToolDB';
  const DB_VERSION = 1;
  let db = null;

  // Open/create the database
  function open() {
    return new Promise((resolve, reject) => {
      if (db) { resolve(db); return; }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const database = event.target.result;

        // Cellar wines store
        if (!database.objectStoreNames.contains('cellarWines')) {
          const wineStore = database.createObjectStore('cellarWines', {
            keyPath: 'id',
            autoIncrement: true
          });
          wineStore.createIndex('name', 'name', { unique: false });
          wineStore.createIndex('type', 'type', { unique: false });
          wineStore.createIndex('grape', 'grape', { unique: false });
          wineStore.createIndex('dateAdded', 'dateAdded', { unique: false });
        }

        // Favorite pairings store
        if (!database.objectStoreNames.contains('favoritePairings')) {
          const pairingStore = database.createObjectStore('favoritePairings', {
            keyPath: 'id',
            autoIncrement: true
          });
          pairingStore.createIndex('dish', 'dish', { unique: false });
        }

        // Search history store
        if (!database.objectStoreNames.contains('searchHistory')) {
          const historyStore = database.createObjectStore('searchHistory', {
            keyPath: 'id',
            autoIncrement: true
          });
          historyStore.createIndex('query', 'query', { unique: false });
          historyStore.createIndex('timestamp', 'timestamp', { unique: false });
        }
      };

      request.onsuccess = (event) => {
        db = event.target.result;
        resolve(db);
      };

      request.onerror = (event) => {
        console.error('Database error:', event.target.error);
        reject(event.target.error);
      };
    });
  }

  // Generic transaction helper
  function getStore(storeName, mode) {
    return open().then(database => {
      const tx = database.transaction(storeName, mode);
      return tx.objectStore(storeName);
    });
  }

  // Generic CRUD operations
  function add(storeName, item) {
    return open().then(database => {
      return new Promise((resolve, reject) => {
        const tx = database.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const request = store.add(item);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    });
  }

  function put(storeName, item) {
    return open().then(database => {
      return new Promise((resolve, reject) => {
        const tx = database.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const request = store.put(item);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    });
  }

  function get(storeName, id) {
    return open().then(database => {
      return new Promise((resolve, reject) => {
        const tx = database.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const request = store.get(id);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    });
  }

  function getAll(storeName) {
    return open().then(database => {
      return new Promise((resolve, reject) => {
        const tx = database.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result || []);
        request.onerror = () => reject(request.error);
      });
    });
  }

  function remove(storeName, id) {
    return open().then(database => {
      return new Promise((resolve, reject) => {
        const tx = database.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const request = store.delete(id);
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    });
  }

  function clear(storeName) {
    return open().then(database => {
      return new Promise((resolve, reject) => {
        const tx = database.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const request = store.clear();
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    });
  }

  // === CELLAR WINES ===

  const cellar = {
    async addWine(wine) {
      const now = new Date().toISOString();
      const wineData = {
        ...wine,
        stock: wine.stock || 1,
        dateAdded: now,
        lastModified: now
      };
      const id = await add('cellarWines', wineData);
      return { ...wineData, id };
    },

    async updateWine(wine) {
      wine.lastModified = new Date().toISOString();
      await put('cellarWines', wine);
      return wine;
    },

    async getWine(id) {
      return get('cellarWines', id);
    },

    async getAllWines() {
      const wines = await getAll('cellarWines');
      return wines.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    },

    async getWinesByType(type) {
      const wines = await getAll('cellarWines');
      return wines.filter(w => w.type === type);
    },

    async getInStockWines() {
      const wines = await getAll('cellarWines');
      return wines.filter(w => w.stock > 0);
    },

    async updateStock(id, delta) {
      const wine = await get('cellarWines', id);
      if (!wine) return null;
      wine.stock = Math.max(0, (wine.stock || 0) + delta);
      wine.lastModified = new Date().toISOString();
      await put('cellarWines', wine);
      return wine;
    },

    async deleteWine(id) {
      return remove('cellarWines', id);
    },

    async getStats() {
      const wines = await getAll('cellarWines');
      const totalWines = wines.length;
      const totalBottles = wines.reduce((sum, w) => sum + (w.stock || 0), 0);
      const inStock = wines.filter(w => w.stock > 0).length;
      const types = {};
      wines.forEach(w => {
        types[w.type] = (types[w.type] || 0) + 1;
      });
      return { totalWines, totalBottles, inStock, types };
    }
  };

  // === SEARCH HISTORY ===

  const history = {
    async addSearch(query) {
      const existing = await getAll('searchHistory');
      const duplicate = existing.find(h => h.query.toLowerCase() === query.toLowerCase());
      if (duplicate) {
        duplicate.timestamp = new Date().toISOString();
        await put('searchHistory', duplicate);
        return;
      }
      await add('searchHistory', {
        query,
        timestamp: new Date().toISOString()
      });
      // Keep max 20 entries
      if (existing.length >= 20) {
        const oldest = existing.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))[0];
        if (oldest) await remove('searchHistory', oldest.id);
      }
    },

    async getRecent(limit = 10) {
      const all = await getAll('searchHistory');
      return all
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        .slice(0, limit);
    },

    async clearHistory() {
      return clear('searchHistory');
    }
  };

  // Initialize on load
  open().catch(err => console.error('DB init failed:', err));

  return { open, cellar, history };
})();
