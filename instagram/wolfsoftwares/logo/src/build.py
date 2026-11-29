# Gera logo.html e lockup-pronto.html a partir dos templates + wolf-symbol.json
import json,os
d=os.path.dirname(os.path.abspath(__file__))
sym=open(f'{d}/wolf-symbol.json').read()
for src,dst in [('logo.template.html','logo.html'),('lockup.template.html','lockup-pronto.html')]:
    open(f'{d}/{dst}','w').write(open(f'{d}/{src}').read().replace('__SYM__',sym))
