from __future__ import annotations

import re
from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION_START
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "DESIGN_SYSTEM.md"
OUTPUT = ROOT / "HIFU_Nairobi_Website_Design_System_CN.docx"

# Preset: compact_reference_guide
# Named override: HIFU Nairobi brand palette and Chinese font fallback.
BRAND_NAVY = "003B69"
BRAND_BLUE = "0068A1"
BRAND_PEACH = "F3A680"
BRAND_PEACH_SOFT = "FFE8D6"
BRAND_CREAM = "FFF8F1"
BRAND_SURFACE = "FFF4EB"
SECONDARY = "DCEEFA"
INK = "15212A"
MUTED = "42525F"
BORDER = "D8E4EB"
WHITE = "FFFFFF"

CONTENT_WIDTH_DXA = 9360
TABLE_INDENT_DXA = 120
CELL_MARGIN_DXA = {"top": 80, "bottom": 80, "start": 120, "end": 120}


def set_run_font(run, name="Calibri", east_asia="Microsoft YaHei", size=None,
                 color=None, bold=None, italic=None):
    run.font.name = name
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.get_or_add_rFonts()
    rfonts.set(qn("w:ascii"), name)
    rfonts.set(qn("w:hAnsi"), name)
    rfonts.set(qn("w:eastAsia"), east_asia)
    if size is not None:
        run.font.size = Pt(size)
    if color is not None:
        run.font.color.rgb = RGBColor.from_string(color)
    if bold is not None:
        run.bold = bold
    if italic is not None:
        run.italic = italic


def set_style_font(style, name="Calibri", east_asia="Microsoft YaHei",
                   size=None, color=None, bold=None):
    style.font.name = name
    rpr = style.element.get_or_add_rPr()
    rfonts = rpr.get_or_add_rFonts()
    rfonts.set(qn("w:ascii"), name)
    rfonts.set(qn("w:hAnsi"), name)
    rfonts.set(qn("w:eastAsia"), east_asia)
    if size is not None:
        style.font.size = Pt(size)
    if color is not None:
        style.font.color.rgb = RGBColor.from_string(color)
    if bold is not None:
        style.font.bold = bold


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)
    shd.set(qn("w:val"), "clear")


def set_paragraph_shading(paragraph, fill):
    ppr = paragraph._p.get_or_add_pPr()
    shd = ppr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        ppr.append(shd)
    shd.set(qn("w:fill"), fill)
    shd.set(qn("w:val"), "clear")


def set_paragraph_border(paragraph, side="bottom", color=BORDER, size=8,
                         space=6, style="single"):
    ppr = paragraph._p.get_or_add_pPr()
    pbdr = ppr.find(qn("w:pBdr"))
    if pbdr is None:
        pbdr = OxmlElement("w:pBdr")
        ppr.append(pbdr)
    edge = pbdr.find(qn(f"w:{side}"))
    if edge is None:
        edge = OxmlElement(f"w:{side}")
        pbdr.append(edge)
    edge.set(qn("w:val"), style)
    edge.set(qn("w:sz"), str(size))
    edge.set(qn("w:space"), str(space))
    edge.set(qn("w:color"), color)


def set_cell_margins(cell):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = tc_pr.find(qn("w:tcMar"))
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for side, value in CELL_MARGIN_DXA.items():
        node = tc_mar.find(qn(f"w:{side}"))
        if node is None:
            node = OxmlElement(f"w:{side}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def set_table_borders(table, color=BORDER, size=5):
    tbl_pr = table._tbl.tblPr
    borders = tbl_pr.find(qn("w:tblBorders"))
    if borders is None:
        borders = OxmlElement("w:tblBorders")
        tbl_pr.append(borders)
    for edge_name in ("top", "left", "bottom", "right", "insideH", "insideV"):
        edge = borders.find(qn(f"w:{edge_name}"))
        if edge is None:
            edge = OxmlElement(f"w:{edge_name}")
            borders.append(edge)
        edge.set(qn("w:val"), "single")
        edge.set(qn("w:sz"), str(size))
        edge.set(qn("w:space"), "0")
        edge.set(qn("w:color"), color)


def set_table_geometry(table, widths_dxa):
    table.autofit = False
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    tbl_pr = table._tbl.tblPr

    tbl_w = tbl_pr.find(qn("w:tblW"))
    if tbl_w is None:
        tbl_w = OxmlElement("w:tblW")
        tbl_pr.append(tbl_w)
    tbl_w.set(qn("w:w"), str(sum(widths_dxa)))
    tbl_w.set(qn("w:type"), "dxa")

    tbl_ind = tbl_pr.find(qn("w:tblInd"))
    if tbl_ind is None:
        tbl_ind = OxmlElement("w:tblInd")
        tbl_pr.append(tbl_ind)
    tbl_ind.set(qn("w:w"), str(TABLE_INDENT_DXA))
    tbl_ind.set(qn("w:type"), "dxa")

    layout = tbl_pr.find(qn("w:tblLayout"))
    if layout is None:
        layout = OxmlElement("w:tblLayout")
        tbl_pr.append(layout)
    layout.set(qn("w:type"), "fixed")

    grid = table._tbl.tblGrid
    for child in list(grid):
        grid.remove(child)
    for width in widths_dxa:
        col = OxmlElement("w:gridCol")
        col.set(qn("w:w"), str(width))
        grid.append(col)

    for row in table.rows:
        for index, cell in enumerate(row.cells):
            width = widths_dxa[index]
            tc_pr = cell._tc.get_or_add_tcPr()
            tc_w = tc_pr.find(qn("w:tcW"))
            if tc_w is None:
                tc_w = OxmlElement("w:tcW")
                tc_pr.append(tc_w)
            tc_w.set(qn("w:w"), str(width))
            tc_w.set(qn("w:type"), "dxa")
            cell.width = Inches(width / 1440)
            set_cell_margins(cell)


def repeat_table_header(row):
    tr_pr = row._tr.get_or_add_trPr()
    tbl_header = tr_pr.find(qn("w:tblHeader"))
    if tbl_header is None:
        tbl_header = OxmlElement("w:tblHeader")
        tr_pr.append(tbl_header)
    tbl_header.set(qn("w:val"), "true")


def add_page_number(paragraph):
    run = paragraph.add_run()
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = " PAGE "
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    fld_text = OxmlElement("w:t")
    fld_text.text = "1"
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run._r.extend([fld_begin, instr, fld_sep, fld_text, fld_end])
    set_run_font(run, size=8.5, color=MUTED)


def add_inline(paragraph, text, default_size=11, default_color=INK):
    text = text.replace("&rarr;", "→")
    pattern = re.compile(r"(\*\*.*?\*\*|`.*?`)")
    cursor = 0
    for match in pattern.finditer(text):
        if match.start() > cursor:
            run = paragraph.add_run(text[cursor:match.start()])
            set_run_font(run, size=default_size, color=default_color)
        token = match.group(0)
        if token.startswith("**"):
            run = paragraph.add_run(token[2:-2])
            set_run_font(run, size=default_size, color=default_color, bold=True)
        else:
            run = paragraph.add_run(token[1:-1])
            set_run_font(run, name="Consolas", east_asia="Microsoft YaHei",
                         size=max(default_size - 1, 8), color=BRAND_NAVY)
            run.font.highlight_color = None
        cursor = match.end()
    if cursor < len(text):
        run = paragraph.add_run(text[cursor:])
        set_run_font(run, size=default_size, color=default_color)


def add_numbering_definition(numbering, abstract_id, num_fmt, level_text,
                             marker_font="Calibri", levels=1, second_level_text="–"):
    abstract = OxmlElement("w:abstractNum")
    abstract.set(qn("w:abstractNumId"), str(abstract_id))
    nsid = OxmlElement("w:nsid")
    nsid.set(qn("w:val"), f"A1B2C{abstract_id:03X}"[-8:])
    abstract.append(nsid)
    multi = OxmlElement("w:multiLevelType")
    multi.set(qn("w:val"), "hybridMultilevel" if levels > 1 else "singleLevel")
    abstract.append(multi)

    for level_index in range(levels):
        lvl = OxmlElement("w:lvl")
        lvl.set(qn("w:ilvl"), str(level_index))
        start = OxmlElement("w:start")
        start.set(qn("w:val"), "1")
        lvl.append(start)
        fmt = OxmlElement("w:numFmt")
        fmt.set(qn("w:val"), num_fmt)
        lvl.append(fmt)
        text = OxmlElement("w:lvlText")
        text.set(qn("w:val"), level_text if level_index == 0 else second_level_text)
        lvl.append(text)
        jc = OxmlElement("w:lvlJc")
        jc.set(qn("w:val"), "left")
        lvl.append(jc)

        text_indent = 540 if level_index == 0 else 990
        ppr = OxmlElement("w:pPr")
        tabs = OxmlElement("w:tabs")
        tab = OxmlElement("w:tab")
        tab.set(qn("w:val"), "num")
        tab.set(qn("w:pos"), str(text_indent))
        tabs.append(tab)
        ppr.append(tabs)
        ind = OxmlElement("w:ind")
        ind.set(qn("w:left"), str(text_indent))
        ind.set(qn("w:hanging"), "270")
        ppr.append(ind)
        lvl.append(ppr)

        rpr = OxmlElement("w:rPr")
        rfonts = OxmlElement("w:rFonts")
        rfonts.set(qn("w:ascii"), marker_font)
        rfonts.set(qn("w:hAnsi"), marker_font)
        rfonts.set(qn("w:eastAsia"), "Microsoft YaHei")
        rpr.append(rfonts)
        color = OxmlElement("w:color")
        color.set(qn("w:val"), BRAND_BLUE)
        rpr.append(color)
        lvl.append(rpr)

        abstract.append(lvl)
    numbering.append(abstract)


def add_num_instance(numbering, abstract_id, num_id):
    num = OxmlElement("w:num")
    num.set(qn("w:numId"), str(num_id))
    abstract_ref = OxmlElement("w:abstractNumId")
    abstract_ref.set(qn("w:val"), str(abstract_id))
    num.append(abstract_ref)
    level_override = OxmlElement("w:lvlOverride")
    level_override.set(qn("w:ilvl"), "0")
    start_override = OxmlElement("w:startOverride")
    start_override.set(qn("w:val"), "1")
    level_override.append(start_override)
    num.append(level_override)
    numbering.append(num)


class NumberingManager:
    def __init__(self, document):
        self.numbering = document.part.numbering_part.element
        abstract_ids = [int(x.get(qn("w:abstractNumId"))) for x in self.numbering.findall(qn("w:abstractNum"))]
        num_ids = [int(x.get(qn("w:numId"))) for x in self.numbering.findall(qn("w:num"))]
        base_abstract = max(abstract_ids, default=0) + 1
        self.next_num_id = max(num_ids, default=0) + 1
        self.abstracts = {
            "bullet": base_abstract,
            "decimal": base_abstract + 1,
            "check": base_abstract + 2,
        }
        add_numbering_definition(
            self.numbering,
            self.abstracts["bullet"],
            "bullet",
            "•",
            levels=2,
            second_level_text="–",
        )
        add_numbering_definition(self.numbering, self.abstracts["decimal"], "decimal", "%1.")
        add_numbering_definition(self.numbering, self.abstracts["check"], "bullet", "☐", "Segoe UI Symbol")

    def new_instance(self, kind):
        num_id = self.next_num_id
        self.next_num_id += 1
        add_num_instance(self.numbering, self.abstracts[kind], num_id)
        return num_id

    def apply(self, paragraph, num_id, level=0):
        ppr = paragraph._p.get_or_add_pPr()
        num_pr = ppr.find(qn("w:numPr"))
        if num_pr is None:
            num_pr = OxmlElement("w:numPr")
            ppr.append(num_pr)
        ilvl = OxmlElement("w:ilvl")
        ilvl.set(qn("w:val"), str(level))
        num = OxmlElement("w:numId")
        num.set(qn("w:val"), str(num_id))
        num_pr.extend([ilvl, num])


def table_widths(column_count):
    presets = {
        1: [9360],
        2: [2700, 6660],
        3: [1900, 2400, 5060],
        4: [1650, 2100, 1600, 4010],
        5: [1400, 1900, 2200, 1300, 2560],
    }
    if column_count in presets:
        return presets[column_count]
    base = CONTENT_WIDTH_DXA // column_count
    widths = [base] * column_count
    widths[-1] += CONTENT_WIDTH_DXA - sum(widths)
    return widths


def is_dark(hex_color):
    red, green, blue = int(hex_color[:2], 16), int(hex_color[2:4], 16), int(hex_color[4:6], 16)
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue < 130


def add_markdown_table(document, rows):
    header = rows[0]
    body = rows[1:]
    column_count = len(header)
    widths = table_widths(column_count)
    table = document.add_table(rows=1, cols=column_count)
    set_table_geometry(table, widths)
    set_table_borders(table)
    repeat_table_header(table.rows[0])

    for index, text in enumerate(header):
        cell = table.rows[0].cells[index]
        set_cell_shading(cell, SECONDARY)
        cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
        p = cell.paragraphs[0]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.line_spacing = 1.15
        # Keep the table header attached to the first data row so Word does not
        # leave a repeated header by itself at the foot of a page.
        p.paragraph_format.keep_with_next = True
        add_inline(p, text, default_size=8.5, default_color=BRAND_NAVY)
        for run in p.runs:
            run.bold = True

    for values in body:
        row = table.add_row()
        for index, text in enumerate(values):
            cell = row.cells[index]
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.15
            add_inline(p, text, default_size=8.5, default_color=INK)

            hex_match = re.fullmatch(r"`?(#[0-9A-Fa-f]{6})`?", text.strip())
            if hex_match:
                fill = hex_match.group(1)[1:].upper()
                set_cell_shading(cell, fill)
                color = WHITE if is_dark(fill) else INK
                for run in p.runs:
                    run.font.color.rgb = RGBColor.from_string(color)
                    run.bold = True
    document.add_paragraph().paragraph_format.space_after = Pt(0)


def configure_document(document):
    section = document.sections[0]
    section.page_width = Inches(8.5)
    section.page_height = Inches(11)
    section.top_margin = Inches(1)
    section.bottom_margin = Inches(1)
    section.left_margin = Inches(1)
    section.right_margin = Inches(1)
    section.header_distance = Inches(0.492)
    section.footer_distance = Inches(0.492)
    section.different_first_page_header_footer = True

    normal = document.styles["Normal"]
    set_style_font(normal, size=11, color=INK)
    normal.paragraph_format.space_before = Pt(0)
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.25

    h1 = document.styles["Heading 1"]
    set_style_font(h1, size=16, color=BRAND_NAVY, bold=True)
    h1.paragraph_format.space_before = Pt(18)
    h1.paragraph_format.space_after = Pt(10)
    h1.paragraph_format.line_spacing = 1.1
    h1.paragraph_format.keep_with_next = True
    h1.paragraph_format.page_break_before = False

    h2 = document.styles["Heading 2"]
    set_style_font(h2, size=13, color=BRAND_BLUE, bold=True)
    h2.paragraph_format.space_before = Pt(14)
    h2.paragraph_format.space_after = Pt(7)
    h2.paragraph_format.line_spacing = 1.1
    h2.paragraph_format.keep_with_next = True

    h3 = document.styles["Heading 3"]
    set_style_font(h3, size=12, color=BRAND_NAVY, bold=True)
    h3.paragraph_format.space_before = Pt(10)
    h3.paragraph_format.space_after = Pt(5)
    h3.paragraph_format.keep_with_next = True

    code = document.styles.add_style("HIFU Code", 1)
    set_style_font(code, name="Consolas", east_asia="Microsoft YaHei", size=8.5, color=BRAND_NAVY)
    code.paragraph_format.space_before = Pt(3)
    code.paragraph_format.space_after = Pt(8)
    code.paragraph_format.line_spacing = 1.05
    code.paragraph_format.left_indent = Inches(0.12)
    code.paragraph_format.right_indent = Inches(0.08)

    # Quiet running header, absent on cover page.
    header = section.header
    p = header.paragraphs[0]
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.tab_stops.add_tab_stop(Inches(6.5))
    run = p.add_run("HIFU NAIROBI")
    set_run_font(run, size=8, color=BRAND_BLUE, bold=True)
    run = p.add_run("\tWEBSITE DESIGN SYSTEM · V1.0")
    set_run_font(run, size=8, color=MUTED)
    set_paragraph_border(p, color=BORDER, size=5, space=5)

    footer = section.footer
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(4)
    run = p.add_run("HIFU Nairobi  ·  ")
    set_run_font(run, size=8.5, color=MUTED)
    add_page_number(p)

    first_footer = section.first_page_footer
    p = first_footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run("HIFU Nairobi · Website Design System · 2026")
    set_run_font(run, size=8.5, color=MUTED)

    settings = document.settings.element
    update = settings.find(qn("w:updateFields"))
    if update is None:
        update = OxmlElement("w:updateFields")
        settings.append(update)
    update.set(qn("w:val"), "true")


def add_cover(document):
    spacer = document.add_paragraph()
    spacer.paragraph_format.space_after = Pt(96)

    kicker = document.add_paragraph()
    kicker.alignment = WD_ALIGN_PARAGRAPH.CENTER
    kicker.paragraph_format.space_after = Pt(18)
    run = kicker.add_run("BRAND · DESIGN · DEVELOPMENT")
    set_run_font(run, size=10, color=BRAND_PEACH, bold=True)
    run.font.letter_spacing = None

    title = document.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title.paragraph_format.space_after = Pt(10)
    title.paragraph_format.line_spacing = 1.05
    run = title.add_run("HIFU Nairobi")
    set_run_font(run, name="Calibri", east_asia="Microsoft YaHei", size=31,
                 color=BRAND_NAVY, bold=True)

    subtitle = document.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subtitle.paragraph_format.space_after = Pt(24)
    subtitle.paragraph_format.line_spacing = 1.15
    run = subtitle.add_run("网站设计系统与开发规范")
    set_run_font(run, size=19, color=BRAND_BLUE, bold=True)

    rule = document.add_paragraph()
    rule.alignment = WD_ALIGN_PARAGRAPH.CENTER
    rule.paragraph_format.left_indent = Inches(1.8)
    rule.paragraph_format.right_indent = Inches(1.8)
    rule.paragraph_format.space_after = Pt(22)
    set_paragraph_border(rule, color=BRAND_PEACH, size=16, space=3)

    tagline = document.add_paragraph()
    tagline.alignment = WD_ALIGN_PARAGRAPH.CENTER
    tagline.paragraph_format.left_indent = Inches(0.8)
    tagline.paragraph_format.right_indent = Inches(0.8)
    tagline.paragraph_format.space_after = Pt(82)
    tagline.paragraph_format.line_spacing = 1.3
    run = tagline.add_run("专业可信的医疗技术，以温和、尊重女性的方式呈现")
    set_run_font(run, size=12.5, color=MUTED, italic=True)

    meta = document.add_paragraph()
    meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    meta.paragraph_format.space_after = Pt(5)
    run = meta.add_run("VERSION 1.0")
    set_run_font(run, size=9, color=BRAND_NAVY, bold=True)
    meta = document.add_paragraph()
    meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = meta.add_run("2026-07-16  ·  LIGHT THEME BASELINE")
    set_run_font(run, size=9, color=MUTED)
    document.add_page_break()


def add_front_matter(document, numbering, section_titles):
    p = document.add_paragraph()
    p.paragraph_format.space_after = Pt(8)
    run = p.add_run("文档导览")
    set_run_font(run, size=20, color=BRAND_NAVY, bold=True)

    lead = document.add_paragraph()
    lead.paragraph_format.space_before = Pt(2)
    lead.paragraph_format.space_after = Pt(14)
    lead.paragraph_format.left_indent = Inches(0.15)
    lead.paragraph_format.right_indent = Inches(0.15)
    set_paragraph_shading(lead, BRAND_SURFACE)
    set_paragraph_border(lead, side="left", color=BRAND_PEACH, size=18, space=8)
    add_inline(
        lead,
        "本规范用于统一 HIFU Nairobi 官网的品牌表达、视觉规格、组件行为与工程实现。设计师、内容团队和开发人员应以本文件作为新增页面与组件的共同基线。",
        default_size=10.5,
    )

    guide_num = numbering.new_instance("decimal")
    for title in section_titles:
        p = document.add_paragraph()
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(4)
        p.paragraph_format.line_spacing = 1.2
        numbering.apply(p, guide_num)
        add_inline(p, re.sub(r"^\d+\.\s*", "", title), default_size=10.5)

    note = document.add_paragraph()
    note.paragraph_format.space_before = Pt(14)
    note.paragraph_format.space_after = Pt(0)
    run = note.add_run("适用状态：")
    set_run_font(run, size=10, color=BRAND_NAVY, bold=True)
    run = note.add_run("当前正式基线为浅色主题；暗色变量尚未完成系统化设计和验收。")
    set_run_font(run, size=10, color=MUTED)


def parse_table(lines, start):
    rows = []
    index = start
    while index < len(lines) and lines[index].strip().startswith("|"):
        line = lines[index].strip().strip("|")
        cells = [cell.strip() for cell in line.split("|")]
        if not all(re.fullmatch(r":?-{3,}:?", cell) for cell in cells):
            rows.append(cells)
        index += 1
    return rows, index


def add_code_block(document, code_lines, language):
    if language:
        label = document.add_paragraph()
        label.paragraph_format.space_before = Pt(4)
        label.paragraph_format.space_after = Pt(2)
        label.paragraph_format.keep_with_next = True
        run = label.add_run(language.upper())
        set_run_font(run, size=8, color=BRAND_BLUE, bold=True)
    p = document.add_paragraph(style="HIFU Code")
    p.paragraph_format.keep_together = True
    set_paragraph_shading(p, "F4F6F9")
    set_paragraph_border(p, side="left", color=BRAND_PEACH, size=16, space=8)
    for line_index, line in enumerate(code_lines):
        if line_index:
            p.add_run().add_break(WD_BREAK.LINE)
        run = p.add_run(line)
        set_run_font(run, name="Consolas", east_asia="Microsoft YaHei",
                     size=8.5, color=BRAND_NAVY)


def add_body(document, numbering, source_text):
    lines = source_text.splitlines()
    start = next(i for i, line in enumerate(lines) if line.startswith("## 1."))
    lines = lines[start:]
    index = 0
    paragraph_buffer = []

    def flush_paragraph():
        nonlocal paragraph_buffer
        if not paragraph_buffer:
            return
        text = " ".join(part.strip() for part in paragraph_buffer).strip()
        if text:
            p = document.add_paragraph()
            add_inline(p, text)
        paragraph_buffer = []

    while index < len(lines):
        raw = lines[index]
        line = raw.strip()

        if not line:
            flush_paragraph()
            index += 1
            continue

        if line == "---":
            flush_paragraph()
            index += 1
            continue

        if line.startswith("```"):
            flush_paragraph()
            language = line[3:].strip()
            index += 1
            code_lines = []
            while index < len(lines) and not lines[index].strip().startswith("```"):
                code_lines.append(lines[index])
                index += 1
            index += 1
            add_code_block(document, code_lines, language)
            continue

        if line.startswith("## "):
            flush_paragraph()
            document.add_paragraph(line[3:].strip(), style="Heading 1")
            index += 1
            continue

        if line.startswith("### "):
            flush_paragraph()
            document.add_paragraph(line[4:].strip(), style="Heading 2")
            index += 1
            continue

        if line.startswith("#### "):
            flush_paragraph()
            document.add_paragraph(line[5:].strip(), style="Heading 3")
            index += 1
            continue

        if line.startswith("|"):
            flush_paragraph()
            rows, index = parse_table(lines, index)
            if rows:
                add_markdown_table(document, rows)
            continue

        checklist = re.match(r"^- \[ \]\s+(.*)$", line)
        if checklist:
            flush_paragraph()
            num_id = numbering.new_instance("check")
            list_paragraphs = []
            while index < len(lines):
                match = re.match(r"^- \[ \]\s+(.*)$", lines[index].strip())
                if not match:
                    break
                p = document.add_paragraph()
                p.paragraph_format.space_after = Pt(4)
                p.paragraph_format.line_spacing = 1.25
                numbering.apply(p, num_id)
                add_inline(p, match.group(1))
                list_paragraphs.append(p)
                index += 1
            if 1 < len(list_paragraphs) <= 10:
                for p in list_paragraphs[:-1]:
                    p.paragraph_format.keep_with_next = True
            continue

        bullet = re.match(r"^-\s+(.*)$", line)
        if bullet:
            flush_paragraph()
            num_id = numbering.new_instance("bullet")
            list_paragraphs = []
            while index < len(lines):
                match = re.match(r"^(\s*)-\s+(.*)$", lines[index])
                if not match or re.match(r"^\s*- \[ \]", lines[index]):
                    break
                level = 1 if len(match.group(1)) >= 2 else 0
                p = document.add_paragraph()
                p.paragraph_format.space_after = Pt(4)
                p.paragraph_format.line_spacing = 1.25
                numbering.apply(p, num_id, level=level)
                add_inline(p, match.group(2).strip())
                list_paragraphs.append(p)
                index += 1
            # Keep short lists on one page. Apart from improving scanability, this
            # avoids a Word rendering quirk where a continued custom bullet list
            # can lose its marker on the first few items after a page break.
            if 1 < len(list_paragraphs) <= 10:
                for p in list_paragraphs[:-1]:
                    p.paragraph_format.keep_with_next = True
            continue

        ordered = re.match(r"^\d+\.\s+(.*)$", line)
        if ordered:
            flush_paragraph()
            num_id = numbering.new_instance("decimal")
            list_paragraphs = []
            while index < len(lines):
                match = re.match(r"^\d+\.\s+(.*)$", lines[index].strip())
                if not match:
                    break
                p = document.add_paragraph()
                p.paragraph_format.space_after = Pt(4)
                p.paragraph_format.line_spacing = 1.25
                numbering.apply(p, num_id)
                add_inline(p, match.group(1))
                list_paragraphs.append(p)
                index += 1
            if 1 < len(list_paragraphs) <= 10:
                for p in list_paragraphs[:-1]:
                    p.paragraph_format.keep_with_next = True
            continue

        paragraph_buffer.append(line)
        index += 1

    flush_paragraph()


def main():
    source_text = SOURCE.read_text(encoding="utf-8")
    section_titles = [
        match.group(1).strip()
        for match in re.finditer(r"^##\s+(\d+\..+)$", source_text, re.MULTILINE)
    ]

    document = Document()
    configure_document(document)
    numbering = NumberingManager(document)

    document.core_properties.title = "HIFU Nairobi 网站设计系统与开发规范"
    document.core_properties.subject = "网站配色、风格、规格、设计理念与开发应用规范"
    document.core_properties.author = "HIFU Nairobi"
    document.core_properties.keywords = "HIFU, Nairobi, Design System, Website, Brand"
    document.core_properties.comments = "Generated from the approved project design system baseline."

    add_cover(document)
    add_front_matter(document, numbering, section_titles)
    document.add_page_break()
    add_body(document, numbering, source_text)

    document.save(OUTPUT)
    print(f"CREATED={OUTPUT}")


if __name__ == "__main__":
    main()
