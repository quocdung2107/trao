# Ảnh minh họa cho trang xem mẫu (/mau/...): tự vẽ, không dùng ảnh của bên thứ ba.
import random, sys
from PIL import Image, ImageDraw, ImageFilter
out = sys.argv[1]
W = H = 900
def grad(top, bottom):
    im = Image.new("RGB", (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        t = y / H; d.line([(0, y), (W, y)], fill=tuple(int(a + (b - a) * t) for a, b in zip(top, bottom)))
    return im
def bokeh(im, colors, n, rmin, rmax, blur, seed):
    rnd = random.Random(seed); layer = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    for _ in range(n):
        x, y, r = rnd.randint(0, W), rnd.randint(0, H), rnd.randint(rmin, rmax); c = rnd.choice(colors)
        d.ellipse([x - r, y - r, x + r, y + r], fill=c + (rnd.randint(70, 170),))
    return Image.alpha_composite(im.convert("RGBA"), layer.filter(ImageFilter.GaussianBlur(blur)))
def tree(im, cx, base, h, color, lights, seed):
    rnd = random.Random(seed); d = ImageDraw.Draw(im)
    for i in range(4):
        w = h * (0.25 + 0.17 * i); top = base - h + i * h * 0.2
        d.polygon([(cx, top), (cx - w, top + h * 0.38), (cx + w, top + h * 0.38)], fill=color)
    d.rectangle([cx - h * 0.05, base - h * 0.02, cx + h * 0.05, base + h * 0.08], fill=(80, 50, 30))
    glow = Image.new("RGBA", im.size, (0, 0, 0, 0)); g = ImageDraw.Draw(glow)
    for _ in range(46):
        t = rnd.random(); y = base - h + 30 + t * h * 0.95; half = (0.1 + 0.9 * t) * h * 0.72; x = cx + rnd.uniform(-half, half) * 0.8
        c = rnd.choice(lights); g.ellipse([x - 9, y - 9, x + 9, y + 9], fill=c + (200,)); d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=(255, 250, 230))
    im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(6)))
    star = [(cx, base - h - 22), (cx + 7, base - h - 6), (cx + 24, base - h - 4), (cx + 10, base - h + 7), (cx + 15, base - h + 25), (cx, base - h + 14), (cx - 15, base - h + 25), (cx - 10, base - h + 7), (cx - 24, base - h - 4), (cx - 7, base - h - 6)]
    d.polygon(star, fill=(255, 214, 110))
    return im
def gifts(im, seed, palette):
    rnd = random.Random(seed); d = ImageDraw.Draw(im)
    x = 120
    while x < W - 150:
        w = rnd.randint(130, 210); h = rnd.randint(110, 200); y = H - 90 - h; c = rnd.choice(palette)
        d.rounded_rectangle([x, y, x + w, H - 90], 10, fill=c)
        d.rectangle([x + w / 2 - 10, y, x + w / 2 + 10, H - 90], fill=(245, 215, 140))
        d.rectangle([x, y + h / 2 - 8, x + w, y + h / 2 + 8], fill=(245, 215, 140))
        d.ellipse([x + w / 2 - 34, y - 30, x + w / 2, y + 6], outline=(245, 215, 140), width=9)
        d.ellipse([x + w / 2, y - 30, x + w / 2 + 34, y + 6], outline=(245, 215, 140), width=9)
        x += w + rnd.randint(10, 40)
def balloons(im, seed, colors, n=7):
    rnd = random.Random(seed); d = ImageDraw.Draw(im)
    for _ in range(n):
        x, y, r = rnd.randint(120, W - 120), rnd.randint(140, H - 380), rnd.randint(55, 95); c = rnd.choice(colors)
        d.line([(x, y + r * 1.2), (x + rnd.randint(-60, 60), H)], fill=(180, 165, 150), width=3)
        d.ellipse([x - r, y - r * 1.2, x + r, y + r * 1.2], fill=c)
        d.ellipse([x - r * 0.55, y - r * 0.85, x - r * 0.2, y - r * 0.3], fill=(255, 255, 255))
    return im
def moon(im, cx, cy, r, color, bg):
    d = ImageDraw.Draw(im); d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=color)
    if bg: d.ellipse([cx - r * 0.55, cy - r * 1.1, cx + r * 1.45, cy + r * 0.9], fill=bg)
    return im
def house(im, cx, base, s, wall, roof, window):
    d = ImageDraw.Draw(im)
    d.rectangle([cx - s, base - s * 1.3, cx + s, base], fill=wall)
    d.polygon([(cx - s * 1.25, base - s * 1.25), (cx, base - s * 2.3), (cx + s * 1.25, base - s * 1.25)], fill=roof)
    d.rectangle([cx - s * 0.25, base - s * 0.75, cx + s * 0.25, base], fill=roof)
    for dx in (-0.65, 0.65):
        d.rectangle([cx + s * dx - s * 0.2, base - s * 1.05, cx + s * dx + s * 0.2, base - s * 0.7], fill=window)
    return im
def leaves(im, seed, colors, n=40):
    rnd = random.Random(seed); layer = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    for _ in range(n):
        x, y, l = rnd.randint(0, W), rnd.randint(0, H), rnd.randint(40, 120); c = rnd.choice(colors)
        leaf = Image.new("RGBA", (l * 2, l), (0, 0, 0, 0)); ImageDraw.Draw(leaf).ellipse([0, 0, l * 2 - 1, l - 1], fill=c + (230,))
        leaf = leaf.rotate(rnd.randint(0, 180), expand=True); layer.alpha_composite(leaf, (max(0, x - l), max(0, y - l // 2)))
    return Image.alpha_composite(im.convert("RGBA"), layer)
def blossoms(im, seed, colors, n=34):
    rnd = random.Random(seed); d = ImageDraw.Draw(im)
    d.line([(0, H * 0.7), (W * 0.4, H * 0.45), (W * 0.7, H * 0.32), (W, H * 0.2)], fill=(90, 55, 40), width=14)
    for _ in range(n):
        t = rnd.random(); x = t * W + rnd.randint(-60, 60); y = H * 0.7 - t * H * 0.5 + rnd.randint(-90, 60); r = rnd.randint(16, 30); c = rnd.choice(colors)
        import math
        for k in range(5):
            a = k * 2 * math.pi / 5; px, py = x + math.cos(a) * r * 0.7, y + math.sin(a) * r * 0.7
            d.ellipse([px - r * 0.55, py - r * 0.55, px + r * 0.55, py + r * 0.55], fill=c)
        d.ellipse([x - r * 0.25, y - r * 0.25, x + r * 0.25, y + r * 0.25], fill=(200, 60, 40))
    return im
def lanterns(im, seed, n=6):
    rnd = random.Random(seed); d = ImageDraw.Draw(im); glow = Image.new("RGBA", im.size, (0, 0, 0, 0)); g = ImageDraw.Draw(glow)
    for i in range(n):
        x = 110 + i * (W - 220) / (n - 1); y = rnd.randint(380, 620); r = rnd.randint(42, 64)
        d.line([(x, 0), (x, y - r)], fill=(120, 110, 90), width=2)
        g.ellipse([x - r * 1.8, y - r * 1.8, x + r * 1.8, y + r * 1.8], fill=(255, 180, 80, 120))
        d.ellipse([x - r, y - r * 0.8, x + r, y + r * 0.8], fill=rnd.choice([(232, 70, 60), (244, 160, 60), (240, 200, 90)]))
    im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(24)))
    return im
def rings(im, cx, cy, r, color):
    d = ImageDraw.Draw(im)
    d.ellipse([cx - r * 1.45, cy - r, cx + r * 0.55, cy + r], outline=color, width=14)
    d.ellipse([cx - r * 0.55, cy - r, cx + r * 1.45, cy + r], outline=color, width=14)
    return im
blush = [(246, 207, 211), (255, 247, 242), (214, 228, 210)]
red_gold = [(232, 196, 110), (255, 226, 150), (220, 80, 60)]
pastel = [(244, 167, 160), (159, 216, 203), (247, 210, 122), (190, 180, 235)]
warm = [(255, 190, 90), (255, 140, 70), (255, 220, 150), (230, 90, 60)]
gold = [(232, 196, 110), (255, 226, 150), (190, 150, 70)]
night = [(255, 220, 140), (180, 200, 255), (255, 245, 210)]
imgs = {
  "lo-suoi-1": lambda: tree(bokeh(grad((92, 32, 22), (40, 14, 10)), warm, 60, 20, 70, 14, 1), 450, 760, 560, (38, 82, 46), warm, 2),
  "lo-suoi-2": lambda: (lambda im: (gifts(im, 3, [(170, 45, 30), (46, 92, 58), (120, 30, 25)]), im)[1])(bokeh(grad((70, 26, 18), (30, 12, 8)), warm, 70, 15, 60, 12, 4)),
  "lo-suoi-3": lambda: bokeh(bokeh(grad((60, 24, 16), (20, 8, 5)), warm, 50, 30, 90, 20, 5), warm, 40, 8, 20, 4, 6),
  "dem-thanh-1": lambda: tree(bokeh(grad((22, 36, 80), (8, 12, 30)), night, 50, 10, 50, 12, 7), 450, 760, 560, (20, 54, 52), night, 8),
  "dem-thanh-2": lambda: bokeh(bokeh(grad((25, 40, 90), (6, 10, 26)), night, 120, 2, 6, 1, 9), [(255, 230, 160)], 18, 30, 80, 24, 10),
  "dem-thanh-3": lambda: bokeh(grad((40, 30, 60), (10, 10, 25)), [(255, 205, 120), (255, 170, 80)], 60, 18, 60, 16, 11),
  "gala-1": lambda: bokeh(grad((26, 24, 30), (8, 8, 10)), gold, 90, 14, 60, 12, 12),
  "gala-2": lambda: (lambda im: (gifts(im, 13, [(25, 25, 28), (60, 50, 30), (120, 95, 45)]), im)[1])(bokeh(grad((24, 22, 28), (6, 6, 8)), gold, 70, 10, 50, 12, 14)),
  "gala-3": lambda: bokeh(bokeh(grad((20, 18, 22), (5, 5, 6)), gold, 40, 40, 110, 26, 15), gold, 60, 3, 10, 2, 16),
  "vintage-1": lambda: tree(bokeh(grad((22, 62, 46), (10, 30, 22)), gold + [(139, 32, 40)], 60, 15, 60, 14, 21), 450, 760, 560, (20, 70, 48), [(197, 161, 90), (139, 32, 40), (255, 230, 170)], 22),
  "vintage-2": lambda: (lambda im: (gifts(im, 23, [(139, 32, 40), (16, 45, 35), (110, 25, 30)]), im)[1])(bokeh(grad((60, 20, 26), (20, 10, 10)), gold, 70, 12, 55, 12, 24)),
  "vintage-3": lambda: bokeh(bokeh(grad((16, 45, 35), (6, 18, 12)), [(197, 161, 90), (244, 235, 216)], 45, 30, 90, 22, 25), [(139, 32, 40), (197, 161, 90)], 40, 6, 16, 4, 26),
  "bac-au-1": lambda: tree(bokeh(grad((246, 244, 238), (226, 222, 212)), [(255, 255, 255), (210, 200, 180)], 40, 20, 70, 18, 31), 450, 760, 560, (46, 90, 71), [(201, 162, 90), (255, 250, 230)], 32),
  "bac-au-2": lambda: (lambda im: (gifts(im, 33, [(46, 90, 71), (190, 170, 140), (230, 226, 216)]), im)[1])(bokeh(grad((250, 248, 243), (230, 226, 216)), [(255, 255, 255), (220, 210, 190)], 40, 20, 60, 16, 34)),
  "bac-au-3": lambda: bokeh(grad((240, 238, 232), (214, 210, 200)), [(255, 255, 255), (201, 162, 90)], 60, 10, 50, 14, 35),
  "cuoi-hoa-trang-1": lambda: rings(bokeh(grad((250, 245, 236), (226, 214, 192)), blush, 70, 20, 80, 18, 41), 450, 470, 150, (201, 169, 110)),
  "cuoi-hoa-trang-2": lambda: bokeh(bokeh(grad((240, 232, 218), (206, 196, 176)), blush, 50, 40, 110, 26, 42), [(255, 255, 255)], 50, 6, 18, 4, 43),
  "cuoi-hoa-trang-3": lambda: bokeh(grad((214, 226, 210), (170, 190, 168)), blush, 60, 15, 60, 14, 44),
  "cuoi-song-hy-1": lambda: rings(bokeh(grad((150, 26, 20), (70, 10, 8)), red_gold, 70, 15, 60, 14, 51), 450, 470, 150, (232, 196, 110)),
  "cuoi-song-hy-2": lambda: bokeh(bokeh(grad((120, 20, 16), (50, 8, 6)), red_gold, 50, 30, 90, 22, 52), gold, 60, 3, 10, 2, 53),
  "cuoi-song-hy-3": lambda: bokeh(grad((180, 40, 30), (90, 14, 10)), gold, 70, 12, 50, 12, 54),
  "cuoi-thanh-lich-1": lambda: rings(bokeh(grad((31, 42, 68), (16, 22, 38)), gold, 50, 10, 50, 14, 61), 450, 470, 150, (217, 191, 140)),
  "cuoi-thanh-lich-2": lambda: bokeh(grad((240, 236, 228), (210, 204, 192)), [(255, 255, 255), (217, 191, 140)], 50, 20, 70, 18, 62),
  "cuoi-thanh-lich-3": lambda: bokeh(grad((26, 34, 56), (10, 14, 26)), gold, 70, 4, 14, 3, 63),
  "thoi-noi-bong-bay-1": lambda: balloons(bokeh(grad((255, 246, 234), (227, 242, 238)), pastel, 40, 20, 70, 20, 71).convert("RGBA"), 72, pastel),
  "thoi-noi-bong-bay-2": lambda: balloons(grad((253, 231, 224), (255, 246, 234)).convert("RGBA"), 73, pastel, 5),
  "thoi-noi-bong-bay-3": lambda: bokeh(grad((227, 242, 238), (255, 250, 242)), pastel, 80, 10, 40, 8, 74),
  "thoi-noi-may-sao-1": lambda: moon(bokeh(bokeh(grad((60, 92, 145), (26, 42, 78)), [(255, 244, 207)], 120, 2, 5, 1, 81), [(150, 180, 230)], 20, 40, 100, 30, 82), 560, 300, 130, (246, 220, 143), (49, 75, 123)),
  "thoi-noi-may-sao-2": lambda: bokeh(grad((220, 232, 246), (246, 248, 252)), [(255, 255, 255), (190, 210, 240)], 40, 40, 110, 28, 83),
  "thoi-noi-may-sao-3": lambda: bokeh(grad((40, 64, 110), (20, 32, 60)), [(255, 244, 207)], 140, 2, 6, 1, 84),
  "tan-gia-nha-moi-1": lambda: house(bokeh(grad((251, 241, 226), (226, 196, 160)), warm, 40, 20, 70, 18, 91).convert("RGBA"), 450, 760, 170, (250, 236, 214), (176, 86, 47), (255, 214, 140)),
  "tan-gia-nha-moi-2": lambda: bokeh(grad((240, 220, 194), (200, 160, 120)), warm, 60, 12, 50, 12, 92),
  "tan-gia-nha-moi-3": lambda: bokeh(bokeh(grad((90, 60, 40), (40, 26, 18)), warm, 40, 30, 90, 22, 93), warm, 50, 4, 12, 3, 94),
  "tan-gia-cay-xanh-1": lambda: leaves(grad((250, 251, 248), (226, 234, 224)), 101, [(90, 154, 116), (61, 122, 87), (140, 191, 156)], 26),
  "tan-gia-cay-xanh-2": lambda: leaves(grad((238, 242, 236), (214, 224, 210)), 102, [(90, 154, 116), (61, 122, 87)], 40),
  "tan-gia-cay-xanh-3": lambda: bokeh(grad((246, 248, 244), (222, 230, 220)), [(255, 255, 255), (140, 191, 156)], 50, 20, 70, 18, 103),
  "tet-mai-dao-1": lambda: blossoms(bokeh(grad((200, 50, 38), (110, 14, 14)), red_gold, 50, 15, 60, 14, 111).convert("RGBA"), 112, [(246, 196, 69), (241, 155, 176)]),
  "tet-mai-dao-2": lambda: blossoms(grad((253, 236, 214), (240, 206, 170)).convert("RGBA"), 113, [(246, 196, 69), (241, 155, 176)], 26),
  "tet-mai-dao-3": lambda: bokeh(grad((170, 30, 26), (90, 10, 10)), gold, 80, 6, 30, 6, 114),
  "trung-thu-trang-ram-1": lambda: lanterns(moon(bokeh(grad((35, 64, 122), (10, 20, 48)), [(255, 244, 207)], 100, 2, 5, 1, 121).convert("RGBA"), 450, 200, 120, (249, 220, 140), None), 122),
  "trung-thu-trang-ram-2": lambda: lanterns(bokeh(grad((24, 40, 84), (8, 14, 34)), [(255, 200, 120)], 40, 20, 60, 18, 123).convert("RGBA"), 124, 5),
  "trung-thu-trang-ram-3": lambda: bokeh(bokeh(grad((20, 32, 70), (6, 10, 26)), [(244, 181, 74), (255, 217, 138)], 50, 20, 80, 22, 125), [(255, 230, 170)], 60, 3, 9, 2, 126),
}
only = set(sys.argv[2:])
for name, f in imgs.items():
    if only and not any(name.startswith(o) for o in only): continue
    im = f(); im = im.convert("RGB")
    im.save(f"{out}/{name}.webp", "WEBP", quality=78)
    if name.endswith("-1"): im.resize((720, 900)).save(f"{out}/{name}.jpg", "JPEG", quality=82)
print("ok")
