import sys
from grade import *
for n in sys.argv[1:]:
    a = np.load(f'r/{n}.npy'); im = cut(a); bg = Image.new('RGBA', im.size, (13, 24, 38, 255)); bg.alpha_composite(im); bg.convert('RGB').save(f'r/{n}.png')
