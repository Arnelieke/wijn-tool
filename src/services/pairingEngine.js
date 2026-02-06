/* ============================================
   PAIRING ENGINE - Core foodpairing algoritme
   3-laags score systeem:
   1. Directe gerecht-wijn mapping
   2. Categorie-gebaseerde regels
   3. Profiel scoring met modifiers
   ============================================ */

window.PairingEngine = (function() {

  /**
   * Main pairing function - finds the best wines for a dish
   * @param {string} query - User's dish input
   * @returns {Object} Pairing result with recommendations
   */
  function findPairing(query) {
    if (!query || query.trim().length < 2) return null;

    const normalizedQuery = query.toLowerCase().trim();
    const rules = window.PairingRules;
    const wines = window.WineData ? window.WineData.wines : [];

    // Step 1: Try direct pairing match
    const directResult = tryDirectMatch(normalizedQuery, rules.directPairings);
    if (directResult) {
      return {
        type: 'direct',
        dish: query,
        topWine: directResult.wines[0],
        allWines: directResult.wines,
        explanation: directResult.explanation,
        wineDetails: getWineDetails(directResult.wines, wines)
      };
    }

    // Step 2: Try category-based match
    const categoryResult = tryCategoryMatch(normalizedQuery, rules.categoryRules);
    if (categoryResult) {
      // Apply cooking method and sauce modifiers
      const modifiedProfile = applyModifiers(normalizedQuery, categoryResult.profiles, rules);

      // Score wines from database
      const scoredWines = scoreWines(wines, categoryResult.wineTypes, modifiedProfile);
      const topPicks = categoryResult.topPicks || [];

      // Combine top picks with scored wines
      const combinedWines = [...new Set([...topPicks, ...scoredWines.map(w => w.name)])];

      return {
        type: 'category',
        dish: query,
        topWine: combinedWines[0] || categoryResult.topPicks[0],
        allWines: combinedWines.slice(0, 6),
        explanation: categoryResult.explanation,
        category: categoryResult.foodCategory,
        wineDetails: getWineDetails(combinedWines.slice(0, 6), wines)
      };
    }

    // Step 3: Fuzzy match - try keywords from food categories
    const fuzzyResult = tryFuzzyMatch(normalizedQuery);
    if (fuzzyResult) {
      return {
        type: 'fuzzy',
        dish: query,
        topWine: fuzzyResult.wines[0],
        allWines: fuzzyResult.wines,
        explanation: fuzzyResult.explanation,
        wineDetails: getWineDetails(fuzzyResult.wines, wines)
      };
    }

    // Step 4: Generic fallback based on detected keywords
    return getGenericRecommendation(normalizedQuery, wines);
  }

  /**
   * Try to find a direct pairing match
   */
  function tryDirectMatch(query, directPairings) {
    if (!directPairings) return null;

    // Exact match
    if (directPairings[query]) {
      return directPairings[query];
    }

    // Partial match - find the best matching key
    let bestMatch = null;
    let bestMatchLength = 0;

    for (const [dish, pairing] of Object.entries(directPairings)) {
      if (query.includes(dish) || dish.includes(query)) {
        // Prefer longer matches (more specific)
        if (dish.length > bestMatchLength) {
          bestMatch = pairing;
          bestMatchLength = dish.length;
        }
      }
    }

    // Also try matching individual words for multi-word queries
    if (!bestMatch) {
      const queryWords = query.split(/\s+/).filter(w => w.length > 3);
      for (const [dish, pairing] of Object.entries(directPairings)) {
        for (const word of queryWords) {
          if (dish.includes(word)) {
            if (dish.length > bestMatchLength) {
              bestMatch = pairing;
              bestMatchLength = dish.length;
            }
          }
        }
      }
    }

    return bestMatch;
  }

  /**
   * Try to match against category rules
   */
  function tryCategoryMatch(query, categoryRules) {
    if (!categoryRules) return null;
    const categories = window.FoodCategories;
    if (!categories) return null;

    // Detect which food category the query belongs to
    const detectedCategory = detectFoodCategory(query, categories);
    if (!detectedCategory) return null;

    // Find matching category rule
    for (const rule of categoryRules) {
      if (detectedCategory.startsWith(rule.foodCategory) ||
          rule.foodCategory.startsWith(detectedCategory)) {
        return rule;
      }
    }

    // Try partial category match
    const categoryParts = detectedCategory.split('.');
    for (const rule of categoryRules) {
      const ruleParts = rule.foodCategory.split('.');
      if (categoryParts[0] === ruleParts[0]) {
        return rule;
      }
    }

    return null;
  }

  /**
   * Detect the food category from a query
   */
  function detectFoodCategory(query, categories) {
    let bestMatch = null;
    let bestDepth = 0;

    function searchCategory(obj, path) {
      // Check keywords at this level
      if (obj.keywords) {
        for (const keyword of obj.keywords) {
          if (query.includes(keyword)) {
            const depth = path.split('.').length + keyword.length;
            if (depth > bestDepth) {
              bestMatch = path;
              bestDepth = depth;
            }
          }
        }
      }

      // Check subcategories
      if (obj.subcategories) {
        for (const [subName, subKeywords] of Object.entries(obj.subcategories)) {
          if (Array.isArray(subKeywords)) {
            for (const kw of subKeywords) {
              if (query.includes(kw)) {
                const depth = path.split('.').length + 1 + kw.length;
                if (depth > bestDepth) {
                  bestMatch = path + '.' + subName;
                  bestDepth = depth;
                }
              }
            }
          }
        }
      }

      // Check types
      if (obj.types) {
        for (const [typeName, typeKeywords] of Object.entries(obj.types)) {
          if (Array.isArray(typeKeywords)) {
            for (const kw of typeKeywords) {
              if (query.includes(kw)) {
                const depth = path.split('.').length + 1 + kw.length;
                if (depth > bestDepth) {
                  bestMatch = path + '.types.' + typeName;
                  bestDepth = depth;
                }
              }
            }
          }
        }
      }

      // Check sauzen
      if (obj.sauzen) {
        for (const [sausName, sausKeywords] of Object.entries(obj.sauzen)) {
          if (Array.isArray(sausKeywords)) {
            for (const kw of sausKeywords) {
              if (query.includes(kw)) {
                const depth = path.split('.').length + 1 + kw.length;
                if (depth > bestDepth) {
                  bestMatch = path + '.sauzen.' + sausName;
                  bestDepth = depth;
                }
              }
            }
          }
        }
      }

      // Recurse into sub-objects
      for (const [key, value] of Object.entries(obj)) {
        if (typeof value === 'object' && !Array.isArray(value) &&
            key !== 'keywords' && key !== 'subcategories' && key !== 'types' && key !== 'sauzen') {
          searchCategory(value, path ? path + '.' + key : key);
        }
      }
    }

    for (const [categoryName, categoryData] of Object.entries(categories)) {
      searchCategory(categoryData, categoryName);
    }

    return bestMatch;
  }

  /**
   * Apply cooking method and sauce modifiers to the ideal wine profile
   */
  function applyModifiers(query, baseProfile, rules) {
    const profile = { ...baseProfile };

    // Apply cooking method modifiers
    if (rules.cookingMethodModifiers) {
      for (const [method, modifiers] of Object.entries(rules.cookingMethodModifiers)) {
        if (query.includes(method)) {
          for (const [prop, delta] of Object.entries(modifiers)) {
            if (profile[prop]) {
              if (Array.isArray(profile[prop])) {
                profile[prop] = [
                  Math.max(1, profile[prop][0] + delta),
                  Math.min(5, profile[prop][1] + delta)
                ];
              } else {
                profile[prop] = Math.max(1, Math.min(5, profile[prop] + delta));
              }
            }
          }
        }
      }
    }

    // Apply sauce modifiers
    if (rules.sauceModifiers) {
      for (const [sauce, modifiers] of Object.entries(rules.sauceModifiers)) {
        if (query.includes(sauce)) {
          for (const [prop, delta] of Object.entries(modifiers)) {
            if (profile[prop]) {
              if (Array.isArray(profile[prop])) {
                profile[prop] = [
                  Math.max(1, profile[prop][0] + delta),
                  Math.min(5, profile[prop][1] + delta)
                ];
              } else {
                profile[prop] = Math.max(1, Math.min(5, profile[prop] + delta));
              }
            }
          }
        }
      }
    }

    return profile;
  }

  /**
   * Score wines from the database based on profile match
   */
  function scoreWines(wines, allowedTypes, idealProfile) {
    if (!wines || wines.length === 0) return [];

    const scored = wines
      .filter(w => !allowedTypes || allowedTypes.includes(w.type))
      .map(wine => {
        let score = 0;
        const profile = wine.profile;
        if (!profile) return { name: wine.name, score: 0 };

        for (const [prop, idealValue] of Object.entries(idealProfile)) {
          if (profile[prop] !== undefined) {
            if (Array.isArray(idealValue)) {
              // Range check
              const [min, max] = idealValue;
              if (profile[prop] >= min && profile[prop] <= max) {
                score += 10;
              } else {
                const distance = profile[prop] < min ? min - profile[prop] : profile[prop] - max;
                score -= distance * 3;
              }
            }
          }
        }

        return { name: wine.name || wine.fullName, type: wine.type, score };
      })
      .filter(w => w.score > 0)
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, 6);
  }

  /**
   * Fuzzy matching fallback
   */
  function tryFuzzyMatch(query) {
    // Common generic pairings for broad categories
    const genericPairings = {
      'vlees': {
        wines: ['Cabernet Sauvignon', 'Merlot', 'Syrah', 'Malbec'],
        explanation: 'Bij vlees past over het algemeen een stevige rode wijn het beste.'
      },
      'vis': {
        wines: ['Sauvignon Blanc', 'Chablis', 'Pinot Grigio', 'Muscadet'],
        explanation: 'Vis combineert doorgaans het best met een frisse witte wijn.'
      },
      'kip': {
        wines: ['Chardonnay', 'Pinot Noir', 'Viognier', 'Sauvignon Blanc'],
        explanation: 'Kip is veelzijdig en past bij zowel lichte rode als witte wijnen.'
      },
      'salade': {
        wines: ['Sauvignon Blanc', 'Pinot Grigio', 'Rosé', 'Grüner Veltliner'],
        explanation: 'Bij een frisse salade past een lichte, zure witte wijn of rosé.'
      },
      'soep': {
        wines: ['Sherry', 'Riesling', 'Chardonnay', 'Pinot Blanc'],
        explanation: 'Soep vraagt om een wijn die niet overheerst. Sherry of een lichte witte wijn werkt goed.'
      },
      'brood': {
        wines: ['Prosecco', 'Champagne', 'Cava', 'Sauvignon Blanc'],
        explanation: 'Bij brood en broodjes past een mousserende wijn of een lichte witte wijn.'
      }
    };

    for (const [keyword, pairing] of Object.entries(genericPairings)) {
      if (query.includes(keyword)) {
        return pairing;
      }
    }

    return null;
  }

  /**
   * Generic recommendation when nothing else matches
   */
  function getGenericRecommendation(query) {
    return {
      type: 'generic',
      dish: query,
      topWine: 'Prosecco',
      allWines: ['Prosecco', 'Sauvignon Blanc', 'Pinot Noir', 'Rosé'],
      explanation: 'We konden geen specifieke match vinden voor dit gerecht. Prosecco en Sauvignon Blanc zijn veelzijdige wijnen die bij veel gerechten passen. Een lichte Pinot Noir of frisse Rosé zijn ook goede allrounders.',
      wineDetails: []
    };
  }

  /**
   * Get wine details from the database for recommended wine names
   */
  function getWineDetails(wineNames, wineDatabase) {
    if (!wineDatabase || wineDatabase.length === 0) return [];

    return wineNames.map(name => {
      const nameLower = name.toLowerCase();
      const match = wineDatabase.find(w =>
        (w.name && w.name.toLowerCase() === nameLower) ||
        (w.fullName && w.fullName.toLowerCase().includes(nameLower)) ||
        (w.grape && w.grape.toLowerCase() === nameLower) ||
        (w.name && nameLower.includes(w.name.toLowerCase()))
      );
      return match || { name, type: 'onbekend' };
    }).filter(Boolean);
  }

  /**
   * Get popular dish suggestions
   */
  function getSuggestions() {
    return [
      'Biefstuk', 'Pasta Bolognese', 'Sushi', 'Kaasplank',
      'Borrelhapjes', 'Zalm', 'Pizza', 'Salade',
      'Mosselen', 'Kip', 'Stoofvlees', 'Chocolade'
    ];
  }

  return { findPairing, getSuggestions };
})();
