"""SEO 基礎包單元測試：預渲染列表 escape／篩選／上限，robots/sitemap/llms 產出。"""
import sys
import xml.etree.ElementTree as ET
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from build_site import prerender_guides_html, write_seo_files  # noqa: E402


def guide(**kw):
    base = {"title": "Boss 打法", "url": "https://example.com/a", "snippet": "摘要",
            "source": "example.com", "category": "boss", "category_zh": "Boss 攻略",
            "lang": "zh", "found_date": "2026-12-18"}
    return {**base, **kw}


def test_prerender_only_zh_and_limit():
    guides = [guide(title=f"中文{i}") for i in range(60)] + [guide(title="English", lang="en")]
    out = prerender_guides_html(guides)
    assert out.count('class="guide-card"') == 50
    assert "English" not in out


def test_prerender_escapes_external_text():
    out = prerender_guides_html([guide(
        title='<script>alert("x")</script>',
        url='https://example.com/"><script>',
        snippet="<b>粗體</b>" + "長" * 100,
        source="<i>src</i>",
    )])
    assert "<script>" not in out
    assert "&lt;script&gt;" in out
    assert "…" in out  # 摘要截斷


def test_prerender_non_http_url_not_linked():
    out = prerender_guides_html([guide(url="javascript:alert(1)")])
    assert "javascript:" not in out
    assert "Boss 打法" in out


def test_write_seo_files(tmp_path):
    write_seo_files(tmp_path, today=date(2026, 12, 18))
    robots = (tmp_path / "robots.txt").read_text(encoding="utf-8")
    assert "User-agent: *" in robots
    assert "Sitemap: https://franky5440-afk.github.io/onimusha/sitemap.xml" in robots
    root = ET.parse(tmp_path / "sitemap.xml").getroot()
    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    assert root.findtext(".//sm:loc", namespaces=ns) == \
        "https://franky5440-afk.github.io/onimusha/"
    assert root.findtext(".//sm:lastmod", namespaces=ns) == "2026-12-18"
    llms = (tmp_path / "llms.txt").read_text(encoding="utf-8")
    assert "鬼武者：劍之道" in llms and "每日更新" in llms
