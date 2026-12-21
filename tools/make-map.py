# Builds src/mapdata.json (SVG paths) from Kartverket boundaries (via robhop/fylker-og-kommuner, CC BY 4.0).
# usage: python3 tools/make-map.py <dir with Norge-S, Fylker-S, Kommuner-M geojson>
import json, math, sys, os
from shapely.geometry import Polygon, shape, mapping
D = sys.argv[1]
def load(n): return json.load(open(os.path.join(D, n + '.geojson')))['features']
def polys(g): return [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']
def rdp(pts, eps):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True; st = [(0, len(pts) - 1)]
    while st:
        a, b = st.pop(); (x1, y1), (x2, y2) = pts[a], pts[b]; dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1e-9
        best, bi = -1, -1
        for i in range(a + 1, b):
            x, y = pts[i]; d = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / L
            if d > best: best, bi = d, i
        if best > eps: keep[bi] = True; st += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]
def area(r): return abs(sum(r[i][0] * r[i - 1][1] - r[i - 1][0] * r[i][1] for i in range(len(r)))) / 2
def path(geom, proj, eps, minA, keep=None):
    out = []
    for poly in polys(geom):
        if keep:
            r0 = poly[0]; cx = sum(p[0] for p in r0) / len(r0); cy = sum(p[1] for p in r0) / len(r0)
            if not keep(cx, cy): continue
        for ring in poly[:1]:
            pts = [proj(x, y) for x, y in ring]
            if area(pts) < minA: continue
            m = max(range(len(pts)), key=lambda i: (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2)
            pts = rdp(pts[:m + 1], eps) + rdp(pts[m:], eps)[1:]
            if len(pts) < 4: continue
            out.append('M' + 'L'.join(f'{x:.1f},{y:.1f}' for x, y in pts) + 'Z')
    return ''.join(out)
# Overview: sinusoidal projection centred on 15E, Norway fitted into width 300
def sin_raw(lon, lat): return ((lon - 15) * math.cos(math.radians(lat)), -lat)
nor = load('Norge-S')[0]
xs, ys = [], []
for poly in polys(nor['geometry']):
    for x, y in poly[0]: X, Y = sin_raw(x, y); xs.append(X); ys.append(Y)
x0, y0, x1, y1 = min(xs), min(ys), max(xs), max(ys); W = 300; s = W / (x1 - x0); H = (y1 - y0) * s
P = lambda lon, lat: ((sin_raw(lon, lat)[0] - x0) * s, (sin_raw(lon, lat)[1] - y0) * s)
out = {'ov': {'w': W, 'h': round(H, 1), 'nor': path(nor['geometry'], P, 0.9, 6)}}
rog = [f for f in load('Fylker-S') if f['properties']['name'] == 'Rogaland'][0]
out['ov']['rog'] = path(rog['geometry'], P, 0.5, 2)
out['ov']['pt'] = [round(v, 1) for v in P(5.735, 58.91)]  # midway between Stavanger and Sandnes centres
# Detail: equirectangular scaled by cos(59) in a 800 wide box
LON0, LON1, LAT0, LAT1 = 5.42, 6.02, 58.775, 59.065
k = math.cos(math.radians(59.0)); DW = 800; ds = DW / ((LON1 - LON0) * k); DH = (LAT1 - LAT0) * ds
Q = lambda lon, lat: ((lon - LON0) * k * ds, (LAT1 - lat) * ds)
# Context shapes are clamped to a margin around the view so far-away coastline is not shipped
Qc = lambda lon, lat: (min(max(Q(lon, lat)[0], -30), DW + 30), min(max(Q(lon, lat)[1], -30), DH + 30))
bx = [P(LON0, LAT1), P(LON1, LAT1), P(LON1, LAT0), P(LON0, LAT0)]
out['ov']['box'] = [round(min(p[0] for p in bx), 1), round(min(p[1] for p in bx), 1), round(max(p[0] for p in bx), 1), round(max(p[1] for p in bx), 1)]
# Sandnes town outline as Google Maps draws it (Forus south to Ganddal, Lura to Stangeland), traced by hand;
# intersected with the Kartverket boundary so the fjord shore stays exact
SNS = [(5.7187, 58.88643), (5.7478, 58.88193), (5.74666, 58.87873), (5.74345, 58.87398), (5.74162, 58.87161), (5.74482, 58.86901), (5.75009, 58.86687), (5.75009, 58.85383), (5.74437, 58.85146), (5.74551, 58.85051), (5.7352, 58.84079), (5.72603, 58.83013), (5.71687, 58.81827), (5.71114, 58.81057), (5.70541, 58.81353), (5.69854, 58.81946), (5.6935, 58.8242), (5.69395, 58.83724), (5.70358, 58.84672), (5.70495, 58.85265), (5.70495, 58.85798), (5.70999, 58.86569), (5.71458, 58.87161), (5.71687, 58.87873)]
det = {'w': DW, 'h': round(DH, 1), 'ctx': ''}
for f in load('Kommuner-L'):
    n = f['properties']['name']; inb = False
    for poly in polys(f['geometry']):
        for x, y in poly[0]:
            if LON0 - 0.3 < x < LON1 + 0.3 and LAT0 - 0.2 < y < LAT1 + 0.2: inb = True; break
        if inb: break
    if not inb: continue
    # Towns only: Stavanger city (mainland plus Hundvag and Buoy, not Rennesoy, Finnoy or the outer islands);
    # Sandnes as the town outline below
    if n == 'Stavanger': det['stv'] = path(f['geometry'], Q, 0.45, 3, lambda x, y: y < 59.02 and x < 5.80); det['ctx'] += path(f['geometry'], Qc, 0.8, 4, lambda x, y: not (y < 59.02 and x < 5.80))
    elif n == 'Sandnes':
        g = shape(f['geometry']); town = Polygon(SNS)
        det['sns'] = path(mapping(g.intersection(town)), Q, 0.45, 20); det['ctx'] += path(mapping(g.difference(town)), Qc, 0.8, 4)
    else: det['ctx'] += path(f['geometry'], Qc, 0.8, 4)
# Office pins (approximate street positions) and label anchors
det['pins'] = {'stv': [round(v, 1) for v in Q(5.7389, 58.9717)], 'sns': [round(v, 1) for v in Q(5.7348, 58.8519)]}
json.dump(out | {'det': det}, open(os.path.join(os.path.dirname(__file__), '..', 'src', 'mapdata.json'), 'w'))
print('ov', W, round(H), len(out['ov']['nor']), 'det', DW, round(DH), len(det['ctx']), len(det['stv']), len(det['sns']), det['pins'], out['ov']['box'])
