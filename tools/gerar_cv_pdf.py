"""Exporta os dois CVs para PDF a partir dos dados de conteudo.js.
Requer: Python 3, Node.js e weasyprint (`pip install weasyprint`).
"""
from __future__ import annotations
from html import escape
import json
from pathlib import Path
import re
import subprocess
from weasyprint import HTML
ROOT=Path(__file__).resolve().parent.parent
DATA=json.loads(subprocess.check_output(['node','-e','global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(global.window.PORTFOLIO));',str(ROOT/'conteudo.js')],text=True))
def e(v):return escape(str(v or ''))
def entry(i,project=False):
 d=i.get('cvDescricao') or i.get('descricao') or i.get('contributo') or ''
 t=i.get('cvTecnologias') or i.get('tecnologias') or []
 return '<article class="cv-entry"><h3>'+e(i.get('titulo'))+'</h3><p class="cv-entry-sub">'+e(i.get('entidade') or i.get('subtitulo'))+'</p><p class="cv-entry-date">'+e(i.get('periodo') or i.get('estado'))+'</p><p class="cv-entry-description">'+e(d)+'</p>'+(('<p class="cv-entry-tech">'+e(' · '.join(t))+'</p>') if t and project else '')+'</article>'
contacts=DATA['contactos'];demo=contacts.get('exemplosParaSubstituir') is True
contact_str=[e(contacts.get('localizacaoPublica') or DATA.get('localizacao'))]
if contacts.get('email'):contact_str.append(e(contacts['email']) if demo else '<a href="mailto:'+e(contacts['email'])+'">'+e(contacts['email'])+'</a>')
for k,n in [('github','GitHub'),('linkedin','LinkedIn')]:
 if contacts.get(k):
  display=('github.com/'+contacts[k].split('github.com/')[-1].strip('/') if k=='github' and 'github.com/' in contacts[k] else n)
  contact_str.append(e(n+' (exemplo)') if demo else '<a href="'+e(contacts[k])+'">'+e(display)+'</a>')
# No CV ATS, mostrar URLs explícitos facilita a leitura por recrutadores e sistemas automáticos.
contact_str_ats=[e(contacts.get('localizacaoPublica') or DATA.get('localizacao'))]
for k in ('email','github','linkedin'):
 if contacts.get(k):
  value=e(contacts[k]);href=('mailto:'+value if k=='email' else value)
  contact_str_ats.append('<a href="'+href+'">'+value+'</a>')
projects=sorted([p for p in DATA['projetos'] if p.get('mostrarNoCV') is not False],key=lambda p:0 if p['id']=='ulsba' else 1)
languages=[': '.join((x.get('nome',''),x.get('nivel',''))).strip(': ') if isinstance(x,dict) else str(x) for x in (DATA.get('idiomas') or ['Português'])]
subs={
 'cv-nome':e(DATA['nome']),
 'cv-funcao':e(DATA['funcao']+' · '+DATA['instituicao']),
 'cv-perfil':e(DATA['cvPerfil']),
 'cv-contactos':''.join('<span>'+v+'</span>' for v in contact_str),
 'cv-experiencia':''.join(entry(x) for x in DATA['experiencias']),
 'cv-formacao':''.join(entry(x) for x in DATA['formacao']),
 'cv-projetos':''.join(entry(x,True) for x in projects),
 'cv-competencias':''.join('<div class="cv-skill-item"><strong>'+e(x['titulo'])+'</strong><p>'+e(' · '.join(x['itens']))+'</p></div>' for x in DATA['competencias']),
 'cv-interesses':''.join('<li>'+e(x)+'</li>' for x in DATA['interesses']),
 'cv-idiomas':''.join('<p>'+e(x)+'</p>' for x in languages),
 'cv-transversais':''.join('<li>'+e(x)+'</li>' for x in DATA['competenciasTransversais']),
}
html=(ROOT/'cv.html').read_text(encoding='utf-8')
for id,value in subs.items():
 pattern=re.compile(r'(<(?P<tag>[a-z0-9]+)\b[^>]*\bid="'+re.escape(id)+r'"[^>]*>).*?(</(?P=tag)>)',re.DOTALL)
 html,n=pattern.subn(lambda m:m.group(1)+value+m.group(3),html,count=1)
 if n!=1:raise RuntimeError('Não encontrado: '+id)
if demo:html=html.replace('id="cv-exemplos" class="cv-example-label" hidden','id="cv-exemplos" class="cv-example-label"')
OUT=ROOT/'assets'/'cv-beatriz-caixeiro.pdf'
HTML(string=html,base_url=str(ROOT/'cv.html')).write_pdf(str(OUT))
print('CV duas colunas:',OUT)

# Alternativa de uma coluna, sem tabelas nem elementos gráficos, adequada a ATS.
ats_css='''
@page{size:A4;margin:12mm 17mm}
html,body{margin:0;padding:0;color:#172033;font:9.4pt/1.32 Arial,Helvetica,sans-serif}
h1{font-size:20pt;letter-spacing:-.6pt;margin:0 0 4pt}
.headline{margin:0 0 6pt;color:#536376;font-size:10pt}
.contacts{font-size:9pt;color:#475569;margin:0 0 6pt}
.contacts a{color:inherit;text-decoration:none}
.note{font-size:8pt;color:#a05b22;margin:0 0 6pt}
h2{font-size:10pt;color:#176b78;border-bottom:1px solid #d7e5e6;padding:0 0 3pt;margin:9pt 0 6pt;text-transform:uppercase;letter-spacing:.4pt}
.entry{margin:0 0 6pt;break-inside:avoid}
.entry h3{font-size:9.6pt;margin:0}
.entry .sub{font-size:8.8pt;color:#176b78;margin:1pt 0}
.entry .small{font-size:8.3pt;color:#52637a;margin:1pt 0 2pt}
.entry p{margin:0}
.main{margin-bottom:5pt}
.footer{font-size:8.6pt;line-height:1.4}
'''
def ats_entry(i,pr=False):
 title=e(i.get('titulo'));sub=e(i.get('entidade') or i.get('subtitulo'));period=e(i.get('periodo') or i.get('estado'));desc=e(i.get('cvDescricao') or i.get('descricao') or i.get('contributo')); tech=' · '.join(i.get('cvTecnologias') or []) if pr else ''
 return f'<div class="entry"><h3>{title}</h3><p class="sub">{sub}</p><p class="small">{period}</p><p>{desc}</p>'+('<p class="small">'+e(tech)+'</p>' if tech else '')+'</div>'
ats=f'''<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><title>CV ATS · Beatriz Caixeiro</title><style>{ats_css}</style></head><body><h1>{e(DATA['nome'])}</h1><p class="headline">{e(DATA['funcao'])} · Universidade Politécnica de Beja</p><p class="contacts">{' · '.join(contact_str_ats)}</p>{('<p class="note">CONTACTOS DE EXEMPLO — SUBSTITUIR ANTES DE PUBLICAR</p>' if demo else '')}<h2>Perfil</h2><p class="main">{e(DATA['cvPerfil'])}</p><h2>Experiência profissional</h2>{''.join(ats_entry(x) for x in DATA['experiencias'])}<h2>Formação</h2>{''.join(ats_entry(x) for x in DATA['formacao'])}<h2>Projetos académicos</h2>{''.join(ats_entry(x,True) for x in projects)}<h2>Competências técnicas</h2><p class="footer">{' · '.join(e(x['titulo'])+': '+e(', '.join(x['itens'])) for x in DATA['competencias'])}</p><h2>Competências transversais e idiomas</h2><p class="footer">{e(' · '.join(DATA['competenciasTransversais']))} | {e(' · '.join(languages))}</p></body></html>'''
(ROOT/'cv-ats.html').write_text(ats.replace('<html lang="pt-PT">','<html lang="pt-PT">'),encoding='utf-8')
ats_pdf=ROOT/'assets'/'cv-beatriz-caixeiro-ats.pdf'
HTML(string=ats,base_url=str(ROOT/'cv-ats.html')).write_pdf(str(ats_pdf))
print('CV ATS:',ats_pdf)
