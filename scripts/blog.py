"""Blog posts: text files in posts/ become blog.json (read by the site) and real pages under /blog/.

Adding a post = add one file to posts/, named after its address (posts/how-to-plan-your-boards.md
becomes /blog/how-to-plan-your-boards). The build does the rest.

A post file starts with a few header lines between two lines of three dashes, then the text:

    ---
    title: How to plan your last 60 days before boards
    date: 2027-01-05
    description: One or two sentences, about 120 to 160 characters, shown in search results.
    category: Study tips
    classes: 10, 12          (or: all)
    updated: 2027-01-12      (optional)
    status: draft            (optional; draft posts are not published)
    ---
    Text starts here. Supported: ## and ### headings, paragraphs, - bullet lists, 1. numbered lists,
    > quotes, --- rules, **bold**, *italic*, `code` and [links](https://example.com).
    Links that start with / stay on this site. Raw HTML is not allowed: it is shown as plain text.

Run python scripts/build_site.py (it calls this) to rebuild.
"""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POSTS = os.path.join(ROOT, "posts")
MIN_INDEX = 3  # the blog home page is kept out of search until there are this many posts


def slug(t):
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


def _link(m):
    label, url = m.group(1), m.group(2).strip()
    if url.startswith("/") and not url.startswith("//"):
        return '<a href="%s">%s</a>' % (url, label)
    if re.match(r"^https?://", url, re.I):
        return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (url, label)
    return label


def inline(text):
    t = html.escape(text, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![*\w])\*([^*\n]+)\*(?![*\w])", r"<em>\1</em>", t)
    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", _link, t)
    return t


def markdown(body):
    out, para, lst, kind = [], [], [], None

    def flush_para():
        if para:
            out.append("<p>%s</p>" % inline(" ".join(s.strip() for s in para)))
            para.clear()

    def flush_list():
        nonlocal lst, kind
        if lst:
            out.append("<%s>%s</%s>" % (kind, "".join("<li>%s</li>" % inline(i) for i in lst), kind))
            lst, kind = [], None

    for raw in body.replace("\r\n", "\n").split("\n"):
        line = raw.rstrip()
        m_h = re.match(r"^(#{1,3})\s+(.+)$", line)
        m_ul = re.match(r"^\s*[-*]\s+(.+)$", line)
        m_ol = re.match(r"^\s*\d+[.)]\s+(.+)$", line)
        if not line.strip():
            flush_para(); flush_list()
        elif m_h:
            flush_para(); flush_list()
            level = 3 if len(m_h.group(1)) == 3 else 2  # the page title is the only h1
            out.append("<h%d>%s</h%d>" % (level, inline(m_h.group(2)), level))
        elif re.match(r"^(-{3,}|\*{3,})$", line.strip()):
            flush_para(); flush_list(); out.append("<hr>")
        elif line.startswith(">"):
            flush_para(); flush_list()
            out.append("<blockquote><p>%s</p></blockquote>" % inline(line.lstrip("> ").strip()))
        elif m_ul or m_ol:
            flush_para()
            k = "ul" if m_ul else "ol"
            if kind and kind != k:
                flush_list()
            kind = k
            lst.append((m_ul or m_ol).group(1))
        else:
            flush_list(); para.append(line)
    flush_para(); flush_list()
    return "\n".join(out).replace("</blockquote>\n<blockquote>", "\n")


def _front(text):
    m = re.match(r"^---\s*\n(.*?)\n---\s*\n?(.*)$", text.replace("\r\n", "\n"), re.S)
    if not m:
        return None, text
    meta = {}
    for ln in m.group(1).split("\n"):
        if ":" in ln and not ln.strip().startswith("#"):
            k, v = ln.split(":", 1)
            meta[k.strip().lower()] = re.sub(r"\s+\(.*\)\s*$", "", v.strip()) if k.strip().lower() == "classes" else v.strip()
    return meta, m.group(2)


def load_posts():
    """Published posts, newest first. Problems are returned too so the build can report them."""
    posts, problems = [], []
    if not os.path.isdir(POSTS):
        return posts, problems
    for fn in sorted(os.listdir(POSTS)):
        if not fn.endswith(".md") or fn.startswith("_"):
            continue
        meta, body = _front(open(os.path.join(POSTS, fn), encoding="utf-8").read())
        name = fn[:-3]
        if meta is None:
            problems.append((fn, "no header block between --- lines")); continue
        if meta.get("status", "published").lower() == "draft":
            continue
        miss = [k for k in ("title", "date", "description", "category") if not meta.get(k)]
        if miss:
            problems.append((fn, "missing " + ", ".join(miss))); continue
        if not re.match(r"^\d{4}-\d{2}-\d{2}$", meta["date"]):
            problems.append((fn, "date must look like 2027-01-05")); continue
        if slug(name) != name:
            problems.append((fn, "file name must be lowercase letters, numbers and dashes")); continue
        raw = meta.get("classes", "all").lower()
        cls = [9, 10, 11, 12] if raw in ("", "all") else sorted({int(c) for c in re.findall(r"\b(9|10|11|12)\b", raw)})
        words = len(re.findall(r"\w+", body))
        posts.append({
            "slug": name, "title": meta["title"], "date": meta["date"], "updated": meta.get("updated", ""),
            "description": meta["description"], "cat": meta["category"], "catSlug": slug(meta["category"]),
            "cls": cls or [9, 10, 11, 12], "read": max(1, round(words / 200.0)), "html": markdown(body),
        })
    posts.sort(key=lambda p: (p["date"], p["slug"]), reverse=True)
    return posts, problems


def write_json(posts):
    path = os.path.join(ROOT, "blog.json")
    if posts:
        with open(path, "w", encoding="utf-8") as f:
            f.write(json.dumps(posts, ensure_ascii=False, indent=0) + "\n")
    elif os.path.exists(path):
        os.remove(path)
