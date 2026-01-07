## Store board design (print-ready)

This folder contains a **print-ready SVG** store board design you can customize (logo, text, colors) and export to PDF/PNG for printing.

### Files

- **`store_board.svg`**: The editable design (A1 portrait, 594×841mm).
- **`store_board.pdf`**: A ready-to-print export (generated from the SVG).
- **`preview.png`**: A quick preview image.

### Quick customize

Open `store_board.svg` in **Inkscape** (recommended) and edit these text fields:

- **Brand name** (top-left)
- **Main headline** (center)
- **Offer / callout** (large badge)
- **Services list** (3 bullets)
- **Contact info** (footer)
- **QR placeholder** (replace with your QR code image)

Tip: In Inkscape you can use the **Text tool** to click any text and type.

### Export for printing

#### Inkscape (GUI)

1. File → Open → `store_board.svg`
2. File → Export → choose:
   - **PDF** for print shops (best), or
   - **PNG** if needed (set 300 DPI)

#### Command line (optional)

If you have Inkscape installed:

```bash
inkscape "store_board.svg" --export-type=pdf --export-filename="store_board.pdf"
inkscape "store_board.svg" --export-type=png --export-dpi=300 --export-filename="store_board_300dpi.png"
```

### Notes

- The design uses system fonts (no external downloads). If your print shop needs fonts outlined, in Inkscape: **Path → Object to Path** (make a copy first).
