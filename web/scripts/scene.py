"""Generates tileable cloud textures for the hero scene (spectral noise, periodic in x)."""
import numpy as np
from PIL import Image

def spectral_noise(h, w, beta, seed):
    rng = np.random.default_rng(seed)
    fy = np.fft.fftfreq(h)[:, None]
    fx = np.fft.fftfreq(w)[None, :]
    f = np.sqrt((fx * 2.4) ** 2 + fy**2)
    f[0, 0] = 1
    amp = 1 / f**beta
    phase = rng.uniform(0, 2 * np.pi, (h, w))
    n = np.real(np.fft.ifft2(amp * np.exp(1j * phase)))
    n = (n - n.min()) / (n.max() - n.min())
    return n

def clouds(path, seed, w=1280, h=400, cover=0.52, soft=0.22, band=(0.25, 0.95)):
    n = spectral_noise(h, w, 1.85, seed)
    # vertical envelope: clouds concentrated in a band
    y = np.linspace(0, 1, h)[:, None]
    env = np.clip((y - band[0]) / 0.2, 0, 1) * np.clip((band[1] - y) / 0.25, 0, 1)
    d = np.clip((n - (1 - cover)) / soft, 0, 1) * env
    a = (d**1.2 * 225).astype(np.uint8)
    # warm lit-from-below colouring: darker tops, glowing bottoms
    light = np.clip(0.25 + 0.55 * y + 0.9 * (n - 0.55), 0, 1)
    r = (60 + 170 * light).clip(0, 255)
    g = (44 + 110 * light).clip(0, 255)
    b = (40 + 85 * light).clip(0, 255)
    img = np.dstack([np.broadcast_to(c, (h, w)) for c in (r, g, b)] + [a]).astype(np.uint8)
    Image.fromarray(img, "RGBA").save(path, quality=62, method=6)

clouds("public/scene/clouds-back.webp", 7, cover=0.58, band=(0.15, 0.85))
clouds("public/scene/clouds-front.webp", 21, cover=0.45, soft=0.18, band=(0.35, 1.0))
print("ok")
