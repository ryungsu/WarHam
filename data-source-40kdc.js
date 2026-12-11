(function (global) {
  'use strict';
  const snapshot = global.WARHAMMER_40KDC_LOCAL;
  const source = {
    supports(faction) {
      if (!snapshot || snapshot.edition !== '11th') return false;
      const key = String(faction || '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '');
      return /adeptusastartes|spacemarines|ultramarines|deathwatch/.test(key) || /스페이스\s*마린|울트라마린|데스워치/.test(String(faction));
    },
    has(slug, file) { return Object.prototype.hasOwnProperty.call(snapshot?.catalogue?.[slug] || {}, file); },
    get(slug, file) { return snapshot?.catalogue?.[slug]?.[file] || null; },
    abilities(unitId) { return snapshot?.abilitiesByUnitId?.[unitId] || []; },
    version() { return snapshot ? `40kdc ${snapshot.catalogueVersion} · Wahapedia ${snapshot.wahapediaUpdate}${snapshot.officialPointsUpdate ? ` · 공식 포인트·정오표 ${snapshot.officialPointsUpdate}` : ""}` : ''; },
  };
  global.WarhammerFortykdcSource = source;
  if (typeof module !== 'undefined' && module.exports) module.exports = source;
})(typeof window !== 'undefined' ? window : globalThis);
