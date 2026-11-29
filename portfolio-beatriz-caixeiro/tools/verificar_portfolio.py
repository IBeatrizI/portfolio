"""Validação local, sem bibliotecas externas, de links, páginas e recursos principais."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote,urlparse
import sys
import re
ROOT=Path(__file__).resolve().parent.parent
class Links(HTMLParser):
 def __init__(self):super().__init__();self.items=[]
 def handle_starttag(self,tag,attrs):
  data=dict(attrs)
  if tag in ('a','link') and 'href' in data:self.items.append(('href',data['href']))
  if tag in ('img','script','iframe') and 'src' in data:self.items.append(('src',data['src']))
issues=[];n=0
for file in ROOT.rglob('*.html'):
 parser=Links();parser.feed(file.read_text(encoding='utf-8'))
 for key,val in parser.items:
  if not val or val.startswith(('#','data:','mailto:','tel:','javascript:')):continue
  u=urlparse(val)
  if u.scheme or u.netloc:continue
  target=(file.parent/unquote(u.path)).resolve()
  if not target.is_relative_to(ROOT.resolve()):issues.append(f'LINK FORA DO PROJETO {file}: {val}');continue
  if not target.exists():issues.append(f'FALTA {file.relative_to(ROOT)} → {val}')
  n+=1
# O conteúdo dos cartões e das galerias é gerado a partir de conteudo.js.
# Confirmar também estes recursos, porque não surgem como links nos HTML de origem.
data=(ROOT/'conteudo.js').read_text(encoding='utf-8')
for m in re.finditer(r'(?:imagemExemplo|visual):\s*[\"\']([^\"\']+)[\"\']',data):
 path=m.group(1)
 if path.startswith(('http://','https://','data:')):continue
 if not (ROOT/path).exists():issues.append(f'RECURSO DINÂMICO EM FALTA: {path}')
required=['index.html','cv.html','cv-ats.html','assets/cv-beatriz-caixeiro.pdf','assets/cv-beatriz-caixeiro-ats.pdf',*('projetos/'+x+'.html' for x in ['ulsba','sustentabilidade','moviesapp','presencas'])]
for path in required:
 if not (ROOT/path).exists():issues.append('Obrigatório em falta: '+path)
print(f'Analisados {n} links internos de ficheiros HTML.')
if issues:
 print('\n'.join(issues));sys.exit(1)
print('OK: referências e ficheiros obrigatórios existentes.')
