#!/usr/bin/env python3
"""Build static Pages artifact: merge JSON data + convert story MD → HTML JSON."""
import json
import re
import shutil
from collections import Counter
from datetime import date
from pathlib import Path

import markdown as md_lib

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

MD = md_lib.Markdown(extensions=["tables", "fenced_code", "nl2br", "sane_lists"])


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
    if not STORY_SRC.is_dir():
        return {
            "title": "鬼武者：劍之道｜章回小說",
            "chapters": [],
            "error": "content/story 目錄不存在",
        }

    for fname in STORY_PUBLISH:
        path = STORY_SRC / fname
        if not path.exists():
            continue
        raw = path.read_text(encoding="utf-8")
        title = chapter_title(raw, Path(fname).stem)
        MD.reset()
        html = MD.convert(raw)
        chapters.append({
            "id": chapter_id(fname),
            "file": fname,
            "title": title,
            "html": html,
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



def main():
    merged = {}
    for name in SECTIONS:
        p = DATA / f"{name}.json"
        merged[name] = json.loads(p.read_text(encoding="utf-8")) if p.exists() else ([] if name != "meta" else {})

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

    shutil.copy(BASE / "templates" / "index.html", SITE / "index.html")
    shutil.copytree(BASE / "static", SITE / "static")
    print(
        f"site built: {len(merged['guides_all'])} guides, "
        f"{sum(len(merged[k]) for k in ('videos_hot_zh', 'videos_hot_en', 'videos_new_zh', 'videos_new_en'))} videos, "
        f"story chapters={story.get('chapter_count', 0)}"
    )


if __name__ == "__main__":
    main()
