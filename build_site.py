#!/usr/bin/env python3
"""Build static Pages artifact: merge JSON data + convert story MD → HTML JSON."""
import html
import json
import re
import shutil
import sys
from collections import Counter
from datetime import date
from pathlib import Path

try:
    import markdown as md_lib
    HAS_MD = True
except ImportError:
    md_lib = None
    HAS_MD = False

try:
    from opencc import OpenCC
    _S2T = OpenCC("s2twp")
except Exception as exc:  # opencc 未安裝/初始化失敗：降級原文輸出，不崩
    _S2T = None
    print(f"warning: OpenCC unavailable ({exc}); guides_zh kept as-is", file=sys.stderr)


def s2t(text):
    """簡轉繁（台灣用語 s2twp）；OpenCC 不可用或非字串時原樣回傳。"""
    if _S2T is None or not isinstance(text, str) or not text:
        return text
    return _S2T.convert(text)

BASE = Path(__file__).resolve().parent
DATA = BASE / "data"
SITE = BASE / "site"
STORY_SRC = BASE / "content" / "story"

SECTIONS = [
    "guides_zh", "guides_en", "guides_ja",
    "videos_hot_zh", "videos_hot_en", "videos_hot_ja",
    "videos_new_zh", "videos_new_en", "videos_new_ja",
    "bahamut",
    "tweets_zh", "tweets_en", "tweets_ja",
    "faq",
    "meta",
]

# Reader chapters (ordered). 目錄大綱 / 全稿 stay in content/story for maintenance only.
STORY_PUBLISH = [
    "00_前言與劇透警告.md",
    "01_京都初刃.md",
    "02_血河甦生.md",
    "03_鬼武者之約.md",
    "04_裂隙淨化.md",
    "05_鏡中歧路.md",
    "06_籠手佳人.md",
    "07_白衣真名.md",
    "08_道狂暗影.md",
    "09_屈辱一戰.md",
    "10_人性試煉.md",
    "11_酒吞童子.md",
    "12_嵐山危殆.md",
    "13_祭與犧牲.md",
    "14_鬼門洞開.md",
    "15_鬼門宮殿.md",
    "16_餘燼追獵.md",
    "99_人物小傳與時間線.md",
]

MD = md_lib.Markdown(extensions=["tables", "fenced_code", "nl2br", "sane_lists"]) if HAS_MD else None


def chapter_id(filename: str) -> str:
    stem = Path(filename).stem
    m = re.match(r"^(\d+)", stem)
    return f"ch-{m.group(1)}" if m else f"ch-{stem}"


def chapter_title(text: str, fallback: str) -> str:
    for line in text.splitlines():
        s = line.strip()
        if s.startswith("# "):
            return s[2:].strip()
    return fallback


def build_story() -> dict:
    """Convert published chapter markdown → HTML payload for the 劇情小說 tab."""
    chapters = []
    if not HAS_MD:
        return {
            "title": "鬼武者：劍之道｜章回小說",
            "chapters": [],
            "chapter_count": 0,
            "error": "markdown 模組未安裝",
        }
    if not STORY_SRC.is_dir():
        return {
            "title": "鬼武者：劍之道｜章回小說",
            "chapters": [],
            "error": "content/story 目錄不存在",
        }

    en_by_num = {}
    en_dir = STORY_SRC / "en"
    if en_dir.is_dir():
        for ep in sorted(en_dir.glob("*.md")):
            m = re.match(r"^(\d+)", ep.stem)
            if m:
                en_by_num[m.group(1)] = ep
    for fname in STORY_PUBLISH:
        path = STORY_SRC / fname
        if not path.exists():
            continue
        raw = path.read_text(encoding="utf-8")
        title = chapter_title(raw, Path(fname).stem)
        MD.reset()
        html = MD.convert(raw)
        title_en, html_en = "", ""
        m = re.match(r"^(\d+)", Path(fname).stem)
        ep = en_by_num.get(m.group(1)) if m else None
        if ep is not None:
            raw_en = ep.read_text(encoding="utf-8")
            title_en = chapter_title(raw_en, ep.stem)
            MD.reset()
            html_en = MD.convert(raw_en)
        chapters.append({
            "id": chapter_id(fname),
            "file": fname,
            "title": title,
            "html": html,
            "title_zh": title,
            "html_zh": html,
            "title_en": title_en,
            "html_en": html_en,
        })

    return {
        "title": "鬼武者：劍之道｜章回小說體全稿",
        "subtitle": "原創敘事改寫 · 非官方劇本",
        "chapters": chapters,
        "chapter_count": len(chapters),
    }


# 與 scraper.py CATEGORIES 同步；enrich 顯示層重分類用（舊資料累積式不重跑 classify，
# 日文關鍵字補齊前存入的 ja 攻略多被誤標 weapon，不回寫 data/）
CLASSIFY_CATEGORIES = [
    ("boss", ["boss", "ボス", "弱点", "撃破", "頭目", "尾王", "打法", "弱點", "怎麼打", "打不死", "攻略 boss"]),
    ("build", ["build", "ビルド", "装備構成", "最強装備", "配裝", "流派", "詞綴", "恩寵", "強度", "最強", "傷害", "疊", "meta", "op ", "broken"]),
    ("weapon", ["武器", "太刀", "刀", "劍", "薙刀", "双刀", "雙刀", "槍", "弓", "銃", "一閃", "weapon", "katana", "sword", "spear", "bow", "rifle", "blade"]),
    ("beginner", ["新手", "初心者", "序盤", "始め方", "入門", "開局", "初期", "初學", "beginner", "tips", "basics", "starter", "getting started", "early game", "guide to"]),
    ("walkthrough", ["流程", "攻略チャート", "進め方", "チャプター", "主線", "支線", "任務", "章節", "全收集流程", "walkthrough", "mission", "chapter", "playthrough", "let's play"]),
    ("collect", ["收集", "収集", "コンプリート", "入手方法", "場所", "隱藏", "地點", "入手", "道具", "裝備", "location", "collectible", "item", "where to find", "shrine"]),
    ("trophy", ["白金", "トロフィー", "実績", "獎盃", "成就", "trophy", "achievement", "platinum", "100%"]),
    ("news", ["更新", "dlc", "情報", "資料片", "改版", "patch", "update", "news", "review", "評價"]),
]



def _classify(text):
    t = (text or "").lower()
    for key, words in CLASSIFY_CATEGORIES:
        if any(w in t for w in words):
            return key
    return "general"


CATEGORY_ZH = {
    "boss": "Boss 攻略", "build": "配裝 Build", "weapon": "武器流派",
    "beginner": "新手入門", "walkthrough": "流程任務", "collect": "收集要素",
    "trophy": "白金成就", "news": "情報更新", "general": "綜合",
}
NEW_DAYS = 30  # found_date 在此天數內標「新」

VIDEO_LABELS = [
    ("Boss教學", ["boss", "ボス", "打法", "攻略法"]),
    ("無傷", ["無傷", "no damage", "no hit", "ノーダメージ", "ノーヒット"]),
    ("收集", ["收集", "全收集", "collectible", "収集", "コンプリート"]),
    ("全流程", ["全流程", "流程攻略", "walkthrough", "playthrough", "実況", "攻略チャート"]),
    ("新手", ["新手", "入門", "beginner", "初心者", "始め方"]),
    ("配裝", ["配裝", "build", "ビルド", "装備構成", "輪椅"]),
    ("教學", ["教學", "解析", "怎麼", "how to", "tutorial", "guide", "解説", "やり方"]),
]


def video_labels(title):
    t = (title or "").lower()
    return [label for label, kws in VIDEO_LABELS if any(k in t for k in kws)]


def _found_days_ago(raw, today):
    try:
        return max((today - date.fromisoformat(str(raw)[:10])).days, 0)
    except (ValueError, TypeError):
        return None


def enrich(merged, today=None):
    """就地補上 guides_all / category_stats / 影片 labels，回傳 merged。"""
    today = today or date.today()
    # 中文攻略簡轉繁（顯示層）：只轉 merged 內的副本，不回寫 data/ 原始檔；
    # 英文/日文區不動。分類在轉換後進行，繁體關鍵字才對得上。
    if isinstance(merged.get("guides_zh"), list):
        converted = []
        for g in merged["guides_zh"]:
            item = dict(g)
            for field in ("title", "snippet"):
                if isinstance(item.get(field), str):
                    item[field] = s2t(item[field])
            converted.append(item)
        merged["guides_zh"] = converted
    guides_all = []
    for lang in ("zh", "en", "ja"):
        for g in merged.get(f"guides_{lang}") or []:
            item = dict(g)
            item["lang"] = item.get("lang") or lang
            item["category"] = _classify((item.get("title") or "") + " " + (item.get("snippet") or ""))
            item["category_zh"] = CATEGORY_ZH.get(item.get("category"), item.get("category") or "綜合")
            days = _found_days_ago(item.get("found_date"), today)
            item["found_days_ago"] = days
            item["is_new"] = days is not None and days <= NEW_DAYS
            guides_all.append(item)
    guides_all.sort(key=lambda g: g.get("found_date") or "", reverse=True)
    merged["guides_all"] = guides_all

    stats = {}
    for lang in ("zh", "en", "ja"):
        counts = Counter(g.get("category") or "general"
                         for g in guides_all if g["lang"] == lang)
        stats[lang] = [
            {"category": cat, "category_zh": CATEGORY_ZH.get(cat, cat), "count": n}
            for cat, n in counts.most_common()
        ]
    merged["category_stats"] = stats

    for key, val in merged.items():
        if key.startswith("videos_") and isinstance(val, list):
            for v in val:
                v["labels"] = video_labels(v.get("title"))
    return merged



# --- SEO 基礎包（robots / sitemap / llms.txt / 首頁預渲染） ---
SITE_URL = "https://franky5440-afk.github.io/onimusha/"
PRERENDER_LIMIT = 50
PRERENDER_SNIPPET_CHARS = 80

LLMS_TXT = """# 鬼武者：劍之道 攻略武庫 | Onimusha: Way of the Sword Guide Hub

> 《鬼武者：劍之道》（Onimusha: Way of the Sword）攻略彙整站：每日自動收集全網攻略、影片與討論，整理成可依語言、分類、關鍵字與來源篩選的攻略庫。站址：https://franky5440-afk.github.io/onimusha/

## 主要內容

- 攻略庫：中文、English、日本語三語攻略彙整，分類涵蓋 Boss 攻略、配裝 Build、武器流派、收集要素、白金獎盃（成就）、流程任務、新手入門、情報更新與綜合；每筆含標題、摘要、來源與原站連結。
- 熱門影片 TOP10 與最新影片：YouTube 攻略影片，同樣分中文、英文、日文三區。
- 巴哈姆特討論區：鬼武者哈啦區（bsn=217）最新討論。
- X 推文：含「鬼武者／Onimusha」的相關推文與官方帳號動態，分三語。
- 攻略錦集：熱門問答純文字彙整，依新手入門／武器流派／Boss打法／收集要素／系統機制／一閃技巧分類，中英雙版，附來源連結。
- 劇情小說：原創敘事改寫的章回小說體長稿（非官方劇本，含劇透）。

## 更新頻率

每日更新（台北時間 08:00 由排程自動抓取並重新建置）；攻略庫為累積式，舊攻略不會被清空。
"""


def prerender_guides_html(guides_all, limit=PRERENDER_LIMIT):
    """中文攻略前 N 筆的靜態 HTML，注入 site/index.html 供搜尋引擎與無 JS 環境閱讀。

    JS 載入後 renderGuides() 會以完整列表重渲染覆蓋 #guideSections。
    guides_all 已由 enrich() 依 found_date 新到舊排序。外部文字一律 escape，
    非 http(s) 的 url 不做連結。
    """
    cards = []
    for g in guides_all:
        if g.get("lang") != "zh":
            continue
        title = html.escape(str(g.get("title") or ""), quote=True)
        if not title:
            continue
        url = str(g.get("url") or "")
        heading = (
            f'<a href="{html.escape(url, quote=True)}" target="_blank" '
            f'rel="noopener noreferrer">{title}</a>'
            if url.startswith(("http://", "https://")) else title
        )
        snippet = str(g.get("snippet") or "").strip()
        if len(snippet) > PRERENDER_SNIPPET_CHARS:
            snippet = snippet[:PRERENDER_SNIPPET_CHARS].rstrip() + "…"
        category_zh = g.get("category_zh") or CATEGORY_ZH.get(g.get("category"), "綜合")
        cards.append(
            '<article class="guide-card">'
            f"<h4>{heading}</h4>"
            f'<p class="snippet">{html.escape(snippet, quote=True)}</p>'
            '<div class="card-foot">'
            f'<span class="tag gold">{html.escape(str(category_zh), quote=True)}</span>'
            f"<span>{html.escape(str(g.get('source') or ''), quote=True)}</span>"
            "</div></article>"
        )
        if len(cards) >= limit:
            break
    if not cards:
        return ""
    return f'<div class="card-grid">{"".join(cards)}</div>'


def write_seo_files(site_dir, today=None):
    """寫出 robots.txt / sitemap.xml / llms.txt 到建置產物目錄。"""
    today = today or date.today()
    (site_dir / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\nSitemap: {SITE_URL}sitemap.xml\n",
        encoding="utf-8",
    )
    (site_dir / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        "  <url>\n"
        f"    <loc>{SITE_URL}</loc>\n"
        f"    <lastmod>{today.isoformat()}</lastmod>\n"
        "  </url>\n"
        "</urlset>\n",
        encoding="utf-8",
    )
    (site_dir / "llms.txt").write_text(LLMS_TXT, encoding="utf-8")
    # Google Search Console 驗證檔（勿刪，刪了驗證會失效）
    (site_dir / "google7de6304cb8cc2ca7.html").write_text(
        "google-site-verification: google7de6304cb8cc2ca7.html", encoding="utf-8")


def main():
    merged = {}
    for name in SECTIONS:
        p = DATA / f"{name}.json"
        merged[name] = json.loads(p.read_text(encoding="utf-8")) if p.exists() else ({} if name in ("meta", "faq") else [])

    enrich(merged)
    story = build_story()

    if SITE.exists():
        shutil.rmtree(SITE)
    (SITE / "data").mkdir(parents=True)
    payload = json.dumps(merged, ensure_ascii=False)
    (DATA / "site.json").write_text(payload, encoding="utf-8")
    (SITE / "data" / "site.json").write_text(payload, encoding="utf-8")

    story_payload = json.dumps(story, ensure_ascii=False)
    (DATA / "story.json").write_text(story_payload, encoding="utf-8")
    (SITE / "data" / "story.json").write_text(story_payload, encoding="utf-8")

    template = (BASE / "templates" / "index.html").read_text(encoding="utf-8")
    if "<!--PRERENDER-->" not in template:
        raise RuntimeError("templates/index.html 缺少 <!--PRERENDER--> 佔位，無法注入預渲染攻略列表")
    index_html = template.replace(
        "<!--PRERENDER-->", prerender_guides_html(merged["guides_all"]), 1)
    (SITE / "index.html").write_text(index_html, encoding="utf-8")
    shutil.copytree(BASE / "static", SITE / "static")
    write_seo_files(SITE)
    print(
        f"site built: {len(merged['guides_all'])} guides, "
        f"{sum(len(merged[k]) for k in ('videos_hot_zh', 'videos_hot_en', 'videos_new_zh', 'videos_new_en'))} videos, "
        f"story chapters={story.get('chapter_count', 0)}"
    )


if __name__ == "__main__":
    main()
