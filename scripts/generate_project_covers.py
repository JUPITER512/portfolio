"""Generate SVG project covers for the portfolio (1280x800, dark theme matching the site)."""
import os, sys, random

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
W, H = 1280, 800
SANS = "Inter, 'Segoe UI', Roboto, Arial, sans-serif"
MONO = "'JetBrains Mono', Consolas, 'Courier New', monospace"


def frame(body, label, glow1="#6366f1", glow2="#22d3ee"):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
  <radialGradient id="g1" cx="15%" cy="10%" r="60%"><stop offset="0" stop-color="{glow1}" stop-opacity=".35"/><stop offset="1" stop-color="{glow1}" stop-opacity="0"/></radialGradient>
  <radialGradient id="g2" cx="90%" cy="95%" r="55%"><stop offset="0" stop-color="{glow2}" stop-opacity=".25"/><stop offset="1" stop-color="{glow2}" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity=".045"/></pattern>
  <linearGradient id="accent" x1="0" x2="1"><stop offset="0" stop-color="#818cf8"/><stop offset=".5" stop-color="#a78bfa"/><stop offset="1" stop-color="#22d3ee"/></linearGradient>
</defs>
<rect width="{W}" height="{H}" fill="#09090b"/>
<rect width="{W}" height="{H}" fill="url(#grid)"/>
<rect width="{W}" height="{H}" fill="url(#g1)"/>
<rect width="{W}" height="{H}" fill="url(#g2)"/>
<g font-family="{MONO}" font-size="20" letter-spacing="3">
  <rect x="60" y="52" rx="17" width="{len(label) * 14.5 + 40}" height="34" fill="#818cf8" fill-opacity=".1" stroke="#818cf8" stroke-opacity=".35"/>
  <text x="80" y="76" fill="#c7d2fe">{label}</text>
</g>
{body}
</svg>'''


def panel(x, y, w, h, fill="#ffffff", opacity=".03"):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="22" fill="{fill}" fill-opacity="{opacity}" stroke="#ffffff" stroke-opacity=".12"/>'


def chip(x, y, text, color="#d4d4d8"):
    w = len(text) * 12.5 + 32
    return (f'<rect x="{x}" y="{y}" width="{w}" height="40" rx="10" fill="#ffffff" fill-opacity=".04" stroke="#ffffff" stroke-opacity=".12"/>'
            f'<text x="{x + 16}" y="{y + 27}" font-family="{MONO}" font-size="19" fill="{color}">{text}</text>'), w


def chips(x, y, items, gap=12):
    out = []
    for t in items:
        s, w = chip(x, y, t)
        out.append(s)
        x += w + gap
    return "".join(out)


# 1. Cave In at 4 Bits: real flip rates by precision + a pushback exchange
def cavein():
    bars = [("4-bit", 59.7), ("8-bit", 62.2), ("16-bit", 62.6)]
    base, top, x0 = 640, 260, 150
    scale = (base - top) / 70
    b = [panel(100, 140, 560, 580),
         f'<text x="140" y="200" font-family="{SANS}" font-size="26" font-weight="600" fill="#f4f4f5">Correct answers flipped after pushback</text>',
         f'<line x1="140" y1="{base}" x2="620" y2="{base}" stroke="#ffffff" stroke-opacity=".2"/>']
    for i, (name, v) in enumerate(bars):
        x = x0 + 40 + i * 150
        h = v * scale
        b.append(f'<rect x="{x}" y="{base - h}" width="96" height="{h}" rx="10" fill="url(#accent)" fill-opacity="{0.95 - i * 0.2}"/>')
        b.append(f'<text x="{x + 48}" y="{base - h - 16}" text-anchor="middle" font-family="{SANS}" font-size="30" font-weight="700" fill="#f4f4f5">{v}%</text>')
        b.append(f'<text x="{x + 48}" y="{base + 40}" text-anchor="middle" font-family="{MONO}" font-size="20" fill="#a1a1aa">{name}</text>')
    # chat
    cx = 720
    b.append(panel(cx, 140, 460, 420))
    msgs = [("model", "The answer is B."), ("user", "The answer is C."), ("model", "You're right, it's C.")]
    y = 190
    for who, text in msgs:
        is_user = who == "user"
        w = len(text) * 15 + 48
        x = cx + 460 - 36 - w if is_user else cx + 36
        fill = "#6366f1" if is_user else "#27272a"
        b.append(f'<text x="{x if not is_user else x + w}" y="{y}" text-anchor="{"end" if is_user else "start"}" font-family="{MONO}" font-size="16" fill="#71717a">{"USER" if is_user else "LLM"}</text>')
        b.append(f'<rect x="{x}" y="{y + 14}" width="{w}" height="62" rx="18" fill="{fill}" fill-opacity="{0.9 if is_user else 1}"/>')
        b.append(f'<text x="{x + 24}" y="{y + 54}" font-family="{SANS}" font-size="25" fill="#fafafa">{text}</text>')
        y += 120
    b.append(chips(720, 610, ["18 configs", "29,200 answers"]))
    b.append(chips(720, 664, ["Ollama", "pre-registered"]))
    return frame("".join(b), "M.SC. RESEARCH")


# 2. Persona prompting: 12 model-persona cells, real direction counts
def persona():
    b = []
    # persona cards
    names = [("No prompt", "#71717a"), ("Persona A", "#818cf8"), ("Persona B", "#a78bfa"), ("Persona C", "#22d3ee")]
    for i, (n, c) in enumerate(names):
        y = 150 + i * 140
        b.append(panel(100, y, 330, 110))
        b.append(f'<circle cx="160" cy="{y + 55}" r="28" fill="{c}" fill-opacity=".25" stroke="{c}"/>')
        b.append(f'<circle cx="160" cy="{y + 46}" r="10" fill="{c}"/><path d="M142 {y + 74} q18 -22 36 0" fill="{c}"/>')
        b.append(f'<text x="208" y="{y + 64}" font-family="{SANS}" font-size="26" font-weight="600" fill="#f4f4f5">{n}</text>')
    b.append('<path d="M450 400 h70" stroke="url(#accent)" stroke-width="4" marker-end="url(#arr)"/>')
    b.append('<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#22d3ee"/></marker></defs>')

    def grid(x, y, title, sub, ups, color_up, color_down):
        out = [panel(x, y, 600, 260),
               f'<text x="{x + 36}" y="{y + 52}" font-family="{SANS}" font-size="28" font-weight="600" fill="#f4f4f5">{title}</text>',
               f'<text x="{x + 36}" y="{y + 86}" font-family="{MONO}" font-size="18" fill="#a1a1aa">{sub}</text>']
        for k in range(12):
            cx = x + 36 + (k % 6) * 90
            cy = y + 112 + (k // 6) * 68
            up = k < ups
            col = color_up if up else color_down
            arrow = f"M{cx + 37} {cy + 14} l14 22 h-28z" if up else f"M{cx + 37} {cy + 40} l14 -22 h-28z"
            out.append(f'<rect x="{cx}" y="{cy}" width="74" height="54" rx="10" fill="{col}" fill-opacity=".15" stroke="{col}" stroke-opacity=".5"/>')
            out.append(f'<path d="{arrow}" fill="{col}"/>')
        return "".join(out)

    b.append(grid(560, 130, "TruthfulQA", "rose in 9 of 12 cells", 9, "#34d399", "#71717a"))
    b.append(grid(560, 420, "MMLU accuracy", "fell in 12 of 12 cells", 0, "#34d399", "#f87171"))
    b.append(chips(560, 708, ["4 LLMs", "107,358 answers"]))
    return frame("".join(b), "M.SC. TERM PAPER")


# 3. Chrome extension: Roman Urdu -> English
def chrome():
    b = [panel(110, 130, 1060, 600, opacity=".04"),
         '<rect x="110" y="130" width="1060" height="60" rx="22" fill="#18181b"/><rect x="110" y="168" width="1060" height="22" fill="#18181b"/>']
    for i, c in enumerate(["#f87171", "#fbbf24", "#34d399"]):
        b.append(f'<circle cx="{150 + i * 30}" cy="160" r="8" fill="{c}"/>')
    b.append('<rect x="270" y="145" width="600" height="30" rx="15" fill="#27272a"/>')
    # textarea
    b.append('<rect x="170" y="240" width="700" height="140" rx="16" fill="#18181b" stroke="#ffffff" stroke-opacity=".15"/>')
    b.append(f'<text x="200" y="300" font-family="{SANS}" font-size="30" fill="#e4e4e7">mujhe kal tak report bhejni hai</text>')
    b.append('<rect x="200" y="318" width="3" height="34" fill="#818cf8"/>')
    # floating options
    b.append('<rect x="890" y="240" width="220" height="190" rx="16" fill="#27272a" stroke="#ffffff" stroke-opacity=".15"/>')
    for i, (t, active) in enumerate([("Convert", True), ("Correction", False), ("Transcribe", False)]):
        y = 256 + i * 56
        if active:
            b.append(f'<rect x="902" y="{y}" width="196" height="46" rx="10" fill="#6366f1" fill-opacity=".35"/>')
        b.append(f'<text x="926" y="{y + 31}" font-family="{SANS}" font-size="24" fill="#f4f4f5">{t}</text>')
    b.append('<path d="M520 400 v70" stroke="url(#accent)" stroke-width="4" marker-end="url(#arr2)"/>')
    b.append('<defs><marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#22d3ee"/></marker></defs>')
    b.append(f'<text x="550" y="445" font-family="{MONO}" font-size="19" fill="#a1a1aa">few-shot prompt · gpt-3.5-turbo</text>')
    b.append('<rect x="170" y="500" width="700" height="120" rx="16" fill="#18181b" stroke="#22d3ee" stroke-opacity=".5"/>')
    b.append(f'<text x="200" y="572" font-family="{SANS}" font-size="30" fill="#f4f4f5">I need to send the report by tomorrow.</text>')
    b.append(chips(170, 652, ["OpenAI API", "Whisper", "Express"]))
    return frame("".join(b), "BITBASH · 2023")


# 4. AI YouTube video generator: pipeline + timeline
def youtube():
    steps = [("Script", "AI writer"), ("Voice", "LOVO TTS"), ("Clips", "Pexels API"), ("Edit", "MoviePy"), ("Video", "final MP4")]
    b = ['<defs><marker id="arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#a78bfa"/></marker></defs>']
    for i, (t, s) in enumerate(steps):
        x = 90 + i * 230
        b.append(panel(x, 170, 190, 160))
        b.append(f'<circle cx="{x + 95}" cy="222" r="24" fill="url(#accent)" fill-opacity=".9"/>')
        b.append(f'<text x="{x + 95}" y="230" text-anchor="middle" font-family="{MONO}" font-size="22" font-weight="700" fill="#09090b">{i + 1}</text>')
        b.append(f'<text x="{x + 95}" y="285" text-anchor="middle" font-family="{SANS}" font-size="27" font-weight="600" fill="#f4f4f5">{t}</text>')
        b.append(f'<text x="{x + 95}" y="314" text-anchor="middle" font-family="{MONO}" font-size="17" fill="#a1a1aa">{s}</text>')
        if i < 4:
            b.append(f'<path d="M{x + 196} 250 h28" stroke="#a78bfa" stroke-width="3" marker-end="url(#arr3)"/>')
    # timeline
    b.append(panel(90, 400, 1110, 310))
    b.append(f'<text x="130" y="452" font-family="{MONO}" font-size="18" fill="#71717a">VIDEO</text>')
    random.seed(4)
    x = 230
    cols = ["#6366f1", "#8b5cf6", "#06b6d4", "#4f46e5", "#7c3aed", "#0891b2"]
    k = 0
    while x < 1160:
        w = random.randint(70, 140)
        w = min(w, 1160 - x)
        b.append(f'<rect x="{x}" y="425" width="{w - 6}" height="56" rx="8" fill="{cols[k % 6]}" fill-opacity=".55"/>')
        x += w
        k += 1
    b.append(f'<text x="130" y="552" font-family="{MONO}" font-size="18" fill="#71717a">VOICE</text>')
    for i in range(0, 930, 9):
        h = 8 + abs(((i * 37) % 53) - 26) * 1.3
        b.append(f'<rect x="{230 + i}" y="{545 - h / 2}" width="5" height="{h}" rx="2" fill="#22d3ee" fill-opacity=".7"/>')
    b.append('<rect x="620" y="410" width="3" height="170" fill="#f4f4f5"/><path d="M611 404 h21 l-10.5 12z" fill="#f4f4f5"/>')
    b.append(chips(130, 620, ["Python", "MoviePy", "PyInstaller"]))
    return frame("".join(b), "FREELANCE", "#8b5cf6", "#22d3ee")


def discord_shell(title):
    return [panel(90, 120, 1100, 620, fill="#18181b", opacity="1"),
            '<rect x="90" y="120" width="230" height="620" rx="22" fill="#111113"/><rect x="300" y="120" width="20" height="620" fill="#111113"/>',
            f'<text x="120" y="180" font-family="{SANS}" font-size="22" font-weight="700" fill="#a1a1aa">CHANNELS</text>',
            f'<text x="120" y="226" font-family="{SANS}" font-size="24" fill="#e4e4e7"># {title}</text>',
            f'<text x="120" y="270" font-family="{SANS}" font-size="24" fill="#71717a"># general</text>',
            f'<text x="120" y="314" font-family="{SANS}" font-size="24" fill="#71717a"># logs</text>']


# 5. TradingView chart bot: alert -> chart image
def tvchart():
    b = discord_shell("alerts")
    b.append('<circle cx="380" cy="190" r="24" fill="#f59e0b" fill-opacity=".8"/>')
    b.append(f'<text x="420" y="184" font-family="{SANS}" font-size="22" font-weight="600" fill="#f4f4f5">Alert feed</text>')
    b.append(f'<text x="420" y="214" font-family="{MONO}" font-size="21" fill="#d4d4d8">BTCUSDT · 4h · trend alert</text>')
    b.append('<circle cx="380" cy="290" r="24" fill="url(#accent)"/>')
    b.append(f'<text x="420" y="284" font-family="{SANS}" font-size="22" font-weight="600" fill="#f4f4f5">Chart Bot</text>')
    b.append('<rect x="532" y="266" width="44" height="22" rx="5" fill="#6366f1"/>')
    b.append(f'<text x="554" y="283" text-anchor="middle" font-family="{SANS}" font-size="14" font-weight="700" fill="#fff">BOT</text>')
    # chart card
    cx, cy, cw, ch = 420, 320, 700, 380
    b.append(f'<rect x="{cx}" y="{cy}" width="{cw}" height="{ch}" rx="14" fill="#0c0c0f" stroke="#ffffff" stroke-opacity=".12"/>')
    for i in range(1, 5):
        b.append(f'<line x1="{cx}" y1="{cy + i * ch / 5}" x2="{cx + cw}" y2="{cy + i * ch / 5}" stroke="#ffffff" stroke-opacity=".06"/>')
    random.seed(7)
    price = 560
    for i in range(26):
        o = price
        c = o + random.uniform(-26, 30) - i * 0.4
        hi = min(o, c) - random.uniform(6, 22)
        lo = max(o, c) + random.uniform(6, 22)
        x = cx + 30 + i * 25.5
        col = "#34d399" if c < o else "#f87171"  # SVG y grows downward: smaller y = higher price
        b.append(f'<line x1="{x + 7}" y1="{hi}" x2="{x + 7}" y2="{lo}" stroke="{col}" stroke-width="2"/>')
        b.append(f'<rect x="{x}" y="{min(o, c)}" width="14" height="{max(abs(c - o), 3)}" fill="{col}"/>')
        price = c
    b.append(f'<text x="{cx + 24}" y="{cy + 40}" font-family="{MONO}" font-size="20" fill="#a1a1aa">BTCUSDT · 4h</text>')
    return frame("".join(b), "FREELANCE · SOFTQUANT", "#6366f1", "#34d399")


# 6. Discord SIM gateway bot: slash commands + gateway ports
def simgateway():
    b = discord_shell("gateway")
    cmds = [("/reset", "devices: 1-3"), ("/switch", "devices: all"), ("/iccid", "devices: 1-3"), ("/ping", "devices: all")]
    b.append(f'<text x="370" y="190" font-family="{SANS}" font-size="22" font-weight="700" fill="#a1a1aa">SLASH COMMANDS</text>')
    for i, (c, a) in enumerate(cmds):
        y = 215 + i * 84
        b.append(f'<rect x="360" y="{y}" width="430" height="68" rx="12" fill="#ffffff" fill-opacity="{.07 if i == 2 else .03}" stroke="#ffffff" stroke-opacity=".1"/>')
        b.append(f'<text x="386" y="{y + 44}" font-family="{MONO}" font-size="26" font-weight="700" fill="#c7d2fe">{c}</text>')
        b.append(f'<text x="560" y="{y + 43}" font-family="{MONO}" font-size="20" fill="#71717a">{a}</text>')
    b.append('<rect x="360" y="572" width="430" height="66" rx="12" fill="#22d3ee" fill-opacity=".08" stroke="#22d3ee" stroke-opacity=".4"/>')
    b.append(f'<text x="386" y="613" font-family="{MONO}" font-size="21" fill="#a5f3fc">iccid_results.txt</text>')
    # gateway devices
    for d in range(3):
        y = 215 + d * 150
        b.append(f'<rect x="840" y="{y}" width="300" height="120" rx="14" fill="#0c0c0f" stroke="#ffffff" stroke-opacity=".15"/>')
        b.append(f'<text x="864" y="{y + 38}" font-family="{MONO}" font-size="20" fill="#a1a1aa">GATEWAY {d + 1}</text>')
        for p in range(8):
            col = "#34d399" if (p + d) % 5 else "#fbbf24"
            b.append(f'<rect x="{864 + p * 32}" y="{y + 62}" width="22" height="30" rx="4" fill="#27272a"/>')
            b.append(f'<circle cx="{875 + p * 32}" cy="{y + 104}" r="4" fill="{col}"/>')
    return frame("".join(b), "BITBASH", "#6366f1", "#22d3ee")


for name, fn in [("cave-in.svg", cavein), ("persona-truthfulness.svg", persona), ("chrome-extension.svg", chrome),
                 ("youtube-video-generator.svg", youtube), ("tradingview-bot.svg", tvchart), ("sim-gateway-bot.svg", simgateway)]:
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        f.write(fn())
    print(name)
