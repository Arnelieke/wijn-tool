/* ============================================
   CELLAR MATCHER - Match pairing results met kelder
   ============================================ */

export const CellarMatcher = (function() {

  /**
   * Find matching wines in the user's cellar based on pairing recommendations
   * @param {Array} recommendedWines - Array of wine names/types from pairing engine
   * @param {Array} cellarWines - Array of wine objects from the user's cellar
   * @returns {Array} Matching cellar wines sorted by relevance
   */
  function findMatches(recommendedWines, cellarWines) {
    if (!cellarWines || cellarWines.length === 0) return [];
    if (!recommendedWines || recommendedWines.length === 0) return [];

    const inStockWines = cellarWines.filter(w => w.stock > 0);
    if (inStockWines.length === 0) return [];

    const matches = [];

    for (const cellarWine of inStockWines) {
      let bestScore = 0;

      for (let i = 0; i < recommendedWines.length; i++) {
        const recommended = recommendedWines[i];
        const recName = (typeof recommended === 'string' ? recommended : recommended.name || '').toLowerCase();
        const cellarName = (cellarWine.name || '').toLowerCase();
        const cellarGrape = (cellarWine.grape || '').toLowerCase();
        const cellarType = (cellarWine.type || '').toLowerCase();

        let score = 0;
        const positionBonus = Math.max(0, 10 - i * 2); // Higher position = more bonus

        // Exact grape match
        if (cellarGrape && recName.includes(cellarGrape)) {
          score = 100 + positionBonus;
        }
        // Exact name match
        else if (cellarName.includes(recName) || recName.includes(cellarName)) {
          score = 90 + positionBonus;
        }
        // Partial grape match (e.g., "cabernet" matches "cabernet sauvignon")
        else if (cellarGrape) {
          const grapeWords = cellarGrape.split(/\s+/);
          const recWords = recName.split(/\s+/);
          for (const gw of grapeWords) {
            if (gw.length > 3 && recWords.some(rw => rw.includes(gw) || gw.includes(rw))) {
              score = Math.max(score, 70 + positionBonus);
            }
          }
        }
        // Type match (same wine color/type)
        else if (typeof recommended === 'object' && recommended.type && cellarType === recommended.type) {
          score = Math.max(score, 30 + positionBonus);
        }

        bestScore = Math.max(bestScore, score);
      }

      if (bestScore > 0) {
        matches.push({
          wine: cellarWine,
          score: bestScore
        });
      }
    }

    return matches
      .sort((a, b) => b.score - a.score)
      .map(m => m.wine);
  }

  /**
   * Check if a specific wine type exists in the cellar
   * @param {string} type - Wine type (rood, wit, rosé, etc.)
   * @param {Array} cellarWines - Cellar wines
   * @returns {Array} Wines of that type in stock
   */
  function findByType(type, cellarWines) {
    if (!cellarWines || !type) return [];
    return cellarWines.filter(w =>
      w.stock > 0 && w.type && w.type.toLowerCase() === type.toLowerCase()
    );
  }

  return { findMatches, findByType };
})();
