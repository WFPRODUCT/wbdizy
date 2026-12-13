# Builds public/works from the original product cards (3:4, mostly 1200x1600):
#   -lg  full card, long side up to 1600 (lightbox)
#   ''   400x533 and -md 240x320: the whole 3:4 card (portfolio grid, phone feed, articles)
#   -sm  96x96 square from the top (hero capsule, avatar stacks)
# Duplicates in the folder (same card saved twice) are left out of the list.
# Usage: python scripts/wb-works.py "<folder with originals>"
import sys, os
from PIL import Image
src = sys.argv[1]
# index in the sorted folder listing -> (slug, name); order here is the order on the site
W = [
 (25, 'naushniki', 'Наушники'), (15, 'toster', 'Тостер'),
 (18, 'ekshn-kamera', 'Экшн-камера'), (26, 'mel', 'Мел'),
 (14, 'domik', 'Домик'), (29, 'shokolad', 'Шоколад'),
 (6, 'mylo', 'Мыло'), (16, 'chaynik', 'Чайник'),
 (0, 'tonometr', 'Тонометр'), (12, 'derzhatel', 'Держатель'),
 (22, 'organayzer', 'Органайзер'), (5, 'otbelivanie', 'Отбеливание'),
 (40, 'svecha', 'Свеча'), (33, 'saundbar', 'Саундбар'),
 (21, 'sekator', 'Секатор'), (11, 'tabletnitsa', 'Таблетница'),
 (36, 'avtoparfyum', 'Автопарфюм'), (32, 'myach', 'Мяч'),
 (3, 'zaryadka', 'Зарядка'), (41, 'krem', 'Крем'),
 (10, 'pylesos', 'Пылесос'), (37, 'sponzh', 'Спонж'),
 (1, 'garnitura', 'Гарнитура'), (35, 'hlebtsy', 'Хлебцы'),
 (24, 'kamera-osmo', 'Камера Osmo'), (17, 'penka', 'Пенка'),
 (19, 'manikyur', 'Маникюр'), (31, 'robozaryadnik', 'Робозарядник'),
 (2, 'shampun', 'Шампунь'), (28, 'termokruzhka', 'Термокружка'),
 (30, 'ovoshcherezka', 'Овощерезка'), (9, 'syvorotka', 'Сыворотка'),
 (39, 'mikrofon', 'Микрофон'), (7, 'noski', 'Носки'),
 (27, 'moshchnyy-pylesos', 'Мощный пылесос'), (4, 'zooshampun', 'Зоошампунь'),
 (13, 'konteyner', 'Контейнер'), (34, 'uhod-za-litsom', 'Уход за лицом'),
]
files = sorted(os.listdir(src))
out = 'public/works'
for f in os.listdir(out): os.remove(os.path.join(out, f))
def fit34(im, w):
  # crop to exactly 3:4 (a few originals are a pixel off) and resize
  iw, ih = im.size
  if iw * 4 > ih * 3: nw = ih * 3 // 4; im = im.crop(((iw - nw) // 2, 0, (iw - nw) // 2 + nw, ih))
  else: nh = iw * 4 // 3; im = im.crop((0, 0, iw, nh))
  return im.resize((w, w * 4 // 3), Image.LANCZOS)
for i, slug, name in W:
  im = Image.open(os.path.join(src, files[i])).convert('RGB')
  lg = im.copy(); lg.thumbnail((1600, 1600), Image.LANCZOS)
  lg.save(f'{out}/{slug}-lg.webp', quality=82, method=6)
  fit34(im, 400).save(f'{out}/{slug}.webp', quality=80, method=6)
  fit34(im, 240).save(f'{out}/{slug}-md.webp', quality=78, method=6)
  w, h = im.size
  im.crop((0, 0, w, w)).resize((96, 96), Image.LANCZOS).save(f'{out}/{slug}-sm.webp', quality=78, method=6)
print(len(W), 'works')
