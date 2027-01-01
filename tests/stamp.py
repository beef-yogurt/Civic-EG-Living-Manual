"""Writes stamp.js: a short code made from every file that shapes the car. The page uses it to know when the copy saved on a device is out of date.
python3 tests/stamp.py [folder]           writes it. Run it after changing any shape file
python3 tests/stamp.py [folder] --check   only says whether it is right"""
import hashlib, os, re, sys
A = [a for a in sys.argv[1:] if a != '--check']; app = os.path.abspath(A[0]) if A else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = re.findall(r'<script src="([a-z0-9]+\.js)"', open(os.path.join(app, 'index.html'), encoding='utf-8').read()); L = [f for f in L[:L.index('build.js') + 1] if f not in ('stamp.js', 'mycar.js', 'sounds.js')]
h = hashlib.sha256(); [h.update(open(os.path.join(app, f), 'rb').read().replace(b'\r\n', b'\n')) for f in L]; want = "const STAMP = '%s';\n" % h.hexdigest()[:12]; p = os.path.join(app, 'stamp.js'); have = open(p).read() if os.path.exists(p) else ''
if '--check' in sys.argv: print('stamp is right' if have == want else 'stamp.js is out of date: run python3 tests/stamp.py'); sys.exit(have != want)
open(p, 'w', newline='\n').write(want); print(want.strip())
