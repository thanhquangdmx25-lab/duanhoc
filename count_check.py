# -*- coding: utf-8 -*-
import re
from pathlib import Path

text = Path('index (6).html').read_text(encoding='utf-8')
for name in ['fairStudents', 'fairWheelLabels']:
    m = re.search(r'const ' + name + r'\s*=\s*\[(.*?)\];', text, re.S)
    if not m:
        print(name, 'NOT FOUND')
        continue
    items = re.findall(r'"((?:[^"\\]|\\.)*)"', m.group(1))
    print(name, len(items))

m = re.search(r'const fairDifficulties\s*=\s*\[(.*?)\];', text, re.S)
print('fairDifficulties', len(re.findall(r"id:\s*'([^']+)'", m.group(1))), re.findall(r"id:\s*'([^']+)'", m.group(1)))
