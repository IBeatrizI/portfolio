"""Produz SVGs DEMONSTRATIVOS; não são capturas dos projetos originais."""
from pathlib import Path
from xml.sax.saxutils import escape
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'assets'/'evidencias'; OUT.mkdir(parents=True,exist_ok=True)
NAVY='#172033'; TEAL='#176b78'; PALE='#dbece9'; MUTED='#6f8090'
def t(x,y,text,size=18,color=NAVY,weight=500,anchor='start'):
 return f'<text x="{x}" y="{y}" font-family="Arial,Helvetica,sans-serif" font-weight="{weight}" font-size="{size}" fill="{color}" text-anchor="{anchor}">{escape(text)}</text>'
def rect(x,y,w,h,fill='#fff',r=0,stroke='none',sw=1):
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def line(x1,y1,x2,y2,color='#d4e2e6',width=1,dash=''):
 return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{width}" '+ (f'stroke-dasharray="{dash}"' if dash else '') + '/>'
def header(title,tag):
 return rect(0,0,1080,600,'#e7eff2')+rect(26,24,1028,552,'#fff',18)+rect(26,24,1028,72,'#172033',18)+rect(26,73,1028,23,'#172033')+t(56,67,title,25,'#fff',750)+rect(802,43,227,31,'#c7e5df',16)+t(915,63,tag,12,TEAL,700,'middle')
def write(name,body):
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="600" viewBox="0 0 1080 600" role="img" aria-label="Representação demonstrativa, não captura real"><title>Exemplo ilustrativo — não representa imagem real do projeto</title>{body}</svg>'
 (OUT/name).write_text(svg,encoding='utf-8')
# Sustainability dashboard: clearly fake values
s=header('Painel de indicadores de sustentabilidade','DADOS FICTÍCIOS')
s+=rect(50,117,206,431,'#f3f7f9',12)
for i,(a,sel) in enumerate([('Visão geral',True),('Indicadores',False),('Evolução',False),('Comparação',False)]):
 y=158+i*58;s+=rect(62,y-26,182,45,PALE if sel else '#f3f7f9',9)+t(84,y+3,a,17,TEAL if sel else '#5e7184',650 if sel else 500)
s+=t(286,153,'Exploração de indicadores',28,NAVY,750)+t(286,179,'Exemplo ilustrativo da apresentação de dados de sustentabilidade',15,MUTED)
for i,(label,val) in enumerate([('Índice A','74'),('Índice B','62'),('Variação','+8%')]):
 x=288+i*247;s+=rect(x,207,225,96,'#f5f8f9',11, '#e0e8ec')+t(x+17,239,label,14,MUTED)+t(x+17,284,val,35,TEAL,800)
s+=rect(288,329,718,205,'#fff',12,'#dce5e9')+t(310,363,'Evolução dos indicadores · exemplo',19,NAVY,700)
for i in range(4):s+=line(320,396+i*36,979,396+i*36,'#e7eef0')
for i,h in enumerate([46,76,91,68,118,95,133,111]):
 x=340+i*79;s+=rect(x,526-h,44,h,['#62b5ae','#176b78'][i%2],5)+t(x+21,549,str(2017+i),12,MUTED,500,'middle')
write('sustentabilidade-exemplo.svg',s)
# GIS sample
s=header('Planeamento geográfico de visitas','SIMULAÇÃO · DADOS FICTÍCIOS')
s+=rect(49,114,280,437,'#f4f8f9',12)+t(73,157,'Visitas do dia',22,NAVY,750)
for i,(id_,label,kind) in enumerate([('A-01','Utente exemplo 01','A'),('B-02','Utente exemplo 02','B'),('C-03','Utente exemplo 03','C'),('B-04','Utente exemplo 04','B')]):
 y=181+i*84;s+=rect(64,y,249,73,'#fff',9,'#e2eaee')+rect(79,y+14,30,24,['#f8d9d2','#f6e7c9','#d4ece4'][['A','B','C'].index(kind)],5)+t(94,y+32,kind,15,NAVY,750,'middle')+t(119,y+31,label,15,NAVY,650)+t(119,y+54,'Visita / '+id_,12,MUTED)
s+=rect(348,114,677,437,'#edf3ee',13)
for i in range(9):s+=line(370+i*80,124,370+i*80,541,'#d4e2d9')
for j in range(6):s+=line(349,140+j*75,1024,140+j*75,'#d4e2d9')
s+='<path d="M 369 483 Q 489 433 550 470 T 707 380 T 960 419" fill="none" stroke="#a5c6d0" stroke-width="18" opacity=".7"/>'
s+='<path d="M 371 256 Q 445 190 574 278 T 846 190 T 1010 252" fill="none" stroke="#c5d6bb" stroke-width="13" opacity=".7"/>'
s+='<path d="M 493 446 L 625 328 L 791 232 L 892 390" fill="none" stroke="#176b78" stroke-width="5" stroke-dasharray="12 10"/>'
for i,(x,y,kind) in enumerate([(493,446,'1'),(625,328,'2'),(791,232,'3'),(892,390,'4')]):
 s+=f'<circle cx="{x}" cy="{y}" r="19" fill="#176b78" stroke="#fff" stroke-width="4"/>'+t(x,y+6,kind,18,'#fff',700,'middle')
s+=rect(699,493,305,35,'#fff',17)+t(851,516,'Pontos e percurso ilustrativos',13,TEAL,650,'middle')
write('ulsba-exemplo.svg',s)
# movies side by side
s=header('MoviesApp · duas plataformas','INTERFACES ILUSTRATIVAS')
s+=rect(51,123,669,416,'#f2f5f8',14,'#dfe6ed')+rect(66,141,639,52,NAVY,9)+t(88,174,'MOVIES / WEB',20,'#fff',800)+t(536,174,'Catálogo   Favoritos',14,'#cde3e1')+t(78,229,'Explorar filmes',25,NAVY,800)
for i,name in enumerate(['Filme A','Filme B','Filme C']):
 x=79+207*i;s+=rect(x,248,185,245,['#2e5064','#60867b','#806a75'][i],12)+rect(x+9,257,167,147,['#8ca9b7','#9ab6a4','#bf9ea3'][i],7)+t(x+14,439,name,17,'#fff',700)+t(x+14,466,'Ficha ilustrativa',12,'#e2eded')
s+=rect(769,117,253,436,NAVY,31)+rect(783,144,225,382,'#f6f8f9',19)+rect(859,126,71,8,'#5a6b78',4)+t(797,180,'MOVIES',18,TEAL,800)+t(797,213,'A descobrir',18,NAVY,700)
for i,name in enumerate(['Filme A','Filme B','Filme C']):
 y=241+i*81;s+=rect(796,y,59,64,['#7b98a6','#9db4a6','#ad8e92'][i],7)+t(864,y+23,name,15,NAVY,700)+t(864,y+42,'Detalhes',11,MUTED)
write('moviesapp-exemplo.svg',s)
# attendance
s=header('Gestão de Presenças · ecrã conceptual','WIREFRAME ILUSTRATIVO')
s+=rect(52,119,210,432,'#eff4f7',14)
for i,name in enumerate(['Painel', 'Aulas', 'Presenças', 'Pautas', 'Relatórios']):
 y=162+i*69;s+=rect(66,y-24,179,47,PALE if name=='Presenças' else '#eff4f7',8)+t(84,y+6,name,17,TEAL if name=='Presenças' else MUTED,700 if name=='Presenças' else 500)
s+=t(290,157,'Registo de assiduidade',26,NAVY,800)+t(290,185,'Sessão demonstrativa · 9 de novembro · 10:00',14,MUTED)
s+=rect(285,210,719,53,'#f5f8fa',8)+t(312,242,'Estudante',15,NAVY,700)+t(754,242,'Presente',15,NAVY,700)+t(888,242,'Falta',15,NAVY,700)
for i in range(4):
 y=270+i*61;s+=rect(285,y,719,59,'#fff',5,'#e5ebee')+t(313,y+36,'Estudante de exemplo '+str(i+1),16,NAVY,600)
 for j,x in enumerate([782,916]):
  active=(j==0 and i<3) or (j==1 and i==3)
  s+=f'<circle cx="{x}" cy="{y+29}" r="11" fill="{TEAL if active else "#fff"}" stroke="{TEAL if active else "#9daebc"}" stroke-width="2"/>'
s+=rect(845,520,158,29,'#dcefeb',14)+t(924,539,'Gravar (exemplo)',13,TEAL,700,'middle')
write('presencas-exemplo.svg',s)
# architecture diagram 
def arch(name,title,subtitle,blocks):
 s=header(title,'ESQUEMA ILUSTRATIVO')+t(57,141,subtitle,17,MUTED)
 for i,(name2,role,sub) in enumerate(blocks):
  x=56+i*257;s+=rect(x,198,227,182,'#f4f8f9',14,'#d7e5e6')+rect(x+17,218,193,54,PALE,10)+t(x+113,252,name2,19,TEAL,800,'middle')+t(x+113,307,role,16,NAVY,700,'middle')+t(x+113,340,sub,12,MUTED,500,'middle')
  if i<len(blocks)-1:s+=t(x+241,307,'→',27,TEAL,800,'middle')
 s+=rect(57,422,964,81,'#edf6f3',11)+t(82,453,'NOTA',13,TEAL,800)+t(82,481,'Ligação simplificada entre componentes; não é diagrama de implantação nem prova de implementação.',14,NAVY)
 write(name,s)
arch('sustentabilidade-arquitetura.svg','Arquitetura · projeto de estágio','Componentes principais descritos no relatório', [('React','Interface','Gráficos e navegação'),('Spring Boot','Back-end','Serviços Java'),('PostgreSQL','Dados','Armazenamento'),('Docker','Ambiente','Docker Compose')])
arch('ulsba-arquitetura.svg','Plataforma de visitas · stack prevista','Arquitetura de referência, projeto em desenvolvimento', [('React','Front-end','TypeScript'),('FastAPI','API','Python'),('PostgreSQL','Dados/GIS','Extensão PostGIS'),('Leaflet','Cartografia','OpenStreetMap')])
print('created',len(list(OUT.glob('*.svg'))),'files:',[p.name for p in OUT.glob('*.svg')])
