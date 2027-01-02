#!/usr/bin/env python3
"""Baut die Website aus betrieb.json (Firmendaten, Preise) und content/ (Texte).
   python3 build.py            -> dist/ (fertige Website) und dist-vorschau.html (alles in einer Datei)
Braucht nur Python 3 und Pillow (pip install pillow)."""
import base64, html, json, os, re, shutil, sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).parent
DIST = ROOT / "dist"
B = json.loads((ROOT / "betrieb.json").read_text())
STD = json.loads((ROOT / "content" / "standard.json").read_text())
JOBS, SIZES, DEMO, URL = B["jobs"], B["sizes"], B["demo"], B["domain"]
JOBS_X = {  # Leistungen ohne Eintrag im Preisfinder
    "emergency": dict(amount="£75 or £130", sub="First hour, VAT included. £75 on weekdays from 8am to 6pm, £130 in the evening and at weekends.", first="After that", time="£27.50 or £45 per half hour", cert="Minor works certificate if we repair a circuit", includes="Travel inside LS1 to LS28, making it safe, and the repair if it fits in the time"),
    "outdoor": dict(amount="from £145", sub="Outdoor double socket. VAT included.", time="2 to 3 hours", cert="Minor works certificate", includes="Weatherproof double socket, cable through the wall, RCD protection and testing"),
}
esc = lambda s: html.escape(str(s), quote=True)
gbp = lambda n: f"£{n:,}"
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
pages = {}

# ---------- Bilder ----------
SIZES_PX = (480, 800, 1200, 1600)
DIM = {}
def images():
    (DIST / "img").mkdir(parents=True, exist_ok=True)
    for p in sorted((ROOT / "img").glob("*.webp")):
        if p.stem == "share-board": continue
        im = Image.open(p).convert("RGB"); DIM[p.stem] = im.size
        for w in SIZES_PX:
            if w > im.width: continue
            out = DIST / "img" / f"{p.stem}-{w}.webp"
            if out.exists() and out.stat().st_mtime > p.stat().st_mtime: continue
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out, quality=72 if w > 800 else 76, method=6)
    Image.open(ROOT / "img" / "share-board.webp").convert("RGB").save(DIST / "img" / "share.jpg", quality=86)

def pic(name, alt, sizes="(max-width:68rem) 90vw, 40vw", cls="", eager=False, lazy_src=False):
    w, h = DIM[name]; have = [s for s in SIZES_PX if s <= w]
    srcset = ", ".join(f"/img/{name}-{s}.webp {s}w" for s in have)
    src = f"/img/{name}-800.webp"
    c = f' class="{cls}"' if cls else ""
    if lazy_src: return f'<img{c} data-src="/img/{name}-1200.webp" alt="" width="{w}" height="{h}">'
    load = 'fetchpriority="high"' if eager else 'loading="lazy" decoding="async"'
    return f'<img{c} src="{src}" srcset="{srcset}" sizes="{sizes}" alt="{esc(alt)}" width="{w}" height="{h}" {load}>'

# ---------- Symbole ----------
def icon(n):
    d = {"phone": '<path d="M5 3h4l2 5-2.5 2a13 13 0 0 0 5.500 5.500L16 13l5 2v4a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.200 2 2 0 0 1 5 3z"/>',
         "down": '<path d="M5 9l7 7 7-7"/>', "menu": '<path d="M3 6h18M3 12h18M3 18h18"/>'}[n]
    s = 16 if n == "down" else (28 if n == "menu" else 21)
    return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
def logo(dark=False):
    a = "#fff" if dark else "#0F3D33"
    mark = f'<svg viewBox="0 0 36 40" aria-hidden="true"><path fill="{a}" d="M0 11 8.500 2 17 11h2l8.500-9L36 11v29H0z"/><path class="lamp" d="M11.500 40V25a6.500 6.500 0 0 1 13 0v15z"/></svg>'
    return f'<a class="logo" href="/">{mark}<span>{esc(B["name"])}</span></a>'

# ---------- Text-Auszeichnung ----------
def fill(s):
    return re.sub(r"\{\{(\w+)\}\}", lambda m: str(B[m.group(1)]), s)
def quotes(s):
    s = re.sub(r'(^|[\s(>])"', r"\1“", s).replace('"', "”"); return s.replace("'", "’")
def inline_safe(s):
    parts = re.split(r"(<[^>]+>)", inline_raw(s))
    return "".join(p if p.startswith("<") else quotes(p) for p in parts)
def inline_raw(s):
    s = html.escape(fill(s), quote=False)
    s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', s)
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
t = inline_safe

def price_text(k, i=None):
    j = JOBS[k]
    if "flat" in j: return ("from " if j.get("from") else "") + gbp(j["flat"])
    p = j["prices"][i]
    return f"{gbp(p[0])} to {gbp(p[1])}" if isinstance(p, list) else gbp(p)

def table(head, rows, first_th=False, cls="tbl"):
    h = "".join(f'<th scope="col">{t(x)}</th>' for x in head)
    b = "".join("<tr>" + "".join((f'<th scope="row">{t(c)}</th>' if (i == 0 and first_th) else f"<td>{t(c)}</td>") for i, c in enumerate(r)) + "</tr>" for r in rows)
    return f'<div class="{cls}" tabindex="0" role="group" aria-label="Table: {esc(", ".join(head))}"><table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'

CODES = [("C1", "Danger present.", "Someone could be hurt now. Made safe on the day."), ("C2", "Potentially dangerous.", "One more fault could hurt someone. Needs repairing."),
         ("C3", "Improvement recommended.", "Safe enough today. Your decision."), ("FI", "Further investigation.", "Something needs a closer look before anyone can judge it.")]
def directive(name, arg):
    if name == "prices":
        j = JOBS[arg]
        return table(["Size of home", "Price including VAT", "Time on site"], [[s, price_text(arg, i), j["time"][i]] for i, s in enumerate(SIZES)], True)
    if name == "rates": return table(["When", "First hour", "Each half hour after"], B["rates"], True)
    if name == "smalljobs": return table(["Job", "Price including VAT", "What to know"], B["small_jobs"], True)
    if name == "codes": return '<dl class="codes">' + "".join(f"<div><dt>{a}</dt><dd><strong>{b}</strong> {c}</dd></div>" for a, b, c in CODES) + "</dl>"
    if name == "team": return team()
    if name == "checks": return checks()
    if name == "ginnel": return f'<figure>{pic("leeds-ginnel", "Narrow brick passage between two red-brick terraced houses with a garden at the far end", cls="round")}</figure>'
    if name == "pair": return pair(arg)
    raise SystemExit(f"Unbekannter Baustein: {name}")

def md(src):
    out, lines, i, heads = [], src.strip().split("\n"), 0, []
    para = []
    def flush():
        if para: out.append(f"<p>{t(' '.join(para))}</p>"); para.clear()
    while i < len(lines):
        l = lines[i].rstrip()
        if not l: flush(); i += 1; continue
        if m := re.match(r"^(##+) (.+)", l):
            flush(); lv = len(m[1]); hid = slug(re.sub(r"[*\[\]]", "", m[2]))
            if lv == 2: heads.append((hid, m[2]))
            out.append(f'<h{lv} id="{hid}">{t(m[2])}</h{lv}>'); i += 1; continue
        if m := re.match(r"^\[\[(\w+)(?::([\w-]+))?\]\]$", l): flush(); out.append(directive(m[1], m[2])); i += 1; continue
        if l.startswith("> "): flush(); out.append(f'<div class="note"><p>{t(l[2:])}</p></div>'); i += 1; continue
        if l.startswith("?? "):
            flush(); q = l[3:]; i += 1; buf = []
            while i < len(lines) and not re.match(r"^(\?\? |## )", lines[i]): buf.append(lines[i]); i += 1
            out.append(qa(q, md("\n".join(buf))[0])); continue
        if l.startswith("|"):
            flush(); rows = []
            while i < len(lines) and lines[i].startswith("|"): rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")]); i += 1
            out.append(table(rows[0], rows[2:], True)); continue
        if m := re.match(r"^(- |\d+\. )", l):
            flush(); ordered = l[0] != "-"; items = []
            while i < len(lines) and (mm := re.match(r"^(- |\d+\. )(.+)", lines[i])): items.append(f"<li>{t(mm[2])}</li>"); i += 1
            tag = "ol" if ordered else "ul"; out.append(f"<{tag}>{''.join(items)}</{tag}>"); continue
        para.append(l); i += 1
    flush()
    return "\n".join(out), heads
def qa(q, a): return f'<details class="qa"><summary>{t(q)}</summary><div>{a}</div></details>'

def load(folder):
    res = {}
    for p in sorted((ROOT / "content" / folder).glob("*.md")):
        _, fm, body = p.read_text().split("---\n", 2)
        d = dict(l.split(": ", 1) for l in fm.strip().split("\n")); d["slug"] = p.stem; d["body"] = body.strip()
        d["lead"], d["rest"] = (d["body"].split("\n\n", 1) + [""])[:2]; d["order"] = int(d.get("order", 0)); res[p.stem] = d
    return dict(sorted(res.items(), key=lambda kv: kv[1]["order"]))
S, A, G, P = load("services"), load("areas"), load("advice"), load("pages")
GROUPS = ["Something's wrong", "Check and certify", "Replace what's worn out", "Add something new"]
HEADS = {"Something's wrong": "Something’s wrong", "Check and certify": "It needs checking", "Replace what's worn out": "It’s old or worn out", "Add something new": "You want something new"}
# Zeichnungspaar je Leistung (content/standard.json)
PAIR = {"emergency-electrician": "terminal", "fault-finding": "joint", "eicr": "cover", "landlord-electrical-certificates": "report", "smoke-alarms": "smoke", "fuse-box-replacement": "board", "house-rewiring": "zones", "sockets-and-lighting": "socket", "outdoor-electrics": "outdoor", "ev-charger-installation": "ev"}
in_group = lambda g: [s for s in S.values() if s["group"] == g]
def teaser_price(s):
    k = s["job"]
    if k == "emergency": return "from £75"
    if k == "fault": return "£75 first hour"
    if k == "socket": return "from £75"
    if k in JOBS_X: return JOBS_X[k]["amount"]
    j = JOBS[k]
    if k == "smoke-alarms": return "£95 each"
    if "flat" in j: return price_text(k)
    p = j["prices"][0]; return "from " + gbp(p[0] if isinstance(p, list) else p)

# ---------- Bausteine ----------
def call_btn(cls="btn-main", label=None): return f'<a class="btn {cls}" href="tel:{B["phone_intl"]}">{icon("phone")}{label or "Call " + B["phone"]}</a>'
def price_btn(cls="btn-line", label="Get a fixed price", q=""): return f'<a class="btn {cls}" href="/contact/{q}">{label}</a>'
def crumbs(items):
    li = "".join(f'<li><a href="{u}">{t(n)}</a></li>' if u else f'<li aria-current="page">{t(n)}</li>' for n, u in items)
    return f'<nav class="crumbs wrap" aria-label="You are here"><ol>{li}</ol></nav>'
def ticket(k):
    if k in JOBS_X: x = JOBS_X[k]; what, amount, sub, time, cert, inc, rng = "", x["amount"], x["sub"], x["time"], x["cert"], x["includes"], " range"; q = f"?job={k}"; lab = x.get("first", "Takes")
    else:
        lab = "Takes"; j = JOBS[k]; cert, inc, q = j["cert"], j["includes"], f"?job={k}"
        if "flat" in j: amount, time, rng = price_text(k), j["time"][0], " range" if j.get("from") else ""; sub = (f"For the {j['unit']}. " if j.get("unit") else "") + "VAT included."
        elif k == "smoke-alarms": amount, time, rng, sub = "£95 each", "About an hour per alarm", " range", "Linked mains alarm, fitted. VAT included."
        else:
            a, z = j["prices"][0], j["prices"][-1]; a = a[0] if isinstance(a, list) else a; z = z[1] if isinstance(z, list) else z
            amount, time, rng, sub = f"{gbp(a)} to {gbp(z)}", f"{j['time'][0]} to {j['time'][-1].lower()}", " range", "Depends on the size of your home. VAT included."
            if k == "eicr": time = "2 hours to most of a day"
            if k == "fuse-box": time = "Half a day to two days"
            if k == "rewire": time = "2 days to over 2 weeks"
    return f'''<div class="ticket plate"><p class="what">{"Adding a double socket" if k == "socket" else "What it costs"}</p><p class="amount{rng}">{amount}</p><p>{sub}</p>
<dl><div><dt>{lab}</dt><dd>{t(time)}</dd></div><div><dt>Includes</dt><dd>{t(inc)}</dd></div><div><dt>You get</dt><dd>{t(cert)}</dd></div></dl>
{call_btn(label="Call now") if k == "emergency" else price_btn("btn-main", "Get a fixed price", q)}</div>'''
def closing(h="Tell us what’s going on", p=None, q=""):
    p = p or "Ring and speak to an electrician, or send a few photos. You get a price in writing by 6pm on the next working day, and nothing happens until you say yes."
    return f'''<section class="close on-green"><div class="wrap"><div><h2>{h}</h2><p class="soft">{p}</p></div><div class="plate sign"><p class="sign-name">{esc(B["name"])}</p><a class="sign-tel" href="tel:{B["phone_intl"]}">{B["phone"]}</a><p>{B["sign_hours"]}</p>{price_btn("btn-main", "Send photos for a price", q)}<p class="sign-note">We leave this label on every fuse box we work on.</p></div></div></section>'''
def pair_pics(k, sizes="(max-width:48rem) 92vw, 30vw"):
    d = STD["items"][k]
    return f'<div class="pairs"><figure class="bad">{pic(f"d-{k}-rushed", d["alt_bad"], sizes)}<figcaption><b>Rushed</b>{t(d["bad"])}</figcaption></figure><figure>{pic(f"d-{k}-ours", d["alt_good"], sizes)}<figcaption><b>How we leave it</b>{t(d["good"])}</figcaption></figure></div>'
def src_link(d): return f' <span class="soft">Source: <a href="{d["src"][1]}">{t(d["src"][0])}</a>.</span>' if "src" in d else ""
def pair(k):
    d = STD["items"][k]
    return f'<div class="pair-box">{pair_pics(k, "(max-width:48rem) 92vw, 24rem")}<p>{t(d["why"])}{src_link(d)}</p><p class="yours"><b>Check yours</b>{t(d["yours"])}</p></div>'
def std_item(k, h="h3"):
    d = STD["items"][k]
    return f'<article class="std-item" id="{k}"><{h}>{t(d["h"])}</{h}>{pair_pics(k, "(max-width:48rem) 92vw, 42vw")}<div class="std"><p>{t(d["why"])}{src_link(d)}</p><p class="yours"><b>Check yours</b>{t(d["yours"])}</p></div></article>'
def cards(items, cls=""): return f'<ul class="related {cls}">' + "".join(f'<li><a href="{u}">{pic(im, "", "(max-width:48rem) 90vw, 28vw")}<b>{t(n)}</b><small>{t(b)}</small></a></li>' for u, im, n, b in items) + "</ul>"
TEAM = [("rob-ackerley", "Rob Ackerley", "Founder, electrician", "Quotes, rewires and fuse boxes. Grew up in Burley, still can’t walk past a badly fitted socket."),
        ("beth-sugden", "Beth Sugden", "Electrician, testing and inspection", "Does our EICRs and finds the faults other people gave up on. Writes reports you can read."),
        ("callum-doyle", "Callum Doyle", "Third-year apprentice", "At college on Tuesdays, with Rob or Beth every other day. Best in the team at getting cable under floors.")]
def team(): return '<div class="team">' + "".join(f'<div>{pic(i, f"Portrait of {n}", "(max-width:48rem) 45vw, 20vw")}<h3>{n}</h3><p class="role">{r}</p><p>{x}</p></div>' for i, n, r, x in TEAM) + "</div>"
def checks():
    c = [("Registered electricians", f'Look us up on the <a href="https://www.electricalcompetentperson.co.uk/">Electrical Competent Person register</a>. Our number goes here: <span class="tag">{B["scheme"]}</span>'),
         ("Real company", 'Search the name at <a href="https://find-and-update.company-information.service.gov.uk/">Companies House</a>. It shows who owns the business and how long it has traded.'),
         ("Insured", f'Public liability cover of {B["insurance"]}. Ask and we email the certificate before we start.'),
         ("Recent work", "Ask for a sample certificate or the number of a customer near you.")]
    return '<ul class="checks">' + "".join(f"<li><b>{a}</b>{b}</li>" for a, b in c) + "</ul>"
def tiles():
    allx = {**B["districts"], **B["districts_ask"]}; r = []
    for d, (x, y) in sorted(B["tiles"].items(), key=lambda kv: (kv[1][1], kv[1][0])):
        r.append(f'<button type="button" class="tile{" ask" if d in B["districts_ask"] else ""}" data-d="{d}" aria-pressed="false" style="grid-area:{y+1}/{x+1}" aria-label="{d}, {esc(allx[d])}">{d}</button>')
    return f'<div><div class="tiles" role="group" aria-label="Postcode areas around Leeds, roughly as on a map, north at the top">{"".join(r)}</div><p class="key"><span><i></i>Normal prices</span><span><i class="ask"></i>By arrangement</span></p></div>'
def area_box(h="h2", title="Do we cover your street?"):
    return f'''<div class="areas"><div><{h}>{title}</{h}><p style="margin-top:.9rem">We work across LS1 to LS20 and LS25 to LS28 at one set of prices. Type your postcode or tap the map.</p>
<form class="pc" novalidate><label class="vh" for="pc">Your postcode</label><input type="text" id="pc" name="pc" autocomplete="postal-code" placeholder="LS6 3HN"><button class="btn btn-main">Check</button></form>
<div class="pc-out" aria-live="polite"></div></div>{tiles()}</div>'''
def finder(more='Only need something small, or can’t see it here? <a href="/prices/">See the full price list</a>.'):
    opts = "".join(f'<label class="opt"><input type="radio" name="job" value="{k}"{" checked" if k == "fuse-box" else ""}><span>{j["label"]}</span></label>' for k, j in JOBS.items())
    sz = "".join(f'<label class="opt"><input type="radio" name="size" value="{i}"{" checked" if i == 2 else ""}><span>{s}</span></label>' for i, s in enumerate(SIZES))
    j = JOBS["fuse-box"]
    return f'''<div class="finder"><form><fieldset><legend>What do you need?</legend><div class="opts">{opts}</div></fieldset><fieldset><legend>How big is your home?</legend><div class="sizes">{sz}</div><p class="size-note soft" style="margin-top:.6rem"></p></fieldset><p class="soft">{more}</p></form>
<div class="ticket plate" aria-live="polite"><p class="what">{j["label"]}, {SIZES[2]}</p><p class="amount">{price_text("fuse-box", 2)}</p><p class="vat">VAT included.</p><dl><div><dt>Takes</dt><dd class="t-time">{j["time"][2]}</dd></div><div><dt>Includes</dt><dd class="t-inc">{j["includes"]}</dd></div><div><dt>You get</dt><dd class="t-cert">{j["cert"]}</dd></div></dl><a class="btn btn-main t-go" href="/contact/?job=fuse-box&size=2">Send us this job</a><p style="margin-top:.9rem;text-align:center"><a class="t-more" href="{j["url"]}">How this job works</a></p></div></div>'''
def run():
    clip = lambda x: f'<g transform="translate({x} 0)"><rect x="-13" y="5" width="26" height="40" rx="5" fill="#13241F" opacity=".14" transform="translate(2 4)"/><rect x="-11" y="3" width="22" height="44" rx="5" fill="url(#cl)" stroke="#737B76"/><circle cx="0" cy="41" r="4.500" fill="#DDE2DE" stroke="#737B76"/><path d="M0 37.500v7" stroke="#50574F" stroke-width="1.600"/></g>'
    return f'<svg class="run" viewBox="0 0 1216 52" aria-hidden="true"><defs><linearGradient id="sh" x2="0" y2="1"><stop stop-color="#878E89"/><stop offset=".08" stop-color="#C6CCC8"/><stop offset=".26" stop-color="#EDF0ED"/><stop offset=".4" stop-color="#D0D5D1"/><stop offset=".75" stop-color="#BBC1BC"/><stop offset="1" stop-color="#878E89"/></linearGradient><linearGradient id="cl" x2="0" y2="1"><stop stop-color="#8B938E"/><stop offset=".3" stop-color="#EEF1EE"/><stop offset=".55" stop-color="#B9C0BB"/><stop offset="1" stop-color="#DDE2DE"/></linearGradient></defs><rect x="-1560" y="13" width="4368" height="23" fill="#13241F" opacity=".12"/><rect x="-1560" y="9" width="4368" height="23" fill="url(#sh)"/>{"".join(clip(x) for x in range(24 - 156 * 9, 2700, 156))}</svg>'
STEPS = [("You ring or send photos", "An electrician answers. Most jobs we can price from a photo of the fuse box and one of the room."),
         ("You get the price in writing", "By 6pm on the next working day. VAT, parts and testing are in it, and so is a list of what isn’t."),
         ("We do the work and test it", "Two-hour arrival window, sheets down, hoover out. Nothing is switched back on until it has passed."),
         ("The certificate lands in your inbox", "Within five working days. Keep it with your house papers, because a buyer will ask for it.")]
REVIEWS = [("I opened the cupboard expecting a mess. Every switch has a printed label, the screws line up and they’d hoovered a floor that wasn’t clean before they came.", "Denise, Kirkstall", "New fuse box"),
           ("Rang at eight with half the house off. Beth talked me through the fuse box, told me it could wait until morning and saved me the evening rate. Fixed by ten the next day.", "Joanne, Bramley", "Fault finding"),
           ("Three quotes for a rewire and this was the only one that said how many sockets were in it. Not the cheapest. The price at the end was the price at the start.", "Imran and Sadia, Chapel Allerton", "Full rewire"),
           ("I’ve got four houses in Hyde Park. They sort the visits out with the tenants, and I get four PDFs and one invoice.", "Keith, landlord", "EICRs"),
           ("He told me I didn’t need a new fuse box. I’d rung up to buy&nbsp;one.", "Maureen, Crossgates", "Safety check"),
           ("Charger fitted on the side wall. You can’t see the cable from the road, and Callum set up the app while I made the tea.", "Dev, Horsforth", "EV charger"),
           ("They were a day late finishing because the plaster was wetter than planned. Rob rang before I did and explained it.", "Hannah, Headingley", "Part rewire")]
def quote(i): q, n, j = REVIEWS[i]; return f'<figure class="quote"><blockquote>{q}</blockquote><figcaption>{n}. {j}. <span class="tag">Sample review</span></figcaption></figure>'
WORK = [dict(img="first-fix-rewire", alt="Bedroom with new cable channels in bare plaster", t="Three-bed terrace, rewired before moving in", a="Chapel Allerton", price="£5,350", time="6 days", body="The buyers had nine days between getting the keys and the removal van. Rubber-covered cable upstairs, a wooden fuse board in the cellar head. We started on the Monday with everything marked on the walls by nine, and the plasterer came in on the seventh day.", s="house-rewiring"),
        dict(img="old-fuse-box", img2="new-consumer-unit", alt="Old brown fuse board with four pull-out fuses", alt2="New metal consumer unit with a row of breakers", t="Fuse wire out, metal board in", a="Headingley", price="£840", time="1 day", body="Four pull-out fuses were feeding a house with seven people’s laptops in it. We tested first and found one bad joint behind the cooker. The board was £780 and the joint £60, agreed by phone before the old board came off.", s="fuse-box-replacement"),
        dict(img="kitchen-lighting", alt="Green kitchen with pendant lights and lit worktops", t="Kitchen lighting on three switches", a="Meanwood", price="£940", time="2 days", body="Pendants over the island, strips under the cabinets and a low light for getting a glass of water at night. Each has its own switch. We planned it from the kitchen drawing, three weeks before the plasterer.", s="sockets-and-lighting"),
        dict(img="garden-lighting", alt="Garden with path lights and a lit garden office", t="Power for a garden office", a="Roundhay", price="£1,280", time="2 days", body="Eighteen metres of armoured cable along the edge of the flower bed, a small board in the office, four double sockets, a heater and a data cable. The lawn stayed in one piece.", s="outdoor-electrics"),
        dict(img="ev-charger-stone-wall", alt="Black EV charger on a sandstone wall", t="EV charger on a sandstone wall", a="Horsforth", price="£1,005", time="Half a day", body="The main fuse was close to its limit with an electric shower in the house, so we added a load management device. Fixings went into the mortar joints, and the stone has no marks on it.", s="ev-charger-installation")]

# ---------- Seitengerüst ----------
NAV = [("Prices", "/prices/"), ("Our standard", "/our-standard/"), ("Our work", "/our-work/"), ("Reviews", "/reviews/"), ("Areas", "/areas/"), ("About", "/about/")]
def header(path):
    mega = "".join(f'<div><h2>{HEADS[g]}</h2><ul>' + "".join(f'<li><a href="/services/{s["slug"]}/"><span>{t(s["nav"])}</span><small>{t(s["blurb"])}</small></a></li>' for s in in_group(g)) + "</ul></div>" for g in GROUPS)
    nav = "".join(f'<a href="{u}"{" aria-current=page" if path == u else ""}>{n}</a>' for n, u in NAV)
    demo = f'<div class="demo"><div class="wrap"><p>{B["demo_note"]}</p></div></div>' if DEMO else ""
    cur = ' aria-current="true"' if path.startswith("/services/") and "landlord" not in path else ""
    return f'''<a class="skip" href="#main">Skip to content</a>{demo}
<header class="top"><div class="wrap">{logo()}
<nav class="nav" id="nav" aria-label="Main"><button type="button" aria-expanded="false" aria-controls="mega"{cur}>Services {icon("down")}</button>
<div class="mega" id="mega" hidden><div class="wrap">{mega}<div class="mega-foot"><a href="/services/">All services</a><a href="/advice/rcd-keeps-tripping/">Electrics keep tripping? Find out why in 10 minutes</a><a href="/our-standard/">Signs of a rushed job</a><a href="/advice/">Advice and guides</a></div></div></div>{nav}<a class="nav-contact" href="/contact/">Contact</a></nav>
<a class="top-phone" href="tel:{B["phone_intl"]}">{B["phone"]}</a><a class="btn btn-main" href="/contact/">Get a price</a><a class="top-call" href="tel:{B["phone_intl"]}" aria-label="Call {B["phone"]}">{icon("phone")}</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu">{icon("menu")}</button></div></header>'''
def footer():
    ul = lambda items: "<ul>" + "".join(f'<li><a href="{u}">{t(n)}</a></li>' for n, u in items) + "</ul>"
    hrs = "".join(f"<li>{a}: {b}</li>" for a, b in B["hours"])
    return f'''<footer class="foot"><div class="wrap"><div class="cols"><div>{logo(True)}<p><a class="tel" href="tel:{B["phone_intl"]}">{B["phone"]}</a></p><p><a href="mailto:{B["email"]}">{B["email"]}</a></p><p><a href="https://wa.me/{B["whatsapp_intl"]}">WhatsApp {B["whatsapp"]}</a></p><ul style="margin-top:1rem">{hrs}</ul><p class="slot">{B["scheme"]} goes here, linked to the public register</p></div>
<div><h2>Services</h2>{ul([(s["nav"], f"/services/{s['slug']}/") for g in GROUPS for s in in_group(g)])}</div>
<div><h2>Areas</h2>{ul([(a["nav"], f"/areas/{a['slug']}/") for a in A.values()] + [("All areas", "/areas/")])}<h2 style="margin-top:1.75rem">Company</h2>{ul([("Our standard", "/our-standard/"), ("About us", "/about/"), ("Our work", "/our-work/"), ("Reviews", "/reviews/"), ("Contact", "/contact/")])}</div>
<div><h2>Prices and advice</h2>{ul([("Price list", "/prices/")] + [(g["nav"], f"/advice/{g['slug']}/") for g in G.values()] + [("All advice", "/advice/"), ("FAQ", "/faq/")])}</div></div>
<div class="tested"><div><h2>We test this website the way we test a circuit</h2><p>Before it goes live, and again after every change.</p></div><dl><div><dt>Pages checked</dt><dd>{len(pages) - 1}</dd></div><div><dt>Broken links</dt><dd>0</dd></div><div><dt>Crooked screws</dt><dd>0</dd></div><div><dt>Last tested</dt><dd>{B["tested_text"]}</dd></div></dl></div>
<div class="legal"><p>{B["legal_name"]}, registered in England and Wales. Company number {B["company_no"]}. Registered office: {B["registered_office"]}. VAT number {B["vat_no"]}.</p><nav aria-label="Legal"><a href="/privacy/">Privacy</a><a href="/cookies/">Cookies</a><a href="/terms/">Terms and complaints</a><a href="/accessibility/">Accessibility</a></nav></div></div></footer>
<div class="dock">{call_btn("btn-main", "Call now")}{price_btn("btn-line", "Get a price")}</div>'''
def biz():
    return {"@type": "Electrician", "@id": URL + "/#business", "name": B["name"], "legalName": B["legal_name"], "url": URL + "/", "telephone": B["phone_intl"], "email": B["email"],
            "image": URL + "/img/share.jpg", "priceRange": "£75 to £10,300", "openingHours": B["hours_schema"], "address": {"@type": "PostalAddress", "addressLocality": B["city"], "addressRegion": "West Yorkshire", "addressCountry": "GB"},
            "areaServed": [{"@type": "City", "name": B["city"]}] + [{"@type": "Place", "name": a["nav"]} for a in A.values()]}
def add(path, title, desc, main, crumb=None, extra=None, image="share", noindex=False):
    graph = [biz() if path in ("/", "/contact/", "/about/") else {"@type": "Electrician", "@id": URL + "/#business", "name": B["name"], "url": URL + "/", "telephone": B["phone_intl"]}]
    if crumb: graph.append({"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, **({"item": URL + u} if u else {})} for i, (n, u) in enumerate(crumb)]})
    graph += extra or []
    pages[path] = dict(title=fill(title), desc=fill(desc), main=(crumbs(crumb) if crumb else "") + main, ld={"@context": "https://schema.org", "@graph": graph}, noindex=noindex)
def doc(path, p):
    site = {"demo": DEMO, "name": B["name"], "phone": B["phone"], "sizes": SIZES, "jobs": JOBS, "districts": B["districts"], "ask": B["districts_ask"], "areaPages": area_pages()}
    robots = '<meta name="robots" content="noindex">' if DEMO or p["noindex"] else ""
    return f'''<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(p["title"])}</title><meta name="description" content="{esc(p["desc"])}">{robots}
<link rel="canonical" href="{URL}{path}"><meta property="og:type" content="website"><meta property="og:site_name" content="{esc(B["name"])}"><meta property="og:locale" content="en_GB"><meta property="og:title" content="{esc(p["title"])}"><meta property="og:description" content="{esc(p["desc"])}"><meta property="og:url" content="{URL}{path}"><meta property="og:image" content="{URL}/img/share.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0F3D33"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/national-park.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">{json.dumps(p["ld"], ensure_ascii=False, separators=(",", ":"))}</script></head>
<body>{header(path)}<main id="main">{p["main"]}</main>{footer()}
<script>window.SITE={json.dumps(site, ensure_ascii=False, separators=(",", ":"))}</script>{'<script src="/assets/board.js"></script>' if 'class="scene' in p["main"] else ""}<script src="/assets/site.js"></script></body></html>'''
def area_pages():
    r = {}
    for a in A.values():
        for d in a["postcodes"].split(", "): r.setdefault(d, []).append([f"/areas/{a['slug']}/", a["nav"]])
    return r

# ---------- Seiten ----------
FIX = [("Every cable gets its place", "Hanging cables pull on their connections, day and night. We clip them at even distances and take them round in one wide curve. A rubber collar keeps the sharp metal edge away from them.",
        "Look above your fuse box. The cables should be fixed to the wall, with a collar where they go in. Look, don’t pull."),
       ("Every screw gets the right turn", "A loose screw lets the wire get hot each time the kettle goes on, and one that is too tight can damage it. So we use a torque screwdriver, then paint a yellow line across the screw. If it ever moves, the line shows it.",
        "Warm plugs, a burning smell or flickering lights are warning signs. Switch off at the main switch and ring."),
       ("Closed up, swept up", "If a finger fits into a gap, it can reach something live. Empty spaces get a blank, the cover gets all four of its screws, and the offcuts go home with us.",
        "Look for a hole beside the switches, or a cover screw that has gone missing."),
       ("Every switch gets a name", "When one drops at eleven at night, you want to read which it is. We trace each circuit, then print its label. Our number goes on the cover too.",
        "Read your labels out loud. If one says “lights?”, somebody was guessing.")]
def scene():
    li = "".join(f'<li data-step id="fix-{i+1}"><h2>{h}</h2><p>{p}</p><p class="yours"><b>Check yours</b>{y}</p></li>' for i, (h, p, y) in enumerate(FIX))
    return f'''<section class="scene lit still"><script>if(!matchMedia("(prefers-reduced-motion:reduce)").matches)document.currentScript.parentNode.classList.remove("lit","still")</script><div class="scene-grid">
<div class="scene-text hero"><h1>Electricians in Leeds, fussy about the bits you’ll never see</h1><p class="lead go">This is a fuse box as we sometimes find one. Scroll, and we’ll put it right one job at a time, until the lights come on.</p><p class="lead done-lead">This is a fuse box the way we leave it. Below is what it takes to get there, one job at a time.</p>
<div class="btns">{price_btn("btn-main", "Get a fixed price")}{call_btn("btn-line", "Ring " + B["phone"])}</div><p class="small">Prices on this site, confirmed in writing before we start. <span class="nb">{B["guarantee"]}</span> guarantee on our work.</p></div>
<div class="stage"><canvas role="img" aria-label="Drawing of an open fuse box. It starts with tangled cables, bare wires and dust. As you scroll, the cables are clipped in straight lines, the screws are tightened, the cover goes on, every switch gets a label and the light comes on."></canvas><noscript><img src="/img/board-after-1200.webp" alt="Drawing of a finished fuse box: cables clipped in straight lines, cover closed, every switch labelled, lamp on" width="1200" height="1240"></noscript><a class="found" href="#fix-1">As we found it</a></div>
<ol class="scene-text fix">{li}<li data-step id="fix-5"><h2>Then it goes live</h2><p>We test before we switch on, and you get the numbers in your inbox with a certificate and a photo of the inside.</p>
<table><thead><tr><th scope="col">Kitchen sockets, sample</th><th scope="col">Limit</th><th scope="col">Yours</th></tr></thead><tbody><tr><th scope="row">Cuts out on a fault in</th><td>300 ms</td><td>22 ms</td></tr><tr><th scope="row">Insulation, in megohms</th><td>1</td><td>over 200</td></tr></tbody></table>
<p class="src"><a href="/our-standard/">See all eleven details and check your own home</a></p></li></ol></div></section>'''
def home():
    dirs = "".join(f'<div class="dir-row"><h3>{HEADS[g]}</h3><ul>' + "".join(f'<li><a href="/services/{s["slug"]}/"><b>{t(s["nav"])}</b><em>{teaser_price(s)}</em><small>{t(s["blurb"])}</small></a></li>' for s in in_group(g)) + "</ul></div>" for g in GROUPS)
    steps = "".join(f"<li><h3>{a}</h3><p>{b}</p></li>" for a, b in STEPS)
    work = [WORK[i] for i in (2, 0, 4)]
    works = "".join(f'<figure>{pic(w["img"], w["alt"], "(max-width:48rem) 90vw, 50vw")}<figcaption><b>{w["t"]}</b>{w["a"]}, {w["price"]}, {w["time"].lower()}</figcaption></figure>' for w in work)
    d = STD["items"]["socket"]
    faqs = [("Do you take on small jobs?", "Yes. The first hour costs £75 and covers the drive, the testing and the certificate. Put three or four things on a list and they usually fit into one visit."),
            ("Is the price on the website the price I pay?", "For standard jobs, yes. We confirm it in writing once we’ve seen photos. If something in your home changes it, such as an earth cable that is too thin, you hear about it before we start."),
            ("What if something goes wrong afterwards?", f"Ring us and we come back. Our work has a {B['guarantee']} guarantee, and {B['owner_first']} deals with complaints personally. We’re insured for {B['insurance']}, and if we can’t agree, the register we belong to has its own complaints process. How it works is in our <a href=\"/terms/\">terms</a>."),
            ("How soon can you come?", "Small jobs and safety checks within about a week, fuse boxes in around two weeks, rewires in four to six. Urgent faults come first, every day from 7am to 10pm."),
            ("Do you ask for a deposit?", "Not for jobs of a day or less. Rewires are paid in three stages, with the last 25 percent due once you have the certificates.")]
    return f'''{scene()}
<section id="prices"><div class="wrap"><div class="intro"><h2>What will it cost?</h2><p>Pick the job and the size of your home. These are the prices we charge.</p></div>{finder()}</div></section>
<section class="grey"><div class="wrap"><div class="intro"><h2>What’s going on at your place?</h2></div><div class="dir">{dirs}</div></div></section>
<section class="clip"><div class="wrap"><div class="intro"><h2>From first call to certificate</h2></div>{run()}<ol class="steps">{steps}</ol></div></section>
<section class="grey"><div class="wrap"><div class="intro"><h2>Look at the nearest socket</h2><p>{t(d["yours"])}</p></div>{pair_pics("socket", "(max-width:48rem) 92vw, 42vw")}<p style="margin-top:2rem"><a class="more" href="/our-standard/">Ten more details, and how to check them at home</a></p></div></section>
<section class="on-green"><div class="wrap split"><div>{pic("eicr-report-explained", "Rob explaining an inspection report to a landlord at a kitchen table")}</div><div><h2>Landlords: five years, 28&nbsp;days, one phone number</h2><p class="soft" style="margin:1rem 0 1.5rem">We book the visit with your tenant, test the property and finish any repairs inside the legal limit.</p>
{table(["Your duty", "Time limit"], [["Inspection and test", "Every 5 years"], ["Report to your tenant", "Within 28 days"], ["Repair anything coded C1 or C2", "Within 28 days"], ["Report to the council when asked", "Within 7 days"], ["Fine if you don’t", "Up to £40,000"]], True)}
<div class="btns" style="margin-top:1.75rem"><a class="btn btn-main" href="/services/landlord-electrical-certificates/">See landlord prices</a></div></div></div></section>
<section><div class="wrap"><div class="intro"><h2>Recent jobs, with the bill</h2><p>Sample projects, showing how a finished job would appear here. <a href="/our-work/">See&nbsp;all&nbsp;five&nbsp;jobs</a>.</p></div><div class="work">{works}</div></div></section>
<section class="grey"><div class="wrap trust"><div><h2 style="margin-bottom:1.75rem">What customers say</h2><div class="quotes">{quote(0)}{quote(1)}{quote(4)}</div><p style="margin-top:1.75rem"><a class="more" href="/reviews/">Read all reviews</a></p></div><div><h2 style="margin-bottom:1.5rem;font-size:1.75rem">Check us before you let us in</h2>{checks()}</div></div></section>
<section><div class="wrap"><div class="intro"><h2>Who comes to your door</h2><p>Three people, and the one who quotes your job stays responsible for it. <a href="/about/">More&nbsp;about&nbsp;us</a>.</p></div>{team()}</div></section>
<section class="grey street">{pic("leeds-terrace-lights-on", "Row of red-brick Leeds terraced houses at dusk with warm light in every window", "100vw")}<div class="wrap">{area_box()}</div></section>
<section><div class="wrap faq-grid"><div><h2>Before you book</h2><p style="margin-top:1rem"><a class="more" href="/faq/">All questions and answers</a></p></div><div>{"".join(qa(q, f"<p>{a}</p>") for q, a in faqs)}</div></div></section>
{closing()}'''

def inner(d, path, crumb, panel, tail, toc=True, plain_img=True, by=""):
    body, heads = md(d["rest"])
    if d["slug"] in PAIR:
        cut = [m.start() for m in re.finditer(r"<h2 ", body)]; at = cut[1] if len(cut) > 1 else len(body)
        body = body[:at] + f'<h2 id="the-difference">{t(STD["items"][PAIR[d["slug"]]]["h"])}, two ways</h2>' + pair(PAIR[d["slug"]]) + body[at:]
    return f'''<div class="page-head"><div class="wrap"><div><h1>{t(d["h1"])}</h1><p class="lead">{t(d["lead"])}</p>{by}</div>{pic(d["image"], d["alt"], "(max-width:68rem) 90vw, 35vw", eager=True)}</div></div>
<section style="padding-top:0"><div class="wrap body-grid"><div class="prose">{body}</div><div class="aside">{panel}</div></div></section>{tail}'''

def build_pages():
    add("/", "Electrician Leeds | Fixed Prices Before We Start", "Electricians in Leeds for faults, fuse boxes, EICRs, rewires and EV chargers. See real prices, get yours in writing and a certificate every time. 0113 496 0185.", home(),
        extra=[{"@type": "WebSite", "@id": URL + "/#site", "name": B["name"], "url": URL + "/", "inLanguage": "en-GB"}])
    # Leistungen
    rows = "".join(f'<div class="dir-row"><h2 style="font-size:1.7rem">{HEADS[g]}</h2><ul>' + "".join(f'<li><a href="/services/{s["slug"]}/"><b>{t(s["nav"])}</b><em>{teaser_price(s)}</em><small>{t(s["blurb"])}</small></a></li>' for s in in_group(g)) + "</ul></div>" for g in GROUPS)
    add("/services/", "Electrical Services in Leeds | Ginnel Electrical", "All electrical services from Ginnel Electrical in Leeds: faults, EICRs, landlord certificates, fuse boxes, rewires, EV chargers, lighting and smoke alarms.",
        f'<div class="page-head plain"><div class="wrap"><h1>Electrical services in Leeds</h1><p class="lead">We look after the electrics in houses, flats and rented homes across Leeds. Find your situation below. Every price includes VAT and testing.</p></div></div><section style="padding-top:0"><div class="wrap"><div class="dir">{rows}</div></div></section>{closing()}', [("Home", "/"), ("Services", None)])
    for s in S.values():
        path = f"/services/{s['slug']}/"; rel = [S[x] for x in s["related"].split(", ")]; adv = G[s["advice"]]
        k = s["job"]; q = f"?job={k}"
        panel = ticket(k) + f'<p style="margin-top:1.25rem">Rather talk it through? <a href="tel:{B["phone_intl"]}"><strong>{B["phone"]}</strong></a></p><p style="margin-top:.5rem">Worth reading first: <a href="/advice/{adv["slug"]}/">{t(adv["nav"])}</a></p>'
        tail = f'<section class="grey"><div class="wrap"><h2 style="margin-bottom:1.75rem">Often booked together</h2>{cards([(f"/services/{r["slug"]}/", r["image"], r["nav"], r["blurb"]) for r in rel])}</div></section>' + closing(q=q)
        by = f'<div class="btns">{call_btn()}</div>' if s.get("emergency") else ""
        offer = {"@type": "Service", "name": s["nav"], "serviceType": s["nav"], "url": URL + path, "provider": {"@id": URL + "/#business"}, "areaServed": {"@type": "City", "name": B["city"]}, "description": fill(s["desc"])}
        low = re.search(r"£([\d,]+)", teaser_price(s))[1].replace(",", ""); offer["offers"] = {"@type": "Offer", "priceCurrency": "GBP", "priceSpecification": {"@type": "PriceSpecification", "minPrice": int(low), "priceCurrency": "GBP", "valueAddedTaxIncluded": True}}
        cr = [("Home", "/"), ("Services", "/services/"), (s["nav"], None)]
        add(path, s["title"], s["desc"], inner(s, path, cr, panel, tail, by=by), cr, [offer])
    # Unser Standard
    its = STD["items"]; groups = "".join(f'<section class="std-group{" grey" if i % 2 else ""}"><div class="wrap"><h2>{t(g)}</h2>{"".join(std_item(k) for k in ks)}</div></section>' for i, (g, ks) in enumerate(STD["groups"]))
    sheet = '<ul class="sheet">' + "".join(f'<li><label><input type="checkbox"><span>{t(c)}</span></label></li>' for c in STD["check"]) + "</ul>"
    add("/our-standard/", "Signs of Bad Electrical Work | What Good Looks Like", "Eleven details that separate careful electrical work from a rushed job, drawn side by side, with a ten-minute check you can do at home without a tool.",
        f'''<div class="page-head"><div class="wrap"><div><h1>Signs of bad electrical work, and what good looks like</h1><p class="lead">Most of what an electrician does disappears behind a cover, a wall or a floorboard. Here are eleven details we care about, drawn the rushed way and the way we leave them. Under each one you can read how to check your own.</p><div class="btns"><a class="btn btn-main" href="#ten-minutes">Start the ten-minute check</a></div></div>{pic("d-clips-ours", its["clips"]["alt_good"], "(max-width:68rem) 90vw, 35vw", eager=True)}</div></div>
<section class="on-green" id="ten-minutes"><div class="wrap split" style="align-items:start"><div><h2>Ten minutes, eight things, no tools</h2><p class="soft" style="margin-top:1rem;max-width:32rem">Walk round your home with this list. Tick what is fine. Anything left over is worth a photo and a call, whoever you ring. Nothing here needs a cover taken off, so leave them all on.</p></div><div class="plate"><form>{sheet}<p class="sheet-out" aria-live="polite">Nothing ticked yet.</p></form></div></div></section>
{groups}
<section><div class="wrap"><div class="prose narrow"><h2 id="sources">Where this comes from</h2><p>These are drawings, and they show no one’s actual work. The reasons behind them come from the people who write the rules and attend the fires:</p><ul><li><a href="https://electrical.theiet.org/courses-resources-career/free-resources/consumer-guidance/consumer-units/">IET: what a safe consumer unit looks like</a></li><li><a href="https://www.beama.org.uk/static/uploaded/29ba57ac-a1d9-4712-9de9f172283f4d02.pdf">Electrical Safety First and BEAMA: making connections in consumer units (PDF)</a></li><li><a href="https://www.electricalsafetyfirst.org.uk/press-and-media/electrical-safety-in-the-home-and-garden/">Electrical Safety First: safety in the home and garden</a></li><li><a href="https://www.derbys-fire.gov.uk/news/our-blog/does-your-smoke-alarm-need-replacing">Derbyshire Fire and Rescue: when to replace a smoke alarm</a></li><li><a href="https://www.gov.uk/government/publications/electrical-safety-approved-document-p">GOV.UK: Approved Document P, electrical safety in homes</a></li></ul><p class="soft">Last checked on {B["updated_text"]}.</p></div></div></section>{closing("Found something you don’t like the look of?", "Send a photo. An electrician looks at it and tells you whether it can wait, and what it would cost to put right.")}''', [("Home", "/"), ("Our standard", None)],
        [{"@type": "Article", "headline": "Signs of bad electrical work, and what good looks like", "description": "Eleven details that separate careful electrical work from a rushed job.", "author": {"@type": "Person", "name": B["owner"]}, "publisher": {"@id": URL + "/#business"}, "datePublished": B["updated"], "dateModified": B["updated"], "image": f"{URL}/img/d-clips-ours-1200.webp", "mainEntityOfPage": URL + "/our-standard/"}])
    # Preise
    def multi(): return table(["Job"] + SIZES, [[f"[{j['label']}]({j['url']})"] + [price_text(k, i).replace(" to ", "–") for i in range(5)] for k, j in JOBS.items() if "prices" in j], True, "tbl fixed")
    add("/prices/", "Electrician Prices Leeds | Full Price List 2027", "What an electrician costs in Leeds: hourly rates, EICR, fuse box, rewire, EV charger and small job prices. All include VAT. First hour £75 on weekdays.",
        f'''<div class="page-head plain"><div class="wrap"><h1>Electrician prices in Leeds</h1><p class="lead">An electrician in Leeds costs £75 for the first hour with us, then £27.50 per half hour on weekdays. Bigger jobs have fixed prices by size of home, listed below. VAT, standard parts and testing are included.</p></div></div>
<section style="padding-top:0"><div class="wrap">{finder('Only need something small? <a href="#small-jobs">Go to small jobs</a>.')}</div></section>
<section class="grey"><div class="wrap"><div class="intro"><h2>Fixed prices by size of home</h2><p>Rewires show a guide range. You get one fixed figure after a free visit.</p></div>{multi()}</div></section>
<section><div class="wrap split" style="align-items:start"><div><h2 style="margin-bottom:1.25rem">Hourly rates</h2>{directive("rates","")}<p style="margin-top:1rem" class="soft">Travel inside LS1 to LS28 is in the first hour. Parts cost what we paid plus 15 percent.</p></div><div><h2 id="small-jobs" style="margin-bottom:1.25rem">Small jobs</h2>{directive("smalljobs","")}</div></div></section>
<section class="grey"><div class="wrap split" style="align-items:start"><div><h2>What’s always in the price</h2><ul class="prose" style="margin-top:1rem"><li>VAT at 20 percent</li><li>Travel within LS1 to LS28</li><li>Standard white fittings and cable</li><li>Testing and the certificate</li><li>Registration with building control when it’s needed</li><li>Taking the old parts away</li></ul></div><div><h2>What can cost extra</h2><ul class="prose" style="margin-top:1rem"><li>Skimming and painting after channels are cut</li><li>Metal or designer fittings</li><li>Old faults we find when we test, priced before we touch them</li><li>Evenings, weekends and bank holidays</li><li>Trenches and groundwork</li></ul></div></div></section>
<section><div class="wrap faq-grid"><div><h2>Comparing quotes?</h2></div><div>{qa("Why is your price higher than the one I got on Facebook?", "<p>Check what’s in it. Ask whether VAT, testing, both certificates and registration are included, and whether the electrician is on the competent person register. If they are and it’s cheaper, take it.</p>")}{qa("Do you match prices?", "<p>No. We publish ours, so you can compare before you ring.</p>")}{qa("When did you last change these prices?", f"<p>On {B['updated_text']}. A written quote stays valid for 30 days even if the list changes.</p>")}</div></div></section>{closing()}''', [("Home", "/"), ("Prices", None)])
    # Gebiete
    lst = "".join(f"<tr><th scope=row>{d}</th><td>{n}</td></tr>" for d, n in B["districts"].items())
    cl = cards([(f"/areas/{a['slug']}/", a["image"], a["nav"], a["postcodes"]) for a in A.values()], "five")
    add("/areas/", "Areas We Cover in Leeds | LS1 to LS28 Electricians", "Check whether our electricians cover your Leeds postcode. LS1 to LS20 and LS25 to LS28 at one set of prices, with local guides for Headingley, Roundhay and more.",
        f'<div class="page-head plain"><div class="wrap">{area_box("h1", "Areas we cover in Leeds")}</div></div><section class="grey"><div class="wrap"><div class="intro"><h2>Places we know well</h2><p>What the houses are like, what goes wrong in them and which local rules apply.</p></div>{cl}</div></section><section><div class="wrap narrow" style="margin-inline:auto"><h2 style="margin-bottom:1.25rem">Every postcode area</h2><div class="tbl"><table><thead><tr><th scope="col">Postcode</th><th scope="col">Places</th></tr></thead><tbody>{lst}</tbody></table></div><p style="margin-top:1rem">By arrangement: {", ".join(f"{d} ({n})" for d, n in B["districts_ask"].items())}.</p></div></section>{closing()}', [("Home", "/"), ("Areas", None)])
    for a in A.values():
        path = f"/areas/{a['slug']}/"; sv = [S[x] for x in a["services"].split(", ")]; near = [A[x] for x in a["near"].split(", ")]
        panel = f'<div class="ticket plate"><p class="what">Covering</p><p class="amount range">{a["postcodes"].replace(", ", " and ")}</p><p>Same prices as the rest of Leeds.</p><dl><div><dt>First hour</dt><dd>£75, weekdays</dd></div><div><dt>EICR</dt><dd>from £150</dd></div><div><dt>Fuse box</dt><dd>from £595</dd></div></dl>{price_btn("btn-main")}</div><p style="margin-top:1.25rem">Nearby: ' + ", ".join(f'<a href="/areas/{n["slug"]}/">{n["nav"]}</a>' for n in near) + "</p>"
        tail = f'<section class="grey"><div class="wrap"><h2 style="margin-bottom:1.75rem">What people here ask us for</h2>{cards([(f"/services/{r["slug"]}/", r["image"], r["nav"], r["blurb"]) for r in sv])}</div></section>' + closing()
        cr = [("Home", "/"), ("Areas", "/areas/"), (a["nav"], None)]
        add(path, a["title"], a["desc"], inner(a, path, cr, panel, tail), cr, [{"@type": "Service", "name": a["h1"], "serviceType": "Electrician", "url": URL + path, "provider": {"@id": URL + "/#business"}, "areaServed": {"@type": "Place", "name": a["nav"] + ", Leeds"}}])
    # Ratgeber
    gl = list(G.values())
    add("/advice/", "Electrical Advice for Leeds Homes | Ginnel Electrical", "Plain guides from Leeds electricians: tripping RCDs, EICR codes, rewire costs, old fuse boxes, the EV charger grant and wiring colours. Checked in January 2027.",
        f'<div class="page-head plain"><div class="wrap"><h1>Electrical advice you can use tonight</h1><p class="lead">Written by the three of us, checked against official sources and dated. If a guide saves you a call-out, good.</p></div></div><section style="padding-top:0"><div class="wrap">{cards([(f"/advice/{g["slug"]}/", g["image"], g["nav"], g["blurb"]) for g in gl[:3]])}<div style="height:2.5rem"></div>{cards([(f"/advice/{g["slug"]}/", g["image"], g["nav"], g["blurb"]) for g in gl[3:]])}</div></section>{closing()}', [("Home", "/"), ("Advice", None)])
    for g in gl:
        path = f"/advice/{g['slug']}/"; s = S[g["service"]]; _, heads = md(g["rest"])
        toc = "<ul class='toc'>" + "".join(f'<li><a href="#{i}">{t(h)}</a></li>' for i, h in heads if h != "Sources") + "</ul>"
        panel = f'<div class="ticket plate"><p class="what">Need a hand with this?</p><p class="amount range">{teaser_price(s)}</p><p style="margin-bottom:1.25rem">{t(s["nav"])}. {t(s["blurb"])}.</p><a class="btn btn-main" href="/services/{s["slug"]}/">See how it works</a></div><div style="margin-top:2rem"><h2 style="font-size:1.25rem;margin-bottom:.5rem">In this guide</h2>{toc}</div>'
        others = [x for x in gl if x is not g][:3]
        tail = f'<section class="grey"><div class="wrap"><h2 style="margin-bottom:1.75rem">More guides</h2>{cards([(f"/advice/{r["slug"]}/", r["image"], r["nav"], r["blurb"]) for r in others])}</div></section>' + closing()
        by = f'<p class="by">Written by {g["author"]}. Last checked on {B["updated_text"]}.</p>'
        cr = [("Home", "/"), ("Advice", "/advice/"), (g["nav"], None)]
        add(path, g["title"], g["desc"], inner(g, path, cr, panel, tail, by=by), cr, [{"@type": "Article", "headline": g["h1"], "description": g["desc"], "author": {"@type": "Person", "name": g["author"]}, "publisher": {"@id": URL + "/#business"}, "datePublished": B["updated"], "dateModified": B["updated"], "image": f"{URL}/img/{g['image']}-1200.webp", "mainEntityOfPage": URL + path}])
    # Arbeiten
    def job(w):
        im = f'<div class="pair"><figure>{pic(w["img"], w["alt"])}<figcaption>Before</figcaption></figure><figure>{pic(w["img2"], w["alt2"])}<figcaption>After</figcaption></figure></div>' if "img2" in w else pic(w["img"], w["alt"])
        return f'<article class="job"><div class="job-pic">{im}</div><div><h2 style="font-size:1.8rem">{w["t"]}</h2><p>{w["body"]}</p><dl><div><dt>Where</dt><dd>{w["a"]}</dd></div><div><dt>Price</dt><dd>{w["price"]}</dd></div><div><dt>Time</dt><dd>{w["time"]}</dd></div></dl><p><a href="/services/{w["s"]}/">{t(S[w["s"]]["nav"])}</a></p></div></article>'
    add("/our-work/", "Our Work | Electrical Jobs in Leeds with Prices", "Five electrical jobs in Leeds with photos, prices and how long they took: a full rewire, a fuse box, kitchen lighting, a garden office and an EV charger.",
        f'<div class="page-head plain"><div class="wrap"><h1>Jobs we’ve done, and what they cost</h1><p class="lead">Each one shows the problem, the final price and the days on site. <span class="tag">Sample projects with generated photos</span></p></div></div><section style="padding-top:0"><div class="wrap">{"".join(job(w) for w in WORK)}</div></section>{closing("Got a job like one of these?")}', [("Home", "/"), ("Our work", None)])
    # Bewertungen
    add("/reviews/", "Reviews of Ginnel Electrical, Leeds Electricians", "What Leeds homeowners and landlords say about Ginnel Electrical, how we collect reviews and how you can check that they are real before you book.",
        f'''<div class="page-head plain"><div class="wrap"><h1>What customers say</h1><p class="lead">These reviews are samples that show the layout. On a live site, this page carries real reviews from your Google profile, each with a link to the original.</p></div></div>
<section style="padding-top:0"><div class="wrap trust"><div class="quotes">{"".join(quote(i) for i in range(6))}</div><div><h2 style="font-size:1.75rem;margin-bottom:1.25rem">How we handle reviews</h2><div class="prose"><p>Fake reviews are against the law in the UK, and they’d be found out at the first visit anyway. So these are our rules:</p><ul><li>Every customer gets the same message asking for a review, including the ones who weren’t happy.</li><li>We don’t pay for reviews or give discounts for them.</li><li>We don’t write them for anyone, and nobody in the family posts one.</li><li>We show good and bad ones, in the customer’s own words.</li><li>If we can’t match a review to a job, we report it to the platform.</li></ul><h3>Were we at your place?</h3><p>Tell us how it went. If something isn’t right, ring {B["owner_first"]} on <a href="tel:{B["phone_intl"]}">{B["phone"]}</a> and we’ll put it right.</p></div></div></div></section>{closing()}''', [("Home", "/"), ("Reviews", None)])
    # Kontakt
    opts = '<option value="">Choose a job</option>' + "".join(f'<option value="{k}">{j["label"]}</option>' for k, j in JOBS.items()) + '<option value="outdoor">Outdoor or garden electrics</option><option value="emergency">Urgent fault</option><option value="other">Something else</option>'
    act = B.get("form_action") or "#"
    add("/contact/", "Contact Ginnel Electrical | Get a Price in Leeds", "Get a fixed price from a Leeds electrician. Ring 0113 496 0185, send photos on WhatsApp or use the form. Written price by 6pm on the next working day.",
        f'''<div class="page-head plain"><div class="wrap"><h1>Get a fixed price</h1><p class="lead">Tell us the job and add a photo or two. You get a written price, or one or two questions, by 6pm on the next working day.</p></div></div>
<section style="padding-top:0"><div class="wrap contact"><form class="form" action="{act}" method="post" enctype="multipart/form-data" novalidate>
<div class="field"><label for="job">What do you need?</label><select id="job" name="job" required>{opts}</select></div>
<div class="field"><label for="details">What should we know? (optional)</label><small>What’s wrong or what you’d like, and the size of your home.</small><textarea id="details" name="details"></textarea></div>
<div class="field"><label for="photos">Photos (optional)</label><small>The fuse box with its front flap open and the place you need the work are the most useful. Leave the screwed-on cover where it is.</small><input type="file" id="photos" name="photos" accept="image/*" multiple></div>
<div class="field" style="max-width:14rem"><label for="postcode">Postcode</label><input type="text" id="postcode" name="postcode" autocomplete="postal-code" required></div>
<div class="field"><label for="name">Your name</label><input type="text" id="name" name="name" autocomplete="name" required></div>
<div class="field"><label for="contact">Phone number or email</label><small>Whichever you prefer us to use.</small><input type="text" id="contact" name="contact" required></div>
<button class="btn btn-main" type="submit">Get my price</button><p class="soft">We use this to answer you and for nothing else. <a href="/privacy/">Privacy notice</a></p></form>
<div><div class="plate"><h2 style="font-size:1.75rem;margin-bottom:1.25rem">Rather talk to someone?</h2><ul class="ways"><li><a href="tel:{B["phone_intl"]}">{B["phone"]}</a><span>An electrician answers</span></li><li><a href="https://wa.me/{B["whatsapp_intl"]}">WhatsApp {B["whatsapp"]}</a><span>Good for photos and short questions</span></li><li><a href="mailto:{B["email"]}" style="font-size:1.125rem">{B["email"]}</a><span>Good for plans and reports</span></li></ul></div>
<h3 style="margin:2rem 0 .75rem">When we’re here</h3><div class="tbl"><table><tbody>{"".join(f"<tr><th scope=row>{a}</th><td>{b}</td></tr>" for a, b in B["hours"])}</tbody></table></div><div class="note" style="margin-top:2rem"><p><strong>Smoke or fire?</strong> Get out and call 999. <strong>Street in the dark?</strong> Call 105, free. <strong>Burning smell or sparks?</strong> Switch off at the main switch and <a href="/services/emergency-electrician/">ring us</a>.</p></div></div></div></section>''', [("Home", "/"), ("Contact", None)])
    # einfache Seiten
    for k, p in P.items():
        body, heads = md(p["rest"]); lead = t(p["lead"]); crumb = {"about": "About", "faq": "FAQ", "privacy": "Privacy", "cookies": "Cookies", "terms": "Terms and complaints", "accessibility": "Accessibility"}[k]
        cr = [("Home", "/"), (crumb, None)]
        if k == "about":
            head = f'<div class="page-head"><div class="wrap"><div><h1>{t(p["h1"])}</h1><p class="lead">{lead}</p></div>{pic("ginnel-electrical-van", "Bottle-green Ginnel Electrical van parked in front of red-brick terraced houses", "(max-width:68rem) 90vw, 35vw", eager=True)}</div></div>'
            a, rest = body.split('<h2 id="who-comes-to-your-door">'); first, fig = a.split("<figure>"); fig = "<figure>" + fig
            tm, rest = rest.split('<h2 id="check-us-before-you-let-us-in">'); chk, prom = rest.split('<h2 id="what-we-promise-in-writing">')
            main = f'{head}<section class="grey"><div class="wrap split"><div class="prose">{first}</div><div style="max-width:26rem;justify-self:center">{fig}</div></div></section><section><div class="wrap"><h2 style="margin-bottom:1.75rem">Who comes to your door</h2>{tm.split("</h2>", 1)[1]}</div></section><section class="grey"><div class="wrap split" style="align-items:start"><div class="prose"><h2>Check us before you let us in</h2>{chk.split("</h2>", 1)[1]}</div><div class="prose"><h2>What we promise, in writing</h2>{prom.split("</h2>", 1)[1]}</div></div></section>{closing()}'
        else:
            head = f'<div class="page-head plain"><div class="wrap"><h1>{t(p["h1"])}</h1><p class="lead">{lead}</p></div></div>'
            main = f'{head}<section style="padding-top:0"><div class="wrap"><div class="prose narrow">{body}' + (f'<p class="soft" style="margin-top:3rem">Last updated on {B["updated_text"]}.</p>' if k != "faq" else "") + "</div></div></section>" + (closing() if k == "faq" else "")
        add(f"/{k}/", p["title"], p["desc"], main, cr, noindex=False)
    add("/404.html", "Page Not Found | Ginnel Electrical, Leeds", "This page doesn’t exist. Find services, prices and contact details for Ginnel Electrical in Leeds here, or ring 0113 496 0185 and ask an electrician.",
        f'<div class="page-head"><div class="wrap"><div><h1>Nobody labelled this switch</h1><p class="lead">There is no page at this address. It was mistyped, or the page has moved. These ones are labelled:</p><div class="btns"><a class="btn btn-main" href="/">Home page</a><a class="btn btn-line" href="/services/">All services</a><a class="btn btn-line" href="/prices/">Prices</a></div></div>{pic("d-cover-rushed", STD["items"]["cover"]["alt_bad"], eager=True)}</div></div>', noindex=True)

# ---------- Ausgabe ----------
def write():
    for path, p in pages.items():
        f = DIST / (path.strip("/") or "index.html")
        if path.endswith("/"): f = DIST / path.strip("/") / "index.html"
        f.parent.mkdir(parents=True, exist_ok=True); f.write_text(doc(path, p))
    a = DIST / "assets"; a.mkdir(exist_ok=True)
    (a / "site.css").write_text(re.sub(r"\s*\n\s*", "\n", re.sub(r"/\*.*?\*/", "", (ROOT / "src/site.css").read_text(), flags=re.S)).strip())
    shutil.copy(ROOT / "src/site.js", a / "site.js"); shutil.copy(ROOT / "src/board.js", a / "board.js")
    for f in (ROOT / "fonts").glob("*.woff2"): shutil.copy(f, a / f.name)
    (DIST / "favicon.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path fill="#0F3D33" d="M2 12l8.500-9L19 12h2l8.500-9L38 12v26H2z"/><path fill="#FFD36B" d="M13.500 38V25.500a6.500 6.500 0 0 1 13 0V38z"/></svg>')
    idx = [u for u, p in pages.items() if not p["noindex"]]
    (DIST / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(f"<url><loc>{URL}{u}</loc><lastmod>{B['updated']}</lastmod></url>" for u in idx) + "\n</urlset>\n")
    (DIST / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {URL}/sitemap.xml\n")
    L = [f"# {B['name']}", "", f"> Electricians in {B['city']}, UK. Fixed prices including VAT. Phone {B['phone']}." + (" Example website, the business is fictional." if DEMO else ""), ""]
    for h, items in (("Services", [(s["nav"], f"/services/{s['slug']}/", f"{s['blurb']}. {teaser_price(s)}") for s in S.values()]), ("Prices", [("Price list", "/prices/", "All prices including VAT"), ("Price list as plain text", "/pricing.md", "The same prices for AI assistants")]), ("Advice", [(g["nav"], f"/advice/{g['slug']}/", g["blurb"]) for g in G.values()]), ("How we work", [("Signs of bad electrical work", "/our-standard/", "Eleven details shown rushed and done properly, with a home check")]), ("Areas", [(x["nav"], f"/areas/{x['slug']}/", x["postcodes"]) for x in A.values()])):
        L += [f"## {h}", ""] + [f"- [{n}]({URL}{u}): {d}" for n, u, d in items] + [""]
    (DIST / "llms.txt").write_text("\n".join(L))
    M = [f"# Prices: {B['name']}", "", f"All prices in GBP including 20% VAT. Last changed {B['updated_text']}." + (" Sample prices for an example website." if DEMO else ""), ""]
    for k, j in JOBS.items():
        M += [f"## {j['label']}", ""] + ([f"- {price_text(k)}" + (f" ({j['unit']})" if j.get("unit") else "")] if "flat" in j else [f"- {z}: {price_text(k, i)}" for i, z in enumerate(SIZES)]) + [f"- Includes: {j['includes']}", f"- Details: {URL}{j['url']}", ""]
    M += ["## Hourly rates", ""] + [f"- {a}: first hour {b}, then {c} per half hour" for a, b, c in B["rates"]] + ["", "## Small jobs", ""] + [f"- {a}: {b} ({c})" for a, b, c in B["small_jobs"]]
    (DIST / "pricing.md").write_text("\n".join(M) + "\n")

def check_links():
    """Bricht ab, wenn ein interner Link oder Anker ins Leere führt."""
    bad = []
    for path, p in pages.items():
        h = doc(path, p); ids = lambda q: set(re.findall(r'id="([^"]+)"', doc(q, pages[q])))
        for u in set(re.findall(r'(?:href|src)="([/#][^"]*)"', h)):
            u0, _, frag = u.partition("#"); q = u0.split("?")[0] or path
            if q in pages: ok = not frag or frag in ids(q)
            else: ok = (DIST / q.strip("/")).is_file()
            if not ok: bad.append(f"{path}: {u}")
    if bad: sys.exit("Tote Links:\n" + "\n".join(bad))

def preview():
    """Alle Seiten in einer Datei, zum Ansehen ohne Server."""
    uri = lambda p, m: f"data:{m};base64," + base64.b64encode(p.read_bytes()).decode()
    css = (DIST / "assets/site.css").read_text()
    for n in ("national-park",): css = css.replace(f"/assets/{n}.woff2", uri(DIST / f"assets/{n}.woff2", "font/woff2"))
    img = {}
    for n in DIM:
        w = 1200 if n == "leeds-terrace-lights-on" else 800
        img[n] = uri(DIST / "img" / f"{n}-{w}.webp", "image/webp")
    strip = lambda h: re.sub(r'/img/([\w-]+)-\d+\.webp', r"IMG:\1", re.sub(r' (srcset|sizes)="[^"]*"', "", h)).replace(' loading="lazy"', "")
    data = {u: {"t": p["title"], "h": strip(p["main"])} for u, p in pages.items()}
    site = {"demo": DEMO, "name": B["name"], "phone": B["phone"], "sizes": SIZES, "jobs": JOBS, "districts": B["districts"], "ask": B["districts_ask"], "areaPages": area_pages()}
    js = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    router = '''(function(){var P=JSON.parse(document.getElementById('pages').textContent),I=JSON.parse(document.getElementById('imgs').textContent),m=document.getElementById('main'),hist=[];
function go(href,back){var u=href.split('#'),q=u[0].split('?'),p=q[0]||cur;if(!P[p])p='/404.html';window.SITE_QUERY=q[1]?'?'+q[1]:'?';if(p!==cur||q[1]){if(!back&&cur)hist.push(cur);cur=p;
m.innerHTML=P[p].h.replace(/IMG:([\\w-]+)/g,function(_,n){return I[n]});document.title=P[p].t;[].forEach.call(document.querySelectorAll('.nav a'),function(a){a.getAttribute('href')===p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});siteInit(m)}
document.documentElement.style.scrollBehavior='auto';var t=u[1]&&document.getElementById(u[1]);t?t.scrollIntoView():window.scrollTo(0,0);try{history.replaceState(null,'','#'+p)}catch(e){}}
var cur='';document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href');if(h&&(h[0]==='/'||h[0]==='#')){if(h==='#main')return;e.preventDefault();go(h)}});
window.previewGo=go;var s=location.hash.slice(1);go(P[s]?s:'/')})();'''
    out = f'''<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>{esc(pages["/"]["title"])}</title><style>{css}</style></head><body>{strip(header("/"))}<main id="main"></main>{footer()}
<script type="application/json" id="pages">{js(data)}</script><script type="application/json" id="imgs">{js(img)}</script><script>window.SITE_PREVIEW=1;window.SITE={js(site)}</script><script>{(ROOT / "src/board.js").read_text()}</script><script>{(ROOT / "src/site.js").read_text()}</script><script>{router}</script></body></html>'''
    (ROOT / "dist-vorschau.html").write_text(out); return len(out.encode())

if __name__ == "__main__":
    if not DEMO and not B.get("form_action"): sys.exit("Abbruch: demo ist false, aber form_action in betrieb.json ist leer. Anfragen kämen nicht an.")
    DIST.mkdir(exist_ok=True); images(); build_pages(); write(); check_links(); n = preview()
    words = sum(len(re.sub(r"<[^>]+>", " ", p["main"]).split()) for p in pages.values())
    print(f"{len(pages)} Seiten, {words} Wörter, Vorschau {n/1e6:.1f} MB")
