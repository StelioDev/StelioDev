#!/usr/bin/env python3
"""
Generate an editable Glass Crafter Work Completion Report (.docx).

Output: /workspace/docs/Glass_Crafter_Work_Report_TEMPLATE.docx
"""

from __future__ import annotations

from datetime import date
from pathlib import Path

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt


def _set_cell_text(cell, text: str, *, bold: bool = False) -> None:
    cell.text = ""
    p = cell.paragraphs[0]
    run = p.add_run(text)
    run.bold = bold
    p.paragraph_format.space_after = Pt(2)


def _add_heading(document: Document, text: str) -> None:
    p = document.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    run = p.add_run(text)
    run.bold = True
    run.font.size = Pt(13)
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(4)


def _add_small_note(document: Document, text: str) -> None:
    p = document.add_paragraph()
    run = p.add_run(text)
    run.italic = True
    run.font.size = Pt(9)
    p.paragraph_format.space_after = Pt(6)


def generate(output_path: Path) -> None:
    document = Document()

    # Title
    title = document.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = title.add_run("Glass Crafter Work Completion Report")
    r.bold = True
    r.font.size = Pt(18)

    subtitle = document.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = subtitle.add_run("Before / After Photos • Work Summary • Customer Sign-Off")
    r.font.size = Pt(10)

    document.add_paragraph()

    # Header block
    hdr = document.add_table(rows=2, cols=2)
    hdr.alignment = WD_TABLE_ALIGNMENT.CENTER
    hdr.autofit = True

    _set_cell_text(hdr.cell(0, 0), "Company Name:\nAddress:\nPhone:\nEmail:", bold=True)
    _set_cell_text(
        hdr.cell(0, 1),
        f"Report Date: {date.today().isoformat()}\nJob #: ______________________\nWork Order / PO #: ______________________",
    )
    _set_cell_text(hdr.cell(1, 0), "Technician / Installer: ______________________", bold=True)
    _set_cell_text(hdr.cell(1, 1), "Supervisor (if applicable): ______________________")

    document.add_paragraph()

    # Job information
    _add_heading(document, "Job Information")
    info = document.add_table(rows=8, cols=2)
    info.alignment = WD_TABLE_ALIGNMENT.CENTER
    info.autofit = True

    rows = [
        ("Customer / Client Name", "______________________________________________"),
        ("Site Address", "______________________________________________\n______________________________________________"),
        ("Contact (Name / Phone / Email)", "______________________________________________\n______________________________________________"),
        ("Service Type", "☐ Install   ☐ Repair   ☐ Replacement   ☐ Emergency   ☐ Other: ____________"),
        ("Area / Location", "______________________________________________"),
        ("Glass Details", "Type: __________________  Thickness: __________  Tempered? ☐ Yes ☐ No"),
        ("Start / Finish Time", "Start: ________  Finish: ________  Total Hours: ________"),
        ("Weather / Conditions (optional)", "______________________________________________"),
    ]
    for i, (label, value) in enumerate(rows):
        _set_cell_text(info.cell(i, 0), f"{label}:", bold=True)
        _set_cell_text(info.cell(i, 1), value)

    document.add_paragraph()

    # Scope / notes
    _add_heading(document, "Scope of Work / Requested Service")
    document.add_paragraph("______________________________________________________________________________")
    document.add_paragraph("______________________________________________________________________________")
    document.add_paragraph("______________________________________________________________________________")

    _add_heading(document, "Work Performed (check all that apply)")
    wp = document.add_table(rows=6, cols=2)
    wp.alignment = WD_TABLE_ALIGNMENT.CENTER
    wp.autofit = True
    left = [
        "☐ Measured / Verified Opening",
        "☐ Removed Existing Glass / Hardware",
        "☐ Prepped Frame / Cleaned Surface",
        "☐ Installed New Glass",
        "☐ Applied Silicone / Sealant",
        "☐ Cleaned & Polished Glass",
    ]
    right = [
        "☐ Installed / Adjusted Hardware",
        "☐ Replaced Gaskets / Setting Blocks",
        "☐ Inspected for Chips / Scratches",
        "☐ Leak / Water Test (if applicable)",
        "☐ Safety Check Completed",
        "☐ Site Left Clean (debris removed)",
    ]
    for i in range(6):
        _set_cell_text(wp.cell(i, 0), left[i])
        _set_cell_text(wp.cell(i, 1), right[i])

    document.add_paragraph()

    _add_heading(document, "Materials Used")
    materials = document.add_table(rows=6, cols=3)
    materials.alignment = WD_TABLE_ALIGNMENT.CENTER
    materials.autofit = True
    _set_cell_text(materials.cell(0, 0), "Item / Product", bold=True)
    _set_cell_text(materials.cell(0, 1), "Qty", bold=True)
    _set_cell_text(materials.cell(0, 2), "Notes / Batch / Color", bold=True)
    for r in range(1, 6):
        _set_cell_text(materials.cell(r, 0), "__________________________________")
        _set_cell_text(materials.cell(r, 1), "_____")
        _set_cell_text(materials.cell(r, 2), "__________________________________")

    document.add_paragraph()

    # Photos
    _add_heading(document, "Before Photos")
    _add_small_note(document, "Tip: click a placeholder and paste an image, or use Insert → Pictures.")
    before = document.add_table(rows=2, cols=2)
    before.alignment = WD_TABLE_ALIGNMENT.CENTER
    before.autofit = True
    _set_cell_text(before.cell(0, 0), "BEFORE PHOTO 1\n\n(Insert image here)\n\nNotes: __________________________")
    _set_cell_text(before.cell(0, 1), "BEFORE PHOTO 2\n\n(Insert image here)\n\nNotes: __________________________")
    _set_cell_text(before.cell(1, 0), "BEFORE PHOTO 3\n\n(Insert image here)\n\nNotes: __________________________")
    _set_cell_text(before.cell(1, 1), "BEFORE PHOTO 4\n\n(Insert image here)\n\nNotes: __________________________")

    document.add_paragraph()

    _add_heading(document, "After Photos")
    _add_small_note(document, "Include close-ups of corners/sealant lines and overall finished view if possible.")
    after = document.add_table(rows=2, cols=2)
    after.alignment = WD_TABLE_ALIGNMENT.CENTER
    after.autofit = True
    _set_cell_text(after.cell(0, 0), "AFTER PHOTO 1\n\n(Insert image here)\n\nNotes: __________________________")
    _set_cell_text(after.cell(0, 1), "AFTER PHOTO 2\n\n(Insert image here)\n\nNotes: __________________________")
    _set_cell_text(after.cell(1, 0), "AFTER PHOTO 3\n\n(Insert image here)\n\nNotes: __________________________")
    _set_cell_text(after.cell(1, 1), "AFTER PHOTO 4\n\n(Insert image here)\n\nNotes: __________________________")

    document.add_paragraph()

    _add_heading(document, "Issues / Notes / Recommendations")
    document.add_paragraph("______________________________________________________________________________")
    document.add_paragraph("______________________________________________________________________________")
    document.add_paragraph("______________________________________________________________________________")
    document.add_paragraph("______________________________________________________________________________")

    document.add_paragraph()

    _add_heading(document, "Completion Statement")
    document.add_paragraph(
        "I confirm the work described above has been completed. The work area has been cleaned, "
        "and the glass/installation has been visually inspected for defects at the time of service."
    )
    document.add_paragraph("Warranty / Terms (if applicable): ______________________________________________")

    document.add_paragraph()

    # Sign-off
    _add_heading(document, "Sign-Off")
    sign = document.add_table(rows=4, cols=2)
    sign.alignment = WD_TABLE_ALIGNMENT.CENTER
    sign.autofit = True

    _set_cell_text(sign.cell(0, 0), "Customer / Client Name:", bold=True)
    _set_cell_text(sign.cell(0, 1), "______________________________________________")
    _set_cell_text(sign.cell(1, 0), "Customer Signature:", bold=True)
    _set_cell_text(sign.cell(1, 1), "______________________________________________    Date: ____________")
    _set_cell_text(sign.cell(2, 0), "Technician Signature:", bold=True)
    _set_cell_text(sign.cell(2, 1), "______________________________________________    Date: ____________")
    _set_cell_text(sign.cell(3, 0), "Supervisor Signature (optional):", bold=True)
    _set_cell_text(sign.cell(3, 1), "______________________________________________    Date: ____________")

    output_path.parent.mkdir(parents=True, exist_ok=True)
    document.save(str(output_path))


def main() -> None:
    out = Path("/workspace/docs/Glass_Crafter_Work_Report_TEMPLATE.docx")
    generate(out)
    print(f"Wrote: {out}")


if __name__ == "__main__":
    main()

