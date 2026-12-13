---
layout: post
title: "Introduction to Markdown for Beginners"
subtitle: "Headings, emphasis, lists, links, images, code, tables, and task lists, with examples you can copy."
date: 2018-07-07
last-updated: 2026-12-13
last_modified_at: 2026-12-12
author: "Rafayet Hossain"
description: "Learn Markdown headings, emphasis, lists, links, images, code blocks, tables, and task lists, and where extensions differ by platform."
tags: [Markdown, Markdown Guide, Cheatsheet, Writing, Productivity, Technical Writing, Content Creation, Formatting]
categories: [Writing, Tools]
cover-img: /assets/img/markdown-guide.png
thumbnail-img: /assets/img/markdown-guide.png
share-img: /assets/img/markdown-guide.png
image: /assets/img/markdown-guide.png
bigimg: /assets/img/markdown-guide.png
permalink: /mastering-markdown-for-beginners/
canonical_url: https://rafayethossain.github.io/mastering-markdown-for-beginners/
meta_keywords: "Introduction to Markdown, Markdown tutorial, Markdown syntax, Markdown guide, writing in Markdown"
toc: true
toc_float: true
related_posts:
  - url: "/basic-git-commands/"
    note: "version control basics for your projects."
  - url: "/2019-05-07-How-to-Write-SRS-Document/"
    note: "a place where clear writing matters."
  - url: "/2019-04-15-Creating-Effective-Use-Case-A-Step-by-Step-Guide-for-Software-Developers/"
    note: "Structure a document the way a use case structures a goal"
topic: "Python & Tools"
---

Markdown is a way to format plain text with simple punctuation, so the source stays readable and converts cleanly to HTML. It is used for notes, documentation, README files, and blog posts. If you keep those files in Git, see [Basic Git Commands](/basic-git-commands/) for the workflow that goes with them.

Different tools support slightly different dialects. Core syntax — headings, lists, links, emphasis, and code — is portable. Tables, task lists, and strikethrough are extensions, common in GitHub Flavored Markdown (GFM) and in Kramdown (which this Jekyll blog uses), but they are not part of core CommonMark. When a document looks right in one preview and wrong in another, a dialect difference is usually the reason.

## Key takeaways

*   **What is Markdown?** A lightweight markup language for formatting plain text.
*   **Why Use Markdown?** It's simple, portable, and widely supported across platforms like GitHub, Jupyter Notebooks, and static site generators.
*   **Core Syntax:**
    *   **Headings:** `#` for headings (e.g., `# Heading 1`, `## Heading 2`).
    *   **Emphasis:** `*` or `_` for *italic* and `**` or `__` for **bold**.
    *   **Lists:** `*`, `+`, or `-` for unordered lists and `1.` for ordered lists.
    *   **Links:** `[link text](url)`.
    *   **Images:** `![alt text](image url)`.
    *   **Code:** `` `code` `` for inline code and ` ``` ` for code blocks.
*   **Extensions:** tables, task lists, and strikethrough are widely supported, but they are not core CommonMark — check your renderer.



## Getting Started: The Basic Syntax

### Headings

ATX-style headers use one to six hash characters (`#`) at the beginning of the line, corresponding to `<h1>` through `<h6>`.

**Syntax:**

```markdown
# This is an H1
## This is an H2
### This is an H3
#### This is an H4
##### This is an H5
###### This is an H6
```

### Paragraphs and Line Breaks

Paragraphs are separated by one or more blank lines. To force a line break within a paragraph, end a line with two or more spaces — or with a backslash in CommonMark.

**Syntax:**

```markdown
This is the first line of a paragraph.
This is the second line of the same paragraph.

This is a new paragraph.

This line will break  
into a new line.
```

### Emphasis: Bold and Italic

Markdown uses asterisks (`*`) and underscores (`_`) to indicate emphasis. Single asterisks or underscores create *italic* text, while double asterisks or underscores create **bold** text.

**Syntax:**

```markdown
*This text will be italic.*
_This text will also be italic._

**This text will be bold.**
__This text will also be bold.__

***This text will be bold and italic.***
___This text will also be bold and italic.___
```

Underscores behave differently inside words. `foo_bar_baz` stays literal, because underscores between word characters do not start emphasis in CommonMark, while asterisks can (`foo*bar*baz`). If you mean emphasis inside a word, use asterisks.

### Blockquotes

Blockquotes are created by preceding lines with a greater-than sign (`>`).

**Syntax:**

```markdown
> This is a blockquote.
> It can span multiple lines.
> > Nested blockquotes are also possible.
> Back to the first level.
```

### Lists: Ordered and Unordered

Markdown supports both ordered (numbered) and unordered (bulleted) lists.

**Syntax:**

```markdown
* Item 1
* Item 2
  + Nested Item 2.1
  - Nested Item 2.2

1. First item
2. Second item
3. Third item
```

### Links

Markdown supports two styles of links: inline and reference.

**Syntax:**

```markdown
This is [an example](http://example.com/ "Optional Title") inline link.

This is [an example][id] reference-style link.

[id]: http://example.com/ "Optional Title"
```

### Images

Markdown's image syntax is similar to its link syntax, with the addition of an exclamation mark (`!`) at the beginning.

**Syntax:**

```markdown
![Alt text for the image](/path/to/image.jpg "Optional Title")

![Alt text][id]

[id]: /path/to/image.jpg "Optional Title"
```

Write alt text that says what the image shows or does. Use empty alt text (`![]()`) only for purely decorative images. Screen-reader users rely on alt text, and it also shows if the image fails to load.

### Code: Inline and Blocks

Code spans highlight a short snippet inside a sentence. Fenced code blocks hold longer code and can name a language for syntax highlighting. Indented code blocks (four spaces) also work, but they need a blank line before them, cannot interrupt a paragraph, and have no language label.

**Syntax:**

````markdown
Use the `printf()` function inline.

```python
def greet(name):
    print(f"Hello, {name}!")
```

    Indented code also works after a blank line.
````

### Horizontal Rules

Horizontal rules are used to visually separate content. You can create them by placing three or more hyphens (`-`), asterisks (`*`), or underscores (`_`) on a line by themselves.

**Syntax:**

```markdown
* * *

---

*****
```


## Advanced Markdown: Beyond the Basics

### Tables

Tables are a GFM/Kramdown extension, not core CommonMark. Pipes (`|`) separate columns and hyphens (`-`) form the delimiter row under the header; colons (`:`) set alignment. In GFM, the header row must match the delimiter row in the number of cells, or the table will not be recognized.

**Syntax:**

```markdown
| Left-aligned | Center-aligned | Right-aligned |
| :----------- | :------------: | ------------: |
| Content      |    Content     |       Content |
| More Content |  More Content  |  More Content |
```

### Fenced Code Blocks with Syntax Highlighting

Fenced code blocks are created by wrapping your code in triple backticks (```) or triple tildes (~~~). You can enable syntax highlighting by adding a language identifier after the opening fence.

**Syntax:**

````markdown
```python
def greet(name):
    print(f"Hello, {name}!")
```
````

### Task Lists

Task lists are a GFM extension (also supported by Kramdown and many editors). They turn a Markdown file into a simple checklist.

**Syntax:**

```markdown
- [x] This is a completed task.
- [ ] This is an incomplete task.
```

### Strikethrough

Strikethrough is a GFM extension, not core CommonMark. Wrap text with two tildes (`~~`).

**Syntax:**

```markdown
~~This text will be struck through.~~
```

### Emoji

Some platforms support emoji shortcodes such as `:smile:` (rendered as 😄), but shortcodes are not standard Markdown. If portability matters, use the Unicode emoji character itself.

**Syntax:**

```markdown
I love Markdown! :heart:
```


## Pro Tips for Markdown Mastery

*   **Preview in the target renderer.** Dialects differ, so check tables, task lists, and raw HTML where the document will actually be published.
*   **Keep the source readable.** Blank lines around headings, lists, and code fences make the plain text easier to scan and debug.
*   **Use reference links for repeated URLs.** Define the URL once; the text stays clean if you need to change it later.
*   **Indent consistently with spaces.** In block contexts a tab behaves like four spaces, so mixing tabs and spaces causes confusing indentation.


## Frequently Asked Questions (FAQ)

**Q: Can I use HTML in Markdown?**

A: Most renderers pass raw HTML through, but hosting platforms may sanitize or strip tags for security — GitHub does. Test any HTML in the platform where you will publish, and prefer supported Markdown where it does the job.

**Q: How do I escape special characters in Markdown?**

A: You can use a backslash (`\`) to escape special characters in Markdown. For example, to display a literal asterisk, you would write `\*`.

**Q: What is the difference between Markdown and HTML?**

A: Markdown is plain-text formatting that converts to HTML; the source is meant to stay readable. HTML is the markup browsers render directly, with more layout control but noisier source.

<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 295" width="680" role="img" aria-label="Stacked diagram of Markdown document block types: heading, paragraph, list, table, and link or image." style="max-width:100%;height:auto">
<defs><marker id="visArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker></defs><rect x="80" y="25" width="520" height="42" rx="7" stroke-width="1.5" style="fill:var(--color-accent);fill-opacity:0.25;stroke:var(--color-border)"/><text x="340" y="45" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Link / Image</text><text x="340" y="61" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">destination + alt text</text><rect x="107" y="77" width="465" height="42" rx="7" stroke-width="1.5" style="fill:var(--color-accent);fill-opacity:0.40;stroke:var(--color-border)"/><text x="340" y="97" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Table</text><text x="340" y="113" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">rows and cells</text><rect x="135" y="129" width="410" height="42" rx="7" stroke-width="1.5" style="fill:var(--color-accent);fill-opacity:0.55;stroke:var(--color-border)"/><text x="340" y="149" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">List</text><text x="340" y="165" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">bullets and numbers</text><rect x="162" y="181" width="355" height="42" rx="7" stroke-width="1.5" style="fill:var(--color-accent);fill-opacity:0.70;stroke:var(--color-border)"/><text x="340" y="201" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Paragraph</text><text x="340" y="217" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">body text</text><rect x="190" y="233" width="300" height="42" rx="7" stroke-width="1.5" style="fill:var(--color-accent);fill-opacity:0.85;stroke:var(--color-border)"/><text x="340" y="253" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Heading</text><text x="340" y="269" text-anchor="middle" font-size="11" style="fill:var(--color-text-main)">structure and outline</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Markdown document blocks stacked: headings outline the document; lists, tables, links and images with alt text complete it.</figcaption>
</figure>
## Try it on your project (20 minutes)

Take one plain-text note about your own work (a meeting note or task list -- anonymize names and links first; use "Project A" and role labels instead of real names) and turn it into a short README-style document:

1. Add a heading hierarchy (one `#`, then `##`/`###` -- never skip a level), a bulleted list, a small table, one link, and one image with alt text written for a reader who cannot see the image.
2. Render the file where it will actually be read (for example GitHub or your site generator) -- do not judge it in a plain editor.

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Outline order | Heading levels in order, no skipped levels | One H1, clean nesting |
| Accessibility basics | Images with meaningful alt text / total images; inline code used for names/commands | 100% alt coverage; code formatting where it aids scanning |
| Broken links | Links clicked in the rendered view that fail | 0 |

**Insight:** core Markdown has no tables or task lists in some renderers, while GitHub-flavored Markdown does. A syntax that looks fine in your editor can silently break where it publishes -- always test in the target renderer, the same way you would run code before shipping it.

## Sources

- CommonMark Spec (version 0.31.2), commonmark.org — core syntax for headings, emphasis, lists, links, images, code spans and blocks, and hard line breaks. <https://spec.commonmark.org/0.31.2/>
- GitHub Flavored Markdown Spec (version 0.29-gfm), github.github.io — extensions for tables, task list items, strikethrough, and autolinks; also notes GitHub sanitizes rendered HTML. <https://github.github.io/gfm/>
- GitHub Docs, "Basic writing and formatting syntax" — practical GFM reference for GitHub rendering. <https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax>

Sources checked on 2026-12-12.

{% include blog-footer.html %}
