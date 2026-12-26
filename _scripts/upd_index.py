# -*- coding: utf-8 -*-
import io
p = r'C:\Users\Iam\legion_extracted\gallery\index.html'
s = io.open(p, encoding='utf-8').read()
add = ('<div class="card" style="padding:16px;cursor:default"><a href="unified.html" style="font-size:15px">'
       '<b>ЕДИНЫЙ АТЛАС: карта + округа + локации + помещения</b></a><br>'
       '<span style="font-size:12px;color:#888">интерактивная карта m1 (зум/панорама), клик по округу — обзор/миникарта/выходы/логова/стаи, панели таверны/шахты/арены/города</span></div>'
       '<div class="card" style="padding:16px;cursor:default"><a href="monsters_anim.html" style="font-size:15px">'
       '<b>Монстры: анимации</b></a><br>'
       '<span style="font-size:12px;color:#888">133 монстра, 606 кадров из sprite-листов, fps-регулятор 2–16, гиф/вебп в ../anim/</span></div>')
marker = '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">'
assert marker in s
s = s.replace(marker, marker + add)
nav_add = ('<a href="unified.html">unified.html</a> — единый атлас (карта+округа+помещения)<br>'
           '<a href="monsters_anim.html">monsters_anim.html</a> — анимации монстров<br>'
           '<a href="../anim/">../anim/</a> — кадры PNG + анимированные GIF/WebP (133 монстра)<br>')
s = s.replace('<a href="../PROJECT_INFO.md">', nav_add + '<a href="../PROJECT_INFO.md">')
io.open(p, 'w', encoding='utf-8').write(s)
print('index updated, size', len(s))