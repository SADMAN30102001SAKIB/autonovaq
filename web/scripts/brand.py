import sys
from PIL import Image, ImageDraw, ImageFont
src = Image.open(sys.argv[1]).convert("RGBA")
# make pure white with original alpha, trim
a = src.split()[3]
bbox = a.getbbox()
mark = Image.new("RGBA", src.size, (255,255,255,0))
mark.putalpha(a)
white = Image.new("RGBA", src.size, (255,255,255,255)); white.putalpha(a)
mark = white.crop(bbox)
w,h = mark.size
print("mark", w, h)
def fit(img, size):
    s = size / max(img.size)
    return img.resize((max(1,round(img.size[0]*s)), max(1,round(img.size[1]*s))), Image.LANCZOS)
for px in (96, 256, 720):
    fit(mark, px).save(f"public/brand/mark-{px}.png", optimize=True)
fit(mark, 720).save("public/brand/mark-720.webp", quality=90, method=6)
def tile(size, pad=0.18, radius=0.22, bg=(0,0,0,255)):
    t = Image.new("RGBA", (size,size), (0,0,0,0))
    d = ImageDraw.Draw(t)
    d.rounded_rectangle([0,0,size-1,size-1], radius=int(size*radius), fill=bg)
    m = fit(mark, int(size*(1-2*pad)))
    t.alpha_composite(m, ((size-m.size[0])//2, (size-m.size[1])//2 + int(size*0.01)))
    return t
tile(512).save("app/icon.png", optimize=True)
tile(180, radius=0).convert("RGB").save("app/apple-icon.png", optimize=True)
ico = tile(256, pad=0.12, radius=0.2)
ico.save("app/favicon.ico", sizes=[(16,16),(32,32),(48,48),(64,64)])
# OG image
W,H = 1200,630
og = Image.new("RGB", (W,H), (0,0,0))
d = ImageDraw.Draw(og)
# scanlines behind mark
for y in range(0,H,6):
    d.line([(760,y),(1120,y)], fill=(24,24,24), width=3)
m = fit(mark, 420)
og.paste(m, (940 - m.size[0]//2, H//2 - m.size[1]//2), m)
F = "node_modules/geist/dist/fonts/geist-sans/"
M = "node_modules/geist/dist/fonts/geist-mono/"
f1 = ImageFont.truetype(F+"Geist-SemiBold.ttf", 68)
f2 = ImageFont.truetype(F+"Geist-Regular.ttf", 30)
f3 = ImageFont.truetype(M+"GeistMono-Medium.ttf", 22)
d.text((80,96), "AUTONOVAQ", font=f3, fill=(200,232,120))
d.text((80,170), "Your whole business,", font=f1, fill=(255,255,255))
d.text((80,250), "on one AI platform", font=f1, fill=(155,155,155))
d.text((80,360), "Store, inventory, couriers, ads, accounting,", font=f2, fill=(170,170,170))
d.text((80,402), "HRM, CRM and AI replies on Cloudflare's edge.", font=f2, fill=(170,170,170))
d.text((80,520), "autonovaq.com", font=f3, fill=(120,120,120))
og.save("public/og.png", optimize=True)
