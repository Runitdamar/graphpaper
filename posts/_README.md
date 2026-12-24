# Blog posts

One file per post in this folder. The file name is the post's web address:
`how-to-plan-your-boards.md` becomes `graphpaper.co.in/blog/how-to-plan-your-boards`
(lowercase letters, numbers and dashes only).

Start every post with a header block between two `---` lines, then the text:

```
---
title: How to plan your last 60 days before boards
date: 2027-01-05
description: One or two sentences, about 120 to 160 characters. Shown in Google results.
category: Study tips
classes: 10, 12
---
Text starts here.
```

Optional header lines: `classes: all` (the default), `updated: 2027-01-12`, `status: draft` (draft posts are not published).

In the text: `##` and `###` headings, paragraphs, `-` bullet lists, `1.` numbered lists, `>` quotes, `---` rules,
**bold**, *italic*, `code` and [links](https://example.com). A link that starts with `/` stays on the site.
Raw HTML and images are not supported yet.

The blog link appears in the footer and on the Study shelf as soon as there is one published post.
The Blog home page stays out of Google until there are 3 published posts (each post is indexed on its own).

Files starting with `_` (like this one) are ignored. Posts need the build to run: pushing a change to `posts/` on main does that automatically.
Drafts here are visible to anyone who knows the file address, so do not put anything private in them.
