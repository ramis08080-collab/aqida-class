#!/usr/bin/env python3
"""Собирает автономный демо-файл: index.html + app.js + content/*.json в одном HTML."""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'aqida_demo.html')

html = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read()
js = open(os.path.join(ROOT, 'app.js'), encoding='utf8').read()
idx = json.load(open(os.path.join(ROOT, 'content/index.json'), encoding='utf8'))
parts = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'content/part*.json'))):
    d = json.load(open(f, encoding='utf8'))
    parts['content/' + os.path.basename(f)] = d

consts = ('const INLINE_INDEX = ' + json.dumps(idx, ensure_ascii=False) + ';\n'
          'const INLINE_PARTS = ' + json.dumps(parts, ensure_ascii=False) + ';\n')
js = js.replace('async function loadLevel', consts + 'async function loadLevel', 1)
js = js.replace(
    "const r = await fetch(L.file + '?v=' + VER); if (!r.ok) throw new Error('Не удалось загрузить уровень'); D.content[n] = await r.json();",
    "const r = INLINE_PARTS[L.file]; if (!r) throw new Error('Не удалось загрузить уровень'); D.content[n] = JSON.parse(JSON.stringify(r));", 1)
js = js.replace("await (await fetch('content/index.json?v=' + VER)).json()", 'INLINE_INDEX', 1)
js = re.sub(r"const DEMO = [^;]+;", 'const DEMO = true;', js, count=1)
assert "fetch('content/" not in js and 'fetch(L.file' not in js, 'fetch остался'
js = js.replace('</script>', '<\\/script>')

html2, n = re.subn(r'<script[^>]*src="app\.js[^"]*"[^>]*></script>',
                   lambda m: '<script>\n' + js + '\n</script>', html)
assert n == 1, 'тег app.js не найден'
html2 = re.sub(r'<link[^>]*rel="manifest"[^>]*>', '', html2)
open(out, 'w', encoding='utf8').write(html2)
print('Written', out, len(html2))
