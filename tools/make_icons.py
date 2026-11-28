#!/usr/bin/env python3
"""Daily Lingo 앱 아이콘 생성.

듀오링고풍 밝은 그린(#58cc02) 바탕 위에 흰 말풍선 + 'Hi!' 를 얹은
2D 벡터 느낌 아이콘을 4배 슈퍼샘플링으로 그린 뒤 줄여서 PNG로 저장합니다.

사용법:  python3 tools/make_icons.py
필요 패키지: Pillow
결과:    icons/icon-180.png, icons/icon-192.png, icons/icon-512.png,
        icons/icon-1024.png (스토어/문서용)
"""
import os

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, 'icons')

S = 512          # 기준 좌표계
SS = 4           # 슈퍼샘플 배율
W = S * SS

GREEN = (88, 204, 2)
GREEN_TOP = (104, 220, 12)
GREEN_BOTTOM = (78, 182, 0)
GREEN_DEEP = (63, 145, 2)
YELLOW = (255, 200, 0)
WHITE = (255, 255, 255)

FONT_CANDIDATES = [
    '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
    '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf',
    '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
]


def load_font(size):
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    raise SystemExit('굵은 폰트를 찾지 못했습니다.')


def vertical_gradient(width, height, top, bottom):
    grad = Image.new('RGB', (1, height))
    px = grad.load()
    for y in range(height):
        t = y / max(1, height - 1)
        px[0, y] = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
    return grad.resize((width, height), Image.BILINEAR)


def scaled(box):
    return tuple(round(v * SS) for v in box)


def rounded_polygon(draw, points, radius, fill, dy=0, steps=24):
    """볼록 다각형의 모든 꼭짓점을 2차 베지어로 둥글게 깎아 채웁니다.

    radius는 숫자 하나이거나 꼭짓점마다 다른 값의 목록입니다.
    """
    import math

    pts = [(x, y) for x, y in points]
    n = len(pts)
    radii = list(radius) if isinstance(radius, (list, tuple)) else [radius] * n
    outline = []
    for i, v in enumerate(pts):
        prev_p, next_p = pts[i - 1], pts[(i + 1) % n]
        v1 = (prev_p[0] - v[0], prev_p[1] - v[1])
        v2 = (next_p[0] - v[0], next_p[1] - v[1])
        l1 = math.hypot(*v1) or 1
        l2 = math.hypot(*v2) or 1
        v1 = (v1[0] / l1, v1[1] / l1)
        v2 = (v2[0] / l2, v2[1] / l2)
        cos_a = max(-1.0, min(1.0, v1[0] * v2[0] + v1[1] * v2[1]))
        inner = math.acos(cos_a)
        r_i = radii[i]
        t = r_i / math.tan(inner / 2) if inner > 0.0001 else 0.0
        t = min(t, l1 * 0.5, l2 * 0.5)
        p1 = (v[0] + v1[0] * t, v[1] + v1[1] * t)
        p2 = (v[0] + v2[0] * t, v[1] + v2[1] * t)
        for s in range(steps + 1):
            u = s / steps
            a, b, c = (1 - u) ** 2, 2 * (1 - u) * u, u ** 2
            outline.append((a * p1[0] + b * v[0] + c * p2[0],
                            a * p1[1] + b * v[1] + c * p2[1]))
    draw.polygon([(x * SS, (y + dy) * SS) for x, y in outline], fill=fill)


def build():
    # 1) 배경: 아주 완만한 세로 그라데이션 (위 밝은 그린 → 아래 진한 그린)
    img = vertical_gradient(W, W, GREEN_TOP, GREEN_BOTTOM).convert('RGBA')

    # 말풍선: 왼쪽 아래로 이어지는 꼬리를 한 몸으로 그린 육각형
    #   (위·아래 모서리는 크게, 꼬리 끝은 작게 둥글린다)
    bubble_pts = [(78, 96), (434, 96), (434, 352), (176, 352), (92, 430), (78, 288)]
    bubble_radii = [86, 86, 86, 14, 14, 58]

    def draw_bubble(draw, color, dy=0):
        rounded_polygon(draw, bubble_pts, bubble_radii, color, dy=dy)

    # 2) 말풍선 그림자 (아래로 살짝, 진한 그린)
    shadow = Image.new('RGBA', (W, W), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    draw_bubble(sd, GREEN_DEEP + (120,), dy=11)
    shadow = shadow.filter(ImageFilter.GaussianBlur(9 * SS))
    img = Image.alpha_composite(img, shadow)

    # 3) 흰 말풍선
    bubble = Image.new('RGBA', (W, W), (0, 0, 0, 0))
    bd = ImageDraw.Draw(bubble)
    draw_bubble(bd, WHITE + (255,))
    img = Image.alpha_composite(img, bubble)

    # 4) 말풍선 안 'Hi' (그린) + '!' (옐로)
    font = load_font(184 * SS)
    hi, bang = 'Hi', '!'
    bbox_hi = font.getbbox(hi)
    bbox_bang = font.getbbox(bang)
    w_hi = bbox_hi[2] - bbox_hi[0]
    w_bang = bbox_bang[2] - bbox_bang[0]
    gap = 4 * SS
    total_w = w_hi + gap + w_bang
    top = min(bbox_hi[1], bbox_bang[1])
    bottom = max(bbox_hi[3], bbox_bang[3])
    text_h = bottom - top

    x = (W - total_w) // 2
    y = round((222 * SS) - text_h / 2) - top

    text_layer = Image.new('RGBA', (W, W), (0, 0, 0, 0))
    td = ImageDraw.Draw(text_layer)
    td.text((x - bbox_hi[0], y), hi, font=font, fill=GREEN + (255,))
    td.text((x + w_hi + gap - bbox_bang[0], y), bang, font=font, fill=YELLOW + (255,))
    img = Image.alpha_composite(img, text_layer)

    # 5) 축소 저장 (불투명 PNG)
    os.makedirs(OUT_DIR, exist_ok=True)
    flat = img.convert('RGB')
    made = []
    for size in (1024, 512, 192, 180):
        out = flat.resize((size, size), Image.LANCZOS)
        path = os.path.join(OUT_DIR, f'icon-{size}.png')
        out.save(path, 'PNG', optimize=True)
        made.append(path)
    return made


if __name__ == '__main__':
    for p in build():
        print('wrote', os.path.relpath(p, ROOT))
