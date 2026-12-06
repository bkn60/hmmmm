'use strict';

/*************************************************************************
 * 3. UYGULAMA DURUMU (STATE)
 *************************************************************************/
// Varsayılan parti renklerini sıfırlama için sakla
const DEFAULT_PARTY_COLORS = Object.fromEntries(PARTIES.map((p) => [p.id, p.color]));

// Başlangıç Cumhurbaşkanlığı şablonu (js/presidential.js tarafından sağlanır)
const INITIAL_PRES_DATA =
  typeof clonePresidentialPreset === 'function'
    ? clonePresidentialPreset('preset2023')
    : { candidates: [], transfers: {}, nextCandSeq: 1 };

const state = {
  electionView: 'parliament', // Harita & detay görünümü: 'parliament' | 'presidential'
  presCandidates: INITIAL_PRES_DATA.candidates,
  presTransfers: INITIAL_PRES_DATA.transfers,
  nextPresCandSeq: INITIAL_PRES_DATA.nextCandSeq,
  presStudioOpen: false,      // CB aday & parti->aday dağıtım matrisi isteğe bağlı açılır/kapanır
  presRoundView: 1,           // 1 (1. Tur harita/tablo) | 2 (2. Tur harita/tablo)
  presRunoffShares: {},       // pairKey -> { [candId]: pctToCanonicalFirst }
  presRunoffNone: {},         // pairKey -> { [rowId]: 2. turda Hiçbiri % }
  presNonVoterTransfers: { __none: 100 }, // Katılmayanlar satırı: candId/__none -> %
  presRunoffOpen: false,      // CB 2. tur dağıtım matrisi isteğe bağlı açılır/kapanır
  presMapMode: 'winner',      // 'winner' | 'candidate'
  presMapCandId: INITIAL_PRES_DATA.candidates[0]?.id || 'cand_1',
  presDistMapMode: 'winner',  // 'winner' | 'candidate'
  presDistMapCandId: INITIAL_PRES_DATA.candidates[0]?.id || 'cand_1',
  presSim: null,
  activePartyIds: [...DEFAULT_ACTIVE_PARTY_IDS], // Aktif partiler ('diger' her zaman aktiftir)
  addPartyDrawerOpen: false,
  addPartySearch: '',
  targetVotes: { ...PRESETS.base2023 },
  selectedProvinceId: 34, // Varsayılan: İstanbul
  seatSystem: 'dhondt',   // 'dhondt' | 'milliBakiye'
  thresholdEnabled: true, // Seçim barajı açık/kapalı
  thresholdPct: 7,        // Seçim barajı (%)
  // Katılım: 2023 seçmenlerinin partiye göre sandığa gitme oranı (%) ve 2023'te oy vermeyenlerin katılımı (%)
  turnoutParty: Object.fromEntries(['akp', 'chp', 'mhp', 'iyi', 'dem', 'yrp', 'zp', 'tip', 'bbp', 'diger'].map((id) => [id, 100])),
  turnoutNonVoters: 0,
  alliances: [],          // [{ id, name, color, members: ['akp', 'mhp', ...] }]
  allianceMode: 'allianceSeats', // 'thresholdOnly' (2023) | 'allianceSeats' (2018 ortak havuz)
  nextAllianceSeq: 1,
  voteGroups: [],         // [{ id, name, color, members: ['mhp', 'iyi', 'zp'] }]
  nextVoteGroupSeq: 1,
  swingSharpRatio: 50,    // 0: %100 Yumuşak Geçiş .. 50: 50-50 Karışım (varsayılan) .. 100: %100 Keskin Geçiş
  uncertaintyNational: 0, // Ulusal belirsizlik katsayısı (0: değişim yok .. 100: mutlak rastgelelik)
  uncertaintyProvince: 0, // İl bazlı belirsizlik katsayısı (0: değişim yok .. 100: mutlak rastgelelik)
  uncertaintyDistrict: 0, // İlçe bazlı belirsizlik katsayısı (0: değişim yok .. 100: mutlak rastgelelik · 81 İl / 973 İlçe)
  mapLevel: 'province',   // 'province' (81 İl) | 'district' (973 İlçe Türkiye Geneli)
  zoomedProvinceId: null, // Ana haritada tıklanarak yakınlaşılan il ID'si (yalnızca o ilin ilçeleri görünür)
  showProvinceDistrictPanel: true, // Seçili ilin ilçe verileri ve tablosu panelini göster
  selectedRegionId: null,          // Çoklu bölgeli illerde seçili seçim bölgesi ID'si (örn. '34-1')
  selectedDistrictId: null,        // Seçili ilin aktif ilçe ID'si
  districtMapMode: 'winner',       // 'winner' | 'flipped' | 'party' | 'alliance'
  districtMapPartyId: 'akp',       // Tek parti ilçe görünümünde seçili parti
  districtMapAllianceFocusId: 'all', // 'all' (kazanan ittifak/blok) | ittifak id'si
  showDistrictLabels: true,        // Yakınlaşılan ilde ilçe adlarını göster
  ipfEnabled: true,       // IPF (RAS) ulusal dengeleme
  simSeed: 20230514,      // Deterministik PRNG tohumu
  drawCount: 0,
  mapMode: 'winner',      // 'winner' | 'flipped' | 'party' | 'alliance'
  mapPartyId: 'akp',      // Tek parti ana haritada seçili parti
  mapAllianceFocusId: 'all', // 'all' (kazanan ittifak/blok) | ittifak id'si
  seatDotSize: 'md',      // 'off' | 'sm' | 'md' | 'lg'
  showLabels: false,
  mbTab: 'assigned',      // 'assigned' | 'deducted'
  mbPartyFilter: 'all',
  tableSearch: '',
  tableFilter: 'all',
  baseSeats: null,
  sim: null,
  simHasRun: false, // Simüle Et'e en az bir kez basıldı mı
  simDirty: true,   // Ayarlar son hesaplamadan sonra değişti mi
};


// 973 ilçenin tamamında baz değeri eksik partileri 0,01 ile tamamla (2023 sonucu olmayan partiler)
(function hydratePlaceholderPartyDistrictBases() {
  const allDistData =
    typeof PROVINCE_DISTRICTS_DATA !== 'undefined'
      ? PROVINCE_DISTRICTS_DATA
      : typeof window !== 'undefined'
        ? window.PROVINCE_DISTRICTS_DATA
        : null;
  if (!allDistData || typeof PLACEHOLDER_PARTIES === 'undefined') return;
  for (const pk of Object.keys(allDistData)) {
    const cfg = allDistData[pk];
    for (const d of cfg.districts || []) {
      if (!d.base) continue;
      for (const pp of PARTIES) {
        if (d.base[pp.id] === undefined) {
          d.base[pp.id] = 0.01;
        }
      }
    }
  }
})();

function isPartyActive(pid) {
  if (pid === 'diger') return true;
  return Array.isArray(state.activePartyIds) && state.activePartyIds.includes(pid);
}

function getActivePartyIds() {
  const set = new Set(state.activePartyIds || DEFAULT_ACTIVE_PARTY_IDS);
  set.add('diger');
  return PARTIES.filter((p) => set.has(p.id)).map((p) => p.id);
}

function getActiveParties() {
  const set = new Set(state.activePartyIds || DEFAULT_ACTIVE_PARTY_IDS);
  set.add('diger');
  return PARTIES.filter((p) => set.has(p.id));
}

function getInactiveParties() {
  const set = new Set(state.activePartyIds || DEFAULT_ACTIVE_PARTY_IDS);
  set.add('diger');
  return PARTIES.filter((p) => !set.has(p.id));
}

/**
 * Herhangi bir il veya ilçe için aktif partilere göre etkin baz oy dağılımını hesaplar:
 * - Ham bazda her parti kendi 2023 oyunu taşır (sonucu olmayan partiler 0,01); 'diger' yalnızca
 *   hiçbir partiye eşlenmeyen oylardır (bağımsızlar, TKH, YP, GBP).
 * - Pasif partilerin baz oyları 'diger' havuzuna eklenir; aktif partiler kendi bazını korur.
 * - Satır toplamı %100'e ölçeklenir.
 */
function computeEffectiveRegionBase(rawBase, activeIdsInput = null) {
  const activeIds = activeIdsInput || getActivePartyIds();
  const activeSet = new Set(activeIds);
  activeSet.add('diger');

  const out = {};
  let digerPool = Math.max(0, Number(rawBase?.diger) || 0);

  for (const p of PARTIES) {
    if (p.id === 'diger') continue;
    const raw = rawBase && rawBase[p.id] !== undefined ? Number(rawBase[p.id]) : 0.01;
    const val = Math.max(0, Number.isFinite(raw) ? raw : 0);
    if (activeSet.has(p.id)) {
      out[p.id] = val;
    } else {
      digerPool += val;
    }
  }

  out.diger = Math.max(0.01, digerPool);

  let sum = 0;
  for (const pid of activeIds) sum += out[pid] || 0;
  if (sum > 1e-9 && Math.abs(sum - 100) > 1e-6) {
    const sc = 100 / sum;
    for (const pid of activeIds) out[pid] = (out[pid] || 0) * sc;
  }

  return out;
}

function computeEffectiveNationalBase(activeIdsInput = null) {
  const activeIds = activeIdsInput || getActivePartyIds();
  const sums = Object.fromEntries(activeIds.map((pid) => [pid, 0]));
  let totalVotes = 0;

  for (const prov of PROVINCES) {
    const eff = computeEffectiveRegionBase(prov.base, activeIds);
    totalVotes += prov.votes;
    for (const pid of activeIds) {
      sums[pid] += ((eff[pid] || 0) / 100) * prov.votes;
    }
  }

  const nat = {};
  for (const pid of activeIds) {
    nat[pid] = totalVotes > 0 ? (sums[pid] / totalVotes) * 100 : 0;
  }
  return nat;
}
