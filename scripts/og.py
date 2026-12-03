"""Genera le immagini di anteprima social (1200x630) e l'icona Apple.
Uso: python3 scripts/og.py  (richiede cairosvg). Output in src/assets/og/."""
import json, os, textwrap, html
import cairosvg
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "assets", "og")
os.makedirs(OUT, exist_ok=True)
MARK = '<rect width="64" height="64" rx="14" fill="#0f4c5c"/><path d="M18 46V18h15a10 10 0 0 1 0 20h-7" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="45.5" cy="45.5" r="6.5" fill="#c8553d"/>'
def card(title, sub, foot):
    lines = textwrap.wrap(title, 30)[:4]
    t = "".join(f'<text x="80" y="{250 + i*72}" font-family="Noto Serif, DejaVu Serif, serif" font-size="58" font-weight="700" fill="#14202b">{html.escape(l)}</text>' for i, l in enumerate(lines))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#f7f5f0"/><rect x="0" y="0" width="1200" height="14" fill="#0f4c5c"/>
<g transform="translate(80,70) scale(1.25)">{MARK}</g>
<text x="175" y="125" font-family="DejaVu Sans, sans-serif" font-size="44" font-weight="800" fill="#14202b">Posti<tspan fill="#0f4c5c">Fissi</tspan></text>
{t}
<text x="80" y="{270 + len(lines)*72}" font-family="DejaVu Sans, sans-serif" font-size="30" fill="#56616c">{html.escape(sub)}</text>
<rect x="80" y="520" width="1040" height="2" fill="#dcd7cc"/>
<text x="80" y="575" font-family="DejaVu Sans, sans-serif" font-size="28" font-weight="700" fill="#c8553d">{html.escape(foot)}</text>
</svg>'''
def save(name, svg):
    cairosvg.svg2png(bytestring=svg.encode(), write_to=os.path.join(OUT, name), output_width=1200, output_height=630)
save("default.png", card("Concorsi pubblici aperti, spiegati semplici", "Schede verificate e link diretto al bando ufficiale", "Cerca per regione · titolo di studio · settore · scadenza"))
data = json.load(open(os.path.join(ROOT, "src", "data", "concorsi.json")))
for c in data:
    posti = f"{c['posti']} posti" if c.get("posti") else "Posti non specificati"
    save(c["slug"] + ".png", card(c["titolo"], (c["ente"] if len(c["ente"])<=62 else c["ente"][:60].rsplit(" ",1)[0]+" …"), f"{posti} · {c['titoloStudio']} · scade il {c['scadenzaTesto']}"))
icon = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">{MARK}</svg>'
cairosvg.svg2png(bytestring=icon.encode(), write_to=os.path.join(ROOT, "src", "assets", "apple-touch-icon.png"), output_width=180, output_height=180)
print("ok", len(data) + 1, "immagini")
