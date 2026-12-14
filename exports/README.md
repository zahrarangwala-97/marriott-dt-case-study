# PDF Export

The three PDFs here were generated on December 14, 2026 from the copies of `case-study/` in this folder. Those copies match `case-study/` word for word; the only addition is `<div class="pagebreak"></div>` markers at a few section boundaries (invisible in Markdown viewers).

| PDF | Pages | Words (visible text) |
|-----|-------|----------------------|
| `Marriott_Case.pdf` | 9 | 2,942 |
| `Marriott_Additional_Sources.pdf` | 20 | 4,852 |
| `Marriott_Supplement.pdf` | 6 | 1,462 |

Word counts are `pandoc FILE -t plain --wrap=none | wc -w` on the `case-study/` files: all visible text, including the title block, disclaimers, references, and table cells.

The PDFs were made before the Verification Pledge was signed. If you edit a document in `case-study/`, recopy it here and regenerate all three so the PDFs match.

## What was checked in the PDFs

- Text: the extracted text of each PDF was compared with the Markdown, word by word. Nothing is missing; the only differences are table rule lines.
- Page breaks: no heading is left alone at the bottom of a page, and no page is nearly empty. Forced breaks sit before the Discussion Questions and About sections (Main Case), before About (Supplement), and before Parts 3 to 5 (Additional Sources).
- Tables: the data-point and timeline tables fit the page width, rows do not split across pages, and the header row repeats on each page.
- Header and footer on every page: case title and document name; "ITEC-617, Fall 2026. For classroom use only." with page numbers.

## Regenerate

Requires pandoc and Node with Playwright (Chromium).

```bash
mkdir -p /tmp/pdf && cp exports/pdf-style.css /tmp/pdf/style.css && cp exports/render-pdf.js /tmp/pdf/render.js
for f in Marriott_Case Marriott_Supplement Marriott_Additional_Sources; do
  pandoc exports/$f.md -s --css /tmp/pdf/style.css --embed-resources --metadata pagetitle="$f" -o /tmp/pdf/$f.html
done
(cd /tmp/pdf && node render.js "$OLDPWD/exports")
```

Alternatively, in VS Code, the "Markdown PDF" extension (yzane.markdown-pdf) exports each file directly, with simpler styling.
