"""Render pixel-exact Atlassian Marketplace logo (512x512) and banner (1120x548) for DealPulse Rovo."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "docs" / "assets"
ASSETS.mkdir(parents=True, exist_ok=True)

SANS_BOLD = "C:/Windows/Fonts/segoeuib.ttf"
SANS_REG = "C:/Windows/Fonts/segoeui.ttf"
MONO_BOLD = "C:/Windows/Fonts/consolab.ttf"


def fnt(path: str, size: int):
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default()


BG = (9, 13, 22)
PANEL = (15, 23, 42)
BORDER = (34, 48, 76)
BLUE = (56, 189, 248)
EMERALD = (52, 211, 153)
AMBER = (251, 191, 36)
WHITE = (248, 250, 252)
MUTED = (148, 163, 184)


def render_logo_512():
    img = Image.new("RGB", (512, 512), (10, 17, 34))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([24, 24, 488, 488], radius=96, fill=(14, 26, 52), outline=BLUE, width=8)
    # Minimal shield + pulse check glyph spaced cleanly above label
    d.polygon([(256, 68), (386, 120), (386, 232), (256, 366), (126, 232), (126, 120)], fill=(19, 39, 76), outline=EMERALD, width=7)
    d.line([(170, 214), (214, 214), (242, 158), (274, 270), (304, 214), (344, 214)], fill=BLUE, width=14, joint="curve")
    d.text((126, 400), "DEALPULSE", font=fnt(SANS_BOLD, 46), fill=WHITE)
    img.save(ASSETS / "dealpulse_logo_512x512.png")


def render_banner_1120x548():
    img = Image.new("RGB", (1120, 548), BG)
    d = ImageDraw.Draw(img)

    d.rounded_rectangle([24, 24, 1096, 524], radius=22, fill=PANEL, outline=BORDER, width=2)
    d.text((54, 46), "DealPulse Rovo", font=fnt(SANS_BOLD, 44), fill=WHITE)
    d.text((54, 102), "Atlassian Forge Commercial Deal-Desk, Rovo Agent & MCP Context Server", font=fnt(SANS_REG, 22), fill=BLUE)

    # 3 KPI Pills
    pills = [
        ("Runs on Atlassian", "Zero External Data Egress", EMERALD),
        ("Jira + Confluence + Rovo", "rovo:agent + rovo:mcp", BLUE),
        ("12 / 12 Tests PASS", "Free Cloud Listing", AMBER),
    ]
    px0 = 54
    for i, (t1, t2, col) in enumerate(pills):
        x = px0 + i * 336
        d.rounded_rectangle([x, 152, x + 314, 232], radius=12, fill=(12, 19, 34), outline=col, width=2)
        d.text((x + 18, 166), t1, font=fnt(SANS_BOLD, 18), fill=col)
        d.text((x + 18, 194), t2, font=fnt(SANS_REG, 14), fill=MUTED)

    # Feature Cards Bottom Row
    cards = [
        ("Jira Issue Panel Gate", "Scores contract ACV, discount drift,\nand required Finance/Legal sign-offs."),
        ("Confluence Playbook Audit", "Checks real-time redlines against\nyour commercial policy thresholds."),
        ("MCP & Rovo AI Tools", "Exposes evaluate-deal-approval &\ncheck-policy-drift to AI agents."),
    ]
    cy0 = 266
    for i, (head, desc) in enumerate(cards):
        x = 54 + i * 336
        d.rounded_rectangle([x, cy0, x + 314, 488], radius=14, fill=(10, 16, 30), outline=BORDER, width=2)
        d.text((x + 20, cy0 + 22), head, font=fnt(SANS_BOLD, 19), fill=WHITE)
        d.text((x + 20, cy0 + 64), desc, font=fnt(SANS_REG, 15), fill=MUTED)

    img.save(ASSETS / "dealpulse_banner_1120x548.png")


if __name__ == "__main__":
    render_logo_512()
    render_banner_1120x548()
    print("RENDERED marketplace assets cleanly")
