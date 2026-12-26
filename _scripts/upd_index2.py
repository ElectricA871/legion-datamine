# -*- coding: utf-8 -*-
import io
p = r'C:\Users\Iam\legion_extracted\gallery\index.html'
s = io.open(p, encoding='utf-8').read()
add = ('<a href="../ui/icons.html">ui/icons.html</a> — 48 inline-SVG иконок интерфейса из кода<br>'
       '<a href="../ui/UI_INVENTORY.md">ui/UI_INVENTORY.md</a> — инвентарь всех экранов/секций/кнопок/плейсхолдеров<br>'
       '<a href="../ui/css/">ui/css/</a> — CSS-кит клиента по чанкам (364 КБ)<br>')
marker = '<a href="unified.html">unified.html</a>'
assert marker in s
s = s.replace(marker, add + marker)
io.open(p, 'w', encoding='utf-8').write(s)
print('index updated with ui links')