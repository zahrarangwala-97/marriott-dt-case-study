# PDF Export

The three files here are PDF-ready copies of `case-study/`, made on December 14, 2026. The only difference is the `<!-- pagebreak -->` markers at section boundaries. If you edit a document in `case-study/` after this date, regenerate these copies first so the PDFs match.

No PDFs have been generated. Convert them after you complete and sign the Verification Pledge.

## Convert

**VS Code:** install the "Markdown PDF" extension (yzane.markdown-pdf), open each file, then right-click and choose "Markdown PDF: Export (pdf)".

**Pandoc:**

```bash
pandoc exports/Marriott_Case.md -o exports/Marriott_Case.pdf --pdf-engine=wkhtmltopdf
pandoc exports/Marriott_Additional_Sources.md -o exports/Marriott_Additional_Sources.pdf --pdf-engine=wkhtmltopdf
pandoc exports/Marriott_Supplement.md -o exports/Marriott_Supplement.pdf --pdf-engine=wkhtmltopdf
```

**Suggested header and footer:** header "Beyond the Check-In Desk: Marriott International" with the document name; footer "ITEC-617, Fall 2026. For classroom use only" with page numbers.

Check after converting: the long tables in Additional Sources (data points and timeline) fit the page width, and footnotes appear at the end of each document.
