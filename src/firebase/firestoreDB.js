import { db, auth } from './config.js'
import {
  collection, doc, setDoc, getDoc, getDocs, deleteDoc
} from 'firebase/firestore'

function uid() {
  return auth.currentUser?.uid
}

function newId() {
  return Date.now()
}

function generateWineFingerprint(wine) {
  return [
    (wine.name   || '').toLowerCase().trim(),
    (wine.type   || '').toLowerCase().trim(),
    (wine.grape  || '').toLowerCase().trim(),
    (wine.region || '').toLowerCase().trim(),
    (wine.country|| '').toLowerCase().trim(),
    (wine.year   || '')
  ].join('|')
}

async function getAll(path) {
  const snap = await getDocs(collection(db, ...path.split('/')))
  return snap.docs.map(d => d.data())
}

async function getOne(path) {
  const snap = await getDoc(doc(db, ...path.split('/')))
  return snap.exists() ? snap.data() : null
}

async function save(path, data) {
  await setDoc(doc(db, ...path.split('/')), data)
  return data
}

async function remove(path) {
  await deleteDoc(doc(db, ...path.split('/')))
}

export const WijnDB = {
  open() { return Promise.resolve() },
  generateWineFingerprint,

  cellar: {
    async addWine(wine) {
      const id   = newId()
      const data = {
        ...wine,
        id,
        stock:            wine.stock || 1,
        archived:         false,
        wineFingerprint:  generateWineFingerprint(wine),
        dateAdded:        new Date().toISOString(),
        lastModified:     new Date().toISOString(),
      }
      return save(`users/${uid()}/cellar/${id}`, data)
    },

    async updateWine(wine) {
      wine.lastModified    = new Date().toISOString()
      wine.wineFingerprint = generateWineFingerprint(wine)
      return save(`users/${uid()}/cellar/${wine.id}`, wine)
    },

    async getWine(id) {
      return getOne(`users/${uid()}/cellar/${id}`)
    },

    async getAllWines(includeArchived = false) {
      const wines = await getAll(`users/${uid()}/cellar`)
      return (includeArchived ? wines : wines.filter(w => !w.archived))
        .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
    },

    async getActiveWines() {
      const wines = await getAll(`users/${uid()}/cellar`)
      return wines.filter(w => !w.archived)
        .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
    },

    async getArchivedWines() {
      const wines = await getAll(`users/${uid()}/cellar`)
      return wines.filter(w => w.archived === true)
        .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded))
    },

    async getWinesByType(type) {
      const wines = await getAll(`users/${uid()}/cellar`)
      return wines.filter(w => w.type === type && !w.archived)
    },

    async getInStockWines() {
      const wines = await getAll(`users/${uid()}/cellar`)
      return wines.filter(w => w.stock > 0 && !w.archived)
    },

    async updateStock(id, delta) {
      const wine = await this.getWine(id)
      if (!wine) return null
      wine.stock        = Math.max(0, (wine.stock || 0) + delta)
      wine.lastModified = new Date().toISOString()
      return save(`users/${uid()}/cellar/${id}`, wine)
    },

    async archiveWine(id) {
      const wine = await this.getWine(id)
      if (!wine) return null
      wine.archived     = true
      wine.lastModified = new Date().toISOString()
      return save(`users/${uid()}/cellar/${id}`, wine)
    },

    async unarchiveWine(id) {
      const wine = await this.getWine(id)
      if (!wine) return null
      wine.archived     = false
      wine.lastModified = new Date().toISOString()
      return save(`users/${uid()}/cellar/${id}`, wine)
    },

    async findByFingerprint(fingerprint) {
      const wines = await getAll(`users/${uid()}/cellar`)
      return wines.filter(w => w.wineFingerprint === fingerprint)
    },

    async deleteWine(id) {
      return remove(`users/${uid()}/cellar/${id}`)
    },

    async getStats() {
      const wines  = await getAll(`users/${uid()}/cellar`)
      const active = wines.filter(w => !w.archived)
      return {
        totalWines:   active.length,
        totalBottles: active.reduce((s, w) => s + (w.stock || 0), 0),
        inStock:      active.filter(w => w.stock > 0).length,
        archived:     wines.filter(w => w.archived).length,
        types:        active.reduce((t, w) => ({ ...t, [w.type]: (t[w.type] || 0) + 1 }), {}),
      }
    },
  },

  persons: {
    async addPerson(name) {
      const trimmed = name.trim()
      if (!trimmed) throw new Error('Naam is verplicht')
      const existing = await this.getPersonByName(trimmed)
      if (existing) return existing
      const id   = newId()
      const data = { id, name: trimmed }
      return save(`users/${uid()}/persons/${id}`, data)
    },

    async getAllPersons() {
      const all = await getAll(`users/${uid()}/persons`)
      return all.sort((a, b) => a.name.localeCompare(b.name, 'nl'))
    },

    async getPerson(id) {
      return getOne(`users/${uid()}/persons/${id}`)
    },

    async getPersonByName(name) {
      const all = await this.getAllPersons()
      return all.find(p => p.name.toLowerCase() === name.toLowerCase().trim()) || null
    },

    async updatePerson(person) {
      return save(`users/${uid()}/persons/${person.id}`, person)
    },

    async deletePerson(id) {
      return remove(`users/${uid()}/persons/${id}`)
    },
  },

  reviews: {
    async addReview(review) {
      const id   = newId()
      const data = { ...review, id, date: review.date || new Date().toISOString() }
      return save(`users/${uid()}/reviews/${id}`, data)
    },

    async updateReview(review) {
      return save(`users/${uid()}/reviews/${review.id}`, review)
    },

    async deleteReview(id) {
      return remove(`users/${uid()}/reviews/${id}`)
    },

    async getReview(id) {
      return getOne(`users/${uid()}/reviews/${id}`)
    },

    async getReviewsForWine(wineId) {
      const all = await getAll(`users/${uid()}/reviews`)
      return all.filter(r => r.wineId === wineId)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
    },

    async getReviewsByFingerprint(fingerprint) {
      const all = await getAll(`users/${uid()}/reviews`)
      return all.filter(r => r.wineFingerprint === fingerprint)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
    },

    async getReviewsByPerson(personId) {
      const all = await getAll(`users/${uid()}/reviews`)
      return all.filter(r => r.personId === personId)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
    },

    async getAllReviews() {
      return getAll(`users/${uid()}/reviews`)
    },

    async getAverageRating(wineId) {
      const reviews = await this.getReviewsForWine(wineId)
      const rated   = reviews.filter(r => r.rating)
      if (!rated.length) return null
      const sum = rated.reduce((s, r) => s + r.rating, 0)
      return { avg: sum / rated.length, count: rated.length }
    },

    async getTopRatedWines(limit = 20) {
      const all    = await getAll(`users/${uid()}/reviews`)
      const scores = {}
      for (const r of all) {
        if (!r.rating || !r.wineId) continue
        if (!scores[r.wineId]) scores[r.wineId] = { wineId: r.wineId, total: 0, count: 0 }
        scores[r.wineId].total += r.rating
        scores[r.wineId].count++
      }
      return Object.values(scores)
        .map(s => ({ ...s, avg: s.total / s.count }))
        .sort((a, b) => b.avg - a.avg || b.count - a.count)
        .slice(0, limit)
    },
  },

  history: {
    async addSearch(query) {
      const id = `s_${query.toLowerCase().replace(/\W+/g, '_').slice(0, 40)}`
      return save(`users/${uid()}/history/${id}`, {
        query,
        timestamp: new Date().toISOString(),
      })
    },

    async getRecent(limit = 10) {
      const all = await getAll(`users/${uid()}/history`)
      return all.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, limit)
    },

    async clearHistory() {
      const snap = await getDocs(collection(db, 'users', uid(), 'history'))
      await Promise.all(snap.docs.map(d => deleteDoc(d.ref)))
    },
  },
}
