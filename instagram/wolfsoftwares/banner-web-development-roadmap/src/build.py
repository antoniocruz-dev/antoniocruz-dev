# Gera banner.html a partir do template + wolf-symbol.json
import os
d=os.path.dirname(os.path.abspath(__file__))
t=open(f'{d}/banner.template.html').read().replace('__SYM__',open(f'{d}/wolf-symbol.json').read()).replace('__VB__','0 0 10 10')
open(f'{d}/banner.html','w').write(t)
