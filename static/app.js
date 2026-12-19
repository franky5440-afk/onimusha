/* ---------- 全站中英介面（內容資料不翻，只翻 UI；攻略標題維持原文） ---------- */
const I18N = {
  zh: {
    heroChip: "每日 08:00 自動更新",
    heroTitle1: "鬼武者", heroTitle2: "劍之道", heroTitle3: "— 攻略武庫",
    heroLede: "攻略・影片・討論・推文，每日自動彙整成一處。<br>中文 / English / 日本語 三區並行，不必再開十個分頁。",
    heroCue: "探索武庫", heroCueAria: "往下看內容",
    ctaGuides: "攻略庫", ctaHot: "熱門影片", ctaNew: "最新影片", ctaBahamut: "巴哈討論",
    ctaTweets: "X 推文", ctaFaq: "攻略錦集", ctaStory: "劇情小說",
    brandTitle: "鬼武者<span>劍之道</span>攻略武庫",
    searchPlaceholder: "搜尋攻略、影片、討論、推文…", searchBtn: "搜尋",
    tabGuides: "攻略庫", tabHot: "熱門影片 TOP10", tabNew: "最新影片",
    tabBahamut: "巴哈討論區", tabTweets: "X 推文", tabFaq: "攻略錦集", tabStory: "劇情小說",
    clearSearch: "✕ 清除搜尋", guidesTitle: "全網攻略庫", pillZh: "中文區",
    guideKeywordPlaceholder: "關鍵字過濾（標題＋摘要）…",
    guideSourceAria: "來源篩選", sortAria: "排序", sortFound: "最近新增", sortTitle: "標題",
    noscriptMsg: "本站攻略列表需要 JavaScript 才能篩選與搜尋；上方為最新中文攻略的靜態列表，點標題可直接前往原站閱讀。",
    hotTitle: "熱門攻略影片 TOP 10", newTitle: "最新發布攻略影片", qualityOnly: "只看教學／無傷",
    bahamutTitle: "巴哈姆特 鬼武者哈啦區 — 最新討論",
    tweetsTitle: "X（Twitter）鬼武者：劍之道 相關推文",
    faqTitle: "攻略錦集 — 熱門問答", faqFilterPlaceholder: "篩選問題關鍵字…",
    storyTitle: "劇情小說｜鬼武者：劍之道", storySpoilerLabel: "【劇透警告】",
    storySpoilerText: "本章回小說體長稿含主線結局與關鍵反轉。未通關或不欲知曉劇情者請勿閱讀。繼續瀏覽即視為接受劇透。原創敘事改寫，非官方劇本。",
    storyToc: "章回目錄", storyLoading: "載入中…",
    drawerAria: "攻略詳情", closeAria: "關閉", footerNote: "資料每日自動更新",
    cat_boss: "Boss 攻略", cat_build: "配裝 Build", cat_weapon: "武器流派", cat_beginner: "新手入門",
    cat_walkthrough: "流程任務", cat_collect: "收集要素", cat_trophy: "白金成就", cat_news: "情報更新", cat_general: "綜合",
    viewsWan: (n) => `${n} 萬觀看`, viewsK: (n) => `${n}K 觀看`, viewsN: (n) => `${n} 觀看`,
    foundOn: (d) => `${d} 新增`, foundToday: "今天新增", foundDaysAgo: (d) => `${d} 天前新增`,
    guideCardAria: (title) => `查看攻略摘要：${title}`, newTag: "新",
    langFlagZh: "中文", langFlagJa: "日本語",
    allSources: "全部來源", allCats: "全部",
    guideCount: (shown, total) => `顯示 ${shown} / ${total} 篇`,
    noGuides: "沒有符合條件的攻略，換個關鍵字或分類試試。",
    dCategory: "分類", dSource: "來源", dLang: "語言", dFound: "新增日",
    relatedVideos: "相關影片", drawerCta: "去原站看完整攻略",
    noVideos: "沒有符合條件的影片。", anonymous: "匿名", replies: (n) => `回應 ${n}`, noData: "尚無資料。",
    openOnX: "在 X 開啟",
    storyEmpty: "尚無劇情小說內容，請稍後再試或等待下次建置。", storyNotBuilt: "尚未建置",
    storyMeta: (n) => `${n} 章`, storyBackToc: "↑ 回目錄",
    storyLoadFailed: "劇情小說載入失敗，請重新整理頁面後再試。", storyFailedMeta: "載入失敗",
    lastUpdated: (time) => `最後更新：${time}`, notUpdated: "尚未更新",
    lastRun: (time) => `上次完整掃描：${time}`,
    searchTitle: (q, total) => `「${q}」搜尋結果：共 ${total} 筆`,
    groupGuides: "文字 / 圖文攻略", groupHot: "熱門影片", groupNew: "最新影片",
    groupBahamut: "巴哈討論", groupTweets: "X 推文", groupFaq: "攻略錦集",
    noResults: (q) => `找不到符合「${q}」的內容。`,
    faqMeta: (n, date) => `共 ${n} 題 · 最新 ${date}`,
    faqAll: "全部", faqEmpty: "尚無符合的問答。", faqSource: "來源",
    faqCat_新手入門: "新手入門", faqCat_武器流派: "武器流派", faqCat_Boss打法: "Boss打法",
    faqCat_收集要素: "收集要素", faqCat_系統機制: "系統機制", faqCat_一閃技巧: "一閃技巧",
  },
  en: {
    heroChip: "Auto-updated daily at 08:00",
    heroTitle1: "ONIMUSHA", heroTitle2: "WAY OF THE SWORD", heroTitle3: "— GUIDE HUB",
    heroLede: "Guides, videos, forum threads and posts, gathered in one place every day.<br>Chinese / English / Japanese sections side by side — no more ten open tabs.",
    heroCue: "Explore", heroCueAria: "Scroll to content",
    ctaGuides: "Guides", ctaHot: "Top Videos", ctaNew: "Latest", ctaBahamut: "Bahamut",
    ctaTweets: "X Posts", ctaFaq: "Guide Q&A", ctaStory: "Story",
    brandTitle: "Onimusha <span>Way of the Sword</span> Hub",
    searchPlaceholder: "Search guides, videos, threads, posts…", searchBtn: "Search",
    tabGuides: "Guides", tabHot: "Top Videos TOP10", tabNew: "Latest Videos",
    tabBahamut: "Bahamut Forum", tabTweets: "X Posts", tabFaq: "Guide Digest", tabStory: "Story",
    clearSearch: "✕ Clear search", guidesTitle: "All Guides", pillZh: "中文區",
    guideKeywordPlaceholder: "Filter by keyword (title + summary)…",
    guideSourceAria: "Filter by source", sortAria: "Sort", sortFound: "Recently added", sortTitle: "Title",
    noscriptMsg: "Filtering and search need JavaScript; above is a static list of the latest Chinese guides — click a title to read it at the source.",
    hotTitle: "Top 10 Guide Videos", newTitle: "Latest Guide Videos", qualityOnly: "Tutorials / no-damage only",
    bahamutTitle: "Bahamut Onimusha Forum — Latest Threads",
    tweetsTitle: "Onimusha: Way of the Sword Posts on X (Twitter)",
    faqTitle: "Guide Digest — Top Questions", faqFilterPlaceholder: "Filter questions…",
    storyTitle: "Story | Onimusha: Way of the Sword", storySpoilerLabel: "[Spoiler warning]",
    storySpoilerText: "This chaptered novel retelling includes the main ending and key twists. Do not read if you have not finished the game. Continuing means you accept spoilers. An original retelling, not an official script.",
    storyToc: "Contents", storyLoading: "Loading…",
    drawerAria: "Guide details", closeAria: "Close", footerNote: "Updated daily",
    cat_boss: "Boss Guides", cat_build: "Builds", cat_weapon: "Weapons", cat_beginner: "Beginner",
    cat_walkthrough: "Walkthrough", cat_collect: "Collectibles", cat_trophy: "Trophies", cat_news: "News", cat_general: "General",
    viewsWan: (n) => `${n}0K views`, viewsK: (n) => `${n}K views`, viewsN: (n) => `${n} views`,
    foundOn: (d) => `Added ${d}`, foundToday: "Added today", foundDaysAgo: (d) => `Added ${d} days ago`,
    guideCardAria: (title) => `View guide summary: ${title}`, newTag: "New",
    langFlagZh: "ZH", langFlagJa: "JA",
    allSources: "All sources", allCats: "All",
    guideCount: (shown, total) => `Showing ${shown} / ${total}`,
    noGuides: "No guides match — try another keyword or category.",
    dCategory: "Category", dSource: "Source", dLang: "Language", dFound: "Added",
    relatedVideos: "Related videos", drawerCta: "Read the full guide at the source",
    noVideos: "No videos match.", anonymous: "Anonymous", replies: (n) => `${n} replies`, noData: "No data yet.",
    openOnX: "Open on X",
    storyEmpty: "No story chapters yet — please check back after the next build.", storyNotBuilt: "Not built yet",
    storyMeta: (n) => `${n} chapters`, storyBackToc: "↑ Back to contents",
    storyLoadFailed: "Story failed to load — please refresh and try again.", storyFailedMeta: "Load failed",
    lastUpdated: (time) => `Last updated: ${time}`, notUpdated: "Not updated yet",
    lastRun: (time) => `Last full scan: ${time}`,
    searchTitle: (q, total) => `Results for “${q}”: ${total}`,
    groupGuides: "Written guides", groupHot: "Top videos", groupNew: "Latest videos",
    groupBahamut: "Bahamut threads", groupTweets: "X posts", groupFaq: "Guide Q&A",
    noResults: (q) => `Nothing matches “${q}”.`,
    faqMeta: (n, date) => `${n} questions · latest ${date}`,
    faqAll: "All", faqEmpty: "No matching Q&A yet.", faqSource: "Source",
    faqCat_新手入門: "Getting Started", faqCat_武器流派: "Weapons & Styles", faqCat_Boss打法: "Boss Fights",
    faqCat_收集要素: "Collectibles", faqCat_系統機制: "Game Systems", faqCat_一閃技巧: "Issen Technique",
  },
};
// 影片標籤在資料裡是中文，英文介面顯示對照（內容標籤本身不改資料）
const VIDEO_LABEL_EN = { "Boss教學": "Boss Guide", "無傷": "No Damage", "收集": "Collectibles", "全流程": "Walkthrough", "新手": "Beginner", "配裝": "Build", "教學": "Tutorial" };
const FAQ_CATEGORIES = ["新手入門", "武器流派", "Boss打法", "收集要素", "系統機制", "一閃技巧"];
const CAT_KEYS = ["boss", "build", "weapon", "beginner", "walkthrough", "collect", "trophy", "news", "general"];

const state = {
  data: null,
  lang: localStorage.getItem("onimusha-lang") === "en" ? "en" : "zh",
  guidesLang: "zh", hotLang: "zh", newLang: "zh", tweetsLang: "zh",
  guideCategory: "all", guideKeyword: "", guideSource: "all", guideSort: "found",
  hotQualityOnly: false, newQualityOnly: false, activeTab: "guides",
  faqCat: "", faqText: "", drawerGuide: null,
};
const storyState = { data: null, loaded: false };
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function t(key, ...args) {
  const v = I18N[state.lang][key] ?? I18N.zh[key] ?? key;
  return typeof v === "function" ? v(...args) : v;
}
const catLabel = (c) => t(`cat_${c}`) === `cat_${c}` ? c : t(`cat_${c}`);
const videoLabel = (l) => state.lang === "en" ? (VIDEO_LABEL_EN[l] || l) : l;
const faqCatLabel = (c) => t(`faqCat_${c}`) === `faqCat_${c}` ? c : t(`faqCat_${c}`);

function applyStaticI18n() {
  document.documentElement.lang = state.lang === "en" ? "en" : "zh-Hant";
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  $$("[data-site-lang]").forEach((btn) =>
    btn.classList.toggle("is-active", btn.dataset.siteLang === state.lang));
}

function renderAll() {
  renderGuides(); renderVideos(); renderBahamut(); renderTweets(); renderFaq(); renderMeta();
  if (storyState.loaded) renderStory();
  if (state.drawerGuide && !$("#guideDrawer").classList.contains("hidden")) {
    openGuideDrawer(state.drawerGuide);
  }
  if (!$("#view-search").classList.contains("hidden") && $("#searchInput").value.trim()) {
    doSearch($("#searchInput").value);
  }
}

function setLang(lang) {
  state.lang = lang === "en" ? "en" : "zh";
  localStorage.setItem("onimusha-lang", state.lang);
  applyStaticI18n();
  if (state.data) renderAll();
}

function esc(s) {
  const d = document.createElement("div");
  d.textContent = s == null ? "" : String(s);
  // textContent→innerHTML 只轉義 & < >，不含引號；值會被插進 src/href 屬性，故補上
  return d.innerHTML.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function fmtViews(n) {
  if (typeof n !== "number") return "";
  if (state.lang === "en") {
    if (n >= 1000) return t("viewsK", (n / 1000).toFixed(1).replace(/\.0$/, ""));
    return t("viewsN", n);
  }
  if (n >= 10000) return t("viewsWan", (n / 10000).toFixed(1).replace(/\.0$/, ""));
  if (n >= 1000) return t("viewsK", (n / 1000).toFixed(1).replace(/\.0$/, ""));
  return t("viewsN", n);
}

const EXT_ICON = '<svg class="ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>';

const LANG_LABELS = { zh: "中文", en: "English", ja: "日本語" };

function foundLabel(g) {
  if (typeof g.found_days_ago !== "number") return g.found_date ? esc(t("foundOn", g.found_date)) : "";
  if (g.found_days_ago === 0) return t("foundToday");
  return t("foundDaysAgo", g.found_days_ago);
}

function guideCard(g) {
  return `<article class="guide-card" data-guide-id="${esc(g.id)}" tabindex="0" role="button" aria-label="${esc(t("guideCardAria", g.title))}">
    <h4>${esc(g.title)}</h4>
    <p class="snippet">${esc(g.snippet)}</p>
    <div class="card-foot">
      <span class="tag gold">${esc(state.lang === "en" ? catLabel(g.category || "general") : (g.category_zh || catLabel(g.category || "general")))}</span>
      ${g.is_new ? `<span class="tag new-tag">${esc(t("newTag"))}</span>` : ""}
      <span>${esc(g.source)}</span>
      <span class="found-label">${foundLabel(g)}</span>
    </div>
  </article>`;
}

function videoCard(v, rank) {
  const vid = esc(v.video_id);
  return `<article class="video-card">
    <a class="thumb-link" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">
      <img class="thumb" src="https://i.ytimg.com/vi/${vid}/mqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer">
      <span class="play-badge"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg></span>
      ${rank != null ? `<span class="rank-badge">${rank}</span>` : ""}
    </a>
    <div class="video-info">
      <h4><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a></h4>
      <div class="video-meta">
        <span class="lang-flag">${v.lang === "zh" ? t("langFlagZh") : v.lang === "ja" ? t("langFlagJa") : "EN"}</span>
        <span>${esc(v.channel)}</span>
        ${v.views != null ? `<span>👁 ${fmtViews(v.views)}</span>` : ""}
        ${v.date ? `<span>📅 ${esc(v.date)}</span>` : ""}
      </div>
      ${(v.labels || []).length ? `<div class="video-labels">${v.labels.map((l) => `<span class="tag gold">${esc(videoLabel(l))}</span>`).join("")}</div>` : ""}
    </div>
  </article>`;
}

document.addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName === "IMG" && img.classList.contains("thumb")) img.style.visibility = "hidden";
}, true);

/* ---------- renders ---------- */
function guidesPool() {
  // 線上/本機 site.json 都有 guides_all；舊資料 fallback 三語合併
  if (Array.isArray(state.data.guides_all)) return state.data.guides_all;
  return ["zh", "en", "ja"].flatMap((lang) =>
    (state.data[`guides_${lang}`] || []).map((g) => ({ ...g, lang: g.lang || lang })));
}

function filterGuides() {
  const kw = state.guideKeyword.trim().toLowerCase();
  const words = kw ? kw.split(/\s+/) : [];
  let list = guidesPool().filter((g) => g.lang === state.guidesLang);
  if (state.guideCategory !== "all") list = list.filter((g) => g.category === state.guideCategory);
  if (state.guideSource !== "all") list = list.filter((g) => g.source === state.guideSource);
  if (words.length) {
    list = list.filter((g) => {
      const hay = `${g.title || ""} ${g.snippet || ""}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }
  list = [...list];
  if (state.guideSort === "title") list.sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
  else list.sort((a, b) => String(b.found_date || "").localeCompare(String(a.found_date || "")));
  return list;
}

function renderGuideSources() {
  const sel = $("#guideSource");
  if (!sel) return;
  const counts = {};
  for (const g of guidesPool()) {
    if (g.lang === state.guidesLang && g.source) counts[g.source] = (counts[g.source] || 0) + 1;
  }
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 12);
  if (state.guideSource !== "all" && !counts[state.guideSource]) state.guideSource = "all";
  sel.innerHTML = `<option value="all">${esc(t("allSources"))}</option>` +
    top.map(([src, n]) => `<option value="${esc(src)}"${state.guideSource === src ? " selected" : ""}>${esc(src)} (${n})</option>`).join("");
}

function renderGuides() {
  const pool = guidesPool().filter((g) => g.lang === state.guidesLang);
  const counts = {};
  for (const g of pool) counts[g.category] = (counts[g.category] || 0) + 1;
  const cats = ["all", ...CAT_KEYS];

  $("#guideChips").innerHTML = cats
    .filter((c) => c === "all" || counts[c])
    .map((c) => `<button class="chip ${state.guideCategory === c ? "active" : ""}" data-cat="${c}">${c === "all" ? t("allCats") : catLabel(c)} (${c === "all" ? pool.length : counts[c]})</button>`)
    .join("");

  renderGuideSources();
  const list = filterGuides();
  const countEl = $("#guideCount");
  if (countEl) countEl.textContent = t("guideCount", list.length, pool.length);
  $("#guideSections").innerHTML = list.length === 0
    ? `<p class="empty-msg">${esc(t("noGuides"))}</p>`
    : `<div class="card-grid">${list.map(guideCard).join("")}</div>`;
}

/* ---------- 攻略詳情抽屜 ---------- */
function relatedVideos(g) {
  // 以標題關鍵詞（去標點後取長詞）比對三語影片標題，最多 3 支
  const words = String(g.title || "").toLowerCase()
    .split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 3).slice(0, 6);
  if (!words.length) return [];
  const pool = ["hot", "new"].flatMap((kind) =>
    ["zh", "en", "ja"].flatMap((lang) => state.data[`videos_${kind}_${lang}`] || []));
  const seen = new Set();
  return pool.filter((v) => {
    if (!v.video_id || seen.has(v.video_id)) return false;
    const hit = words.some((w) => String(v.title || "").toLowerCase().includes(w));
    if (hit) seen.add(v.video_id);
    return hit;
  }).slice(0, 3);
}

function openGuideDrawer(g) {
  state.drawerGuide = g;
  const rows = [
    [t("dCategory"), state.lang === "en" ? catLabel(g.category || "general") : (g.category_zh || catLabel(g.category || "general"))],
    [t("dSource"), g.source],
    [t("dLang"), LANG_LABELS[g.lang] || g.lang],
    [t("dFound"), g.found_date ? `${g.found_date}${foundLabel(g) ? ` (${foundLabel(g)})` : ""}` : ""],
  ].filter(([, v]) => v);
  const rel = relatedVideos(g);
  $("#drawerBody").innerHTML = `
    <h3 class="drawer-title" id="drawerTitle">${esc(g.title)}</h3>
    ${g.snippet ? `<p class="drawer-snippet">${esc(g.snippet)}</p>` : ""}
    <dl class="drawer-rows">
      ${rows.map(([k, v]) => `<div class="drawer-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
    </dl>
    ${rel.length ? `<h4 class="drawer-subtitle">${esc(t("relatedVideos"))}</h4>
      <ul class="drawer-videos">${rel.map((v) => `<li><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a>${(v.labels || []).length ? ` ${v.labels.map((l) => `<span class="tag gold">${esc(videoLabel(l))}</span>`).join(" ")}` : ""}</li>`).join("")}</ul>` : ""}
    <a class="drawer-link" href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">${esc(t("drawerCta"))} ${EXT_ICON}</a>`;
  $("#guideDrawer").classList.remove("hidden");
  $("#guideDrawerBackdrop").classList.remove("hidden");
  document.body.classList.add("drawer-open");
  $("#drawerClose").focus();
}

function closeGuideDrawer() {
  state.drawerGuide = null;
  $("#guideDrawer").classList.add("hidden");
  $("#guideDrawerBackdrop").classList.add("hidden");
  document.body.classList.remove("drawer-open");
}

const QUALITY_LABELS = ["教學", "無傷", "Boss教學"];
function qualityFilter(list, on) {
  return on ? list.filter((v) => (v.labels || []).some((l) => QUALITY_LABELS.includes(l))) : list;
}

function renderVideos() {
  const hot = qualityFilter(state.data[`videos_hot_${state.hotLang}`] || [], state.hotQualityOnly);
  const fresh = qualityFilter(state.data[`videos_new_${state.newLang}`] || [], state.newQualityOnly);
  $("#hotGrid").innerHTML = hot.length ? hot.map((v, i) => videoCard(v, i + 1)).join("") : `<p class="empty-msg">${esc(t("noVideos"))}</p>`;
  $("#newGrid").innerHTML = fresh.length ? fresh.map((v) => videoCard(v)).join("") : `<p class="empty-msg">${esc(t("noVideos"))}</p>`;
}

function renderBahamut() {
  const items = state.data.bahamut || [];
  $("#bahaList").innerHTML = items.length ? items.map((b, i) => `
    <div class="thread-item">
      <span class="thread-num">${i + 1}</span>
      <div class="thread-body">
        <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
        <div class="thread-sub"><span>👤 ${esc(b.author) || t("anonymous")}</span><span>🕒 ${esc(b.time)}</span></div>
      </div>
      ${b.replies ? `<span class="reply-badge">${esc(t("replies", b.replies))}</span>` : ""}
    </div>`).join("") : `<p class="empty-msg">${esc(t("noData"))}</p>`;
}

function renderTweets() {
  const items = state.data[`tweets_${state.tweetsLang}`] || [];
  $("#tweetList").innerHTML = items.length ? items.map((tw) => `
    <article class="tweet-item">
      <div class="tweet-head">
        <a class="tweet-author" href="https://x.com/${esc(tw.author)}" target="_blank" rel="noopener noreferrer">${esc(tw.author_name || tw.author)}</a>
        <span class="tweet-handle">@${esc(tw.author)}</span>
        ${tw.date ? `<span>📅 ${esc(tw.date)}</span>` : ""}
        ${typeof tw.likes === "number" ? `<span>❤️ ${tw.likes.toLocaleString()}</span>` : ""}
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("openOnX"))}">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("") : `<p class="empty-msg">${esc(t("noData"))}</p>`;
}

function renderStory() {
  const body = $("#storyBody");
  const toc = $("#storyToc");
  const meta = $("#storyMeta");
  if (!body) return;
  const story = storyState.data;
  if (!story) {
    toc.innerHTML = "";
    body.innerHTML = `<p class="empty-msg">${esc(t("storyLoadFailed"))}</p>`;
    if (meta) meta.textContent = t("storyFailedMeta");
    return;
  }
  const chapters = story.chapters || [];
  if (!chapters.length) {
    toc.innerHTML = "";
    body.innerHTML = `<p class="empty-msg">${esc(t("storyEmpty"))}</p>`;
    if (meta) meta.textContent = t("storyNotBuilt");
    return;
  }
  if (meta) meta.textContent = t("storyMeta", story.chapter_count || chapters.length);
  const en = state.lang === "en";
  const chTitle = (c) => (en && c.title_en) || c.title_zh || c.title || "";
  const chHtml = (c) => (en && c.html_en) || c.html_zh || c.html || "";
  toc.innerHTML = `<h3 class="story-toc-title">${esc(t("storyToc"))}</h3><ol class="story-toc-list">${
    chapters.map((c) => `<li><a href="#${esc(c.id)}">${esc(chTitle(c))}</a></li>`).join("")
  }</ol>`;
  body.innerHTML = chapters.map((c) =>
    `<section class="story-chapter" id="${esc(c.id)}">
      <div class="story-chapter-inner">${chHtml(c)}</div>
      <a class="story-back-toc" href="#storyToc">${esc(t("storyBackToc"))}</a>
    </section>`
  ).join("");
}

async function loadStory() {
  try {
    const res = await fetch("data/story.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    storyState.data = await res.json();
  } catch (err) {
    storyState.data = null;
    console.warn("story load failed", err);
  }
  storyState.loaded = true;
  renderStory();
}

/* ---------- 攻略錦集 FAQ ---------- */
function faqItems() {
  return ((state.data && state.data.faq) || {}).items || [];
}

function faqCard(i) {
  return `<article class="faq-item">
    <h4 class="faq-q">${esc(state.lang === "en" && i.question_en ? i.question_en : i.question)}</h4>
    <p class="faq-a">${esc(state.lang === "en" && i.answer_en ? i.answer_en : i.answer)}</p>
    <div class="faq-foot"><span>${esc(i.date)}</span>${(i.sources || []).map((src) =>
      `<a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.title || t("faqSource"))}</a>`).join("")}</div>
  </article>`;
}

function renderFaq() {
  const listEl = $("#faqList");
  if (!listEl || !state.data) return;
  const items = [...faqItems()].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  $("#faqMeta").textContent = items.length ? t("faqMeta", items.length, items[0].date) : "";
  const cats = ["", ...FAQ_CATEGORIES.filter((c) => items.some((i) => i.category === c))];
  $("#faqCats").innerHTML = cats.map((c) =>
    `<button class="pill${state.faqCat === c ? " active" : ""}" data-faq-cat="${esc(c)}">${esc(c ? faqCatLabel(c) : t("faqAll"))}</button>`).join("");
  const q = state.faqText.trim().toLowerCase();
  const filtered = items.filter((i) =>
    (!state.faqCat || i.category === state.faqCat) &&
    (!q || `${i.question || ""} ${i.answer || ""} ${i.question_en || ""} ${i.answer_en || ""} ${i.category || ""}`.toLowerCase().includes(q)));
  if (!filtered.length) {
    listEl.innerHTML = `<p class="empty-msg">${esc(t("faqEmpty"))}</p>`;
    return;
  }
  let html = "";
  for (const cat of FAQ_CATEGORIES) {
    const group = filtered.filter((i) => i.category === cat);
    if (!group.length) continue;
    html += `<h3 class="group-title">${esc(faqCatLabel(cat))} (${group.length})</h3>` + group.map(faqCard).join("");
  }
  const rest = filtered.filter((i) => !FAQ_CATEGORIES.includes(i.category));
  if (rest.length) html += rest.map(faqCard).join("");
  listEl.innerHTML = html;
}

function renderMeta() {
  const meta = state.data.meta || {};
  const map = {
    guides: ["guides_zh", "guides_en", "guides_ja"],
    videos_hot: ["videos_hot_zh", "videos_hot_en", "videos_hot_ja"],
    videos_new: ["videos_new_zh", "videos_new_en", "videos_new_ja"],
    bahamut: ["bahamut"],
    tweets: ["tweets_zh", "tweets_en", "tweets_ja"],
  };
  $$("[data-meta]").forEach((el) => {
    const times = (map[el.dataset.meta] || []).map((k) => meta[k]).filter(Boolean);
    el.textContent = times.length ? t("lastUpdated", times[0]) : t("notUpdated");
  });
  if (meta._last_run) $("#lastRun").textContent = t("lastRun", meta._last_run);
}

/* ---------- search ---------- */
function localSearch(raw) {
  const q = raw.trim().toLowerCase();
  if (!q) return;
  const words = q.split(/\s+/);
  const m = (item, keys) => {
    const hay = keys.map((k) => String(item[k] || "")).join(" ").toLowerCase();
    return words.every((w) => hay.includes(w));
  };
  const byDate = (a, b) => String(b.found_date || "").localeCompare(String(a.found_date || ""));
  const guides = guidesPool()
    .filter((g) => m(g, ["title", "snippet", "source", "category", "category_zh", "found_date"])).sort(byDate).slice(0, 60);
  const hot = [...(state.data.videos_hot_zh || []), ...(state.data.videos_hot_en || []), ...(state.data.videos_hot_ja || [])]
    .filter((v) => m(v, ["title", "channel", "lang"])).slice(0, 20);
  const fresh = [...(state.data.videos_new_zh || []), ...(state.data.videos_new_en || []), ...(state.data.videos_new_ja || [])]
    .filter((v) => m(v, ["title", "channel", "lang"])).slice(0, 20);
  const baha = (state.data.bahamut || [])
    .filter((b) => m(b, ["title", "snippet", "author", "source"])).slice(0, 20);
  const tweets = [...(state.data.tweets_zh || []), ...(state.data.tweets_en || []), ...(state.data.tweets_ja || [])]
    .filter((t) => m(t, ["text", "author", "author_name"]))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0, 20);
  const faq = faqItems()
    .filter((i) => m(i, ["question", "answer", "question_en", "answer_en", "category"])).slice(0, 20);
  return { guides, hot, new: fresh, bahamut: baha, tweets, faq, total: guides.length + hot.length + fresh.length + baha.length + tweets.length + faq.length };
}

async function doSearch(q) {
  q = q.trim();
  if (!q) return;
  const r = localSearch(q);
  $("#searchTitle").textContent = t("searchTitle", q, r.total);
  let html = "";
  if (r.guides.length) html += `<h3 class="group-title">${esc(t("groupGuides"))} (${r.guides.length})</h3><div class="card-grid">${r.guides.map(guideCard).join("")}</div>`;
  if (r.hot.length) html += `<h3 class="group-title">${esc(t("groupHot"))} (${r.hot.length})</h3><div class="video-grid">${r.hot.map((v) => videoCard(v)).join("")}</div>`;
  if (r.new.length) html += `<h3 class="group-title">${esc(t("groupNew"))} (${r.new.length})</h3><div class="video-grid">${r.new.map((v) => videoCard(v)).join("")}</div>`;
  if (r.bahamut.length) html += `<h3 class="group-title">${esc(t("groupBahamut"))} (${r.bahamut.length})</h3><div class="thread-list">${r.bahamut.map((b) => `
    <div class="thread-item"><div class="thread-body">
      <h4><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title)}</a></h4>
      <div class="thread-sub"><span>👤 ${esc(b.author) || t("anonymous")}</span><span>🕒 ${esc(b.time)}</span></div>
    </div></div>`).join("")}</div>`;
  if (r.tweets.length) html += `<h3 class="group-title">${esc(t("groupTweets"))} (${r.tweets.length})</h3><div class="tweet-list">${r.tweets.map((tw) => `
    <article class="tweet-item">
      <div class="tweet-head">
        <a class="tweet-author" href="https://x.com/${esc(tw.author)}" target="_blank" rel="noopener noreferrer">${esc(tw.author_name || tw.author)}</a>
        <span class="tweet-handle">@${esc(tw.author)}</span>
        ${tw.date ? `<span>📅 ${esc(tw.date)}</span>` : ""}
        ${typeof tw.likes === "number" ? `<span>❤️ ${tw.likes.toLocaleString()}</span>` : ""}
        <a class="ext-link" href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("openOnX"))}">${EXT_ICON}</a>
      </div>
      <p class="tweet-text"><a href="${esc(tw.url)}" target="_blank" rel="noopener noreferrer">${esc(tw.text)}</a></p>
    </article>`).join("")}</div>`;
  if (r.faq.length) html += `<h3 class="group-title">${esc(t("groupFaq"))} (${r.faq.length})</h3>` + r.faq.map(faqCard).join("");
  $("#searchResults").innerHTML = html || `<p class="no-result">${esc(t("noResults", q))}</p>`;
  switchView("search");
}

function switchView(name) {
  if (name !== "search") state.activeTab = name;
  $$(".view").forEach((el) => el.classList.add("hidden"));
  $(`#view-${name}`).classList.remove("hidden");
  $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
  scrollToContent();
}

// 頁首有 100svh 的 hero，切 tab 若捲回 top:0 會整個飛回主視覺。
// 改成：已經捲過 hero 就對齊內容起點（吸頂 tab 列剛好貼在最上面），還在 hero 裡就不動。
function scrollToContent() {
  const hero = document.getElementById("hero");
  if (!hero) { window.scrollTo({ top: 0 }); return; }
  const top = hero.offsetHeight;
  if (window.scrollY > top) window.scrollTo({ top });
}

/* ---------- init ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  applyStaticI18n();
  $$("[data-site-lang]").forEach((btn) =>
    btn.addEventListener("click", () => setLang(btn.dataset.siteLang)));
  state.data = await (await fetch("data/site.json")).json();
  renderAll();
  loadStory();

  $$(".tab").forEach((t) => t.addEventListener("click", () => switchView(t.dataset.tab)));
  $$(".cta-card").forEach((card) => card.addEventListener("click", () => {
    switchView(card.dataset.tab);
    document.querySelector("#main")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  $("#faqCats").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-faq-cat]");
    if (!btn) return;
    state.faqCat = btn.dataset.faqCat;
    renderFaq();
  });
  $("#faqFilterText").addEventListener("input", (e) => {
    state.faqText = e.target.value;
    renderFaq();
  });

  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (chip) { state.guideCategory = chip.dataset.cat; renderGuides(); return; }
    const pill = e.target.closest(".pill");
    if (pill && pill.closest(".pill-group")?.dataset.langFor) {
      pill.closest(".pill-group").querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state[`${pill.closest(".pill-group").dataset.langFor}Lang`] = pill.dataset.lang;
      renderGuides(); renderVideos(); renderTweets();
    }
  });

  $("#guideKeyword").addEventListener("input", (e) => { state.guideKeyword = e.target.value; renderGuides(); });
  $("#guideSource").addEventListener("change", (e) => { state.guideSource = e.target.value; renderGuides(); });
  $("#guideSort").addEventListener("change", (e) => { state.guideSort = e.target.value; renderGuides(); });
  $("#hotQualityOnly").addEventListener("change", (e) => { state.hotQualityOnly = e.target.checked; renderVideos(); });
  $("#newQualityOnly").addEventListener("change", (e) => { state.newQualityOnly = e.target.checked; renderVideos(); });

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".guide-card[data-guide-id]");
    if (card) {
      const g = guidesPool().find((x) => x.id === card.dataset.guideId);
      if (g) openGuideDrawer(g);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeGuideDrawer();
    if ((e.key === "Enter" || e.key === " ") && e.target.classList?.contains("guide-card")) {
      e.preventDefault();
      const g = guidesPool().find((x) => x.id === e.target.dataset.guideId);
      if (g) openGuideDrawer(g);
    }
  });
  $("#drawerClose").addEventListener("click", closeGuideDrawer);
  $("#guideDrawerBackdrop").addEventListener("click", closeGuideDrawer);

  const heroVideo = document.getElementById("heroVideo");
  if (heroVideo && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.removeAttribute("autoplay");
    heroVideo.pause();
  }

  $("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); doSearch($("#searchInput").value); });
  $("#clearSearch").addEventListener("click", () => { $("#searchInput").value = ""; switchView(state.activeTab); });

  switchView(state.activeTab);
});
