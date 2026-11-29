"""Gera páginas HTML estáticas de estudo de caso a partir de conteudo.js.
Requer Python 3 e Node.js. Atualiza páginas ao editar o conteúdo.
"""
from pathlib import Path
from html import escape
import json, subprocess
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'projetos'; OUT.mkdir(parents=True,exist_ok=True)
command="global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(global.window.PORTFOLIO));"
DATA=json.loads(subprocess.check_output(['node','-e',command,str(ROOT/'conteudo.js')],text=True))
def e(x):return escape(str(x or ''),quote=True)
def block(title,text):
 return f'<section class="case-main-block"><h2>{e(title)}</h2><p>{e(text)}</p></section>' if text else ''

for project in DATA['projetos']:
 id=project['id']; details=DATA['estudosDeCaso'].get(id,{}) ; adv=DATA.get('estudosDeCasoAvancados',{}).get(id,{})
 sections=''.join([block('Contexto e desafio',details.get('desafio')),block('Abordagem técnica',details.get('abordagem')),block('O meu contributo', details.get('contributoDetalhado') or project.get('contributo')),block('Estado e resultados',adv.get('resultado') or details.get('estadoDetalhado'))])
 stages=''.join('<li><strong>'+e(x['nome'])+'</strong><span>'+e(x['detalhe'])+'</span></li>' for x in adv.get('etapas',[]))
 evidences=adv.get('evidencias',[])
 evidence=''.join('<figure class="case-evidence'+(' case-evidence--portrait' if x.get('formato')=='retrato' else '')+'">'
  +'<a class="case-image-link" href="../'+e(x['imagemExemplo'])+'" target="_blank" rel="noopener noreferrer" aria-label="Abrir imagem original: '+e(x['titulo'])+'">'
  +'<img src="../'+e(x['imagemExemplo'])+'" alt="'+e(x.get('alt') or x['titulo'])+'" loading="lazy" width="1080" height="600"></a>'
  +'<figcaption><strong>'+e(x['titulo'])+'</strong><span>'+e(x['legenda'])+'</span><a class="case-view-original" href="../'+e(x['imagemExemplo'])+'" target="_blank" rel="noopener noreferrer">Ver imagem completa ↗</a></figcaption></figure>' for x in evidences)
 evidence_heading=adv.get('evidenceHeading','Referências visuais do projeto')
 any_real=any(x.get('real') for x in evidences)
 evidence_intro=adv.get('evidenceIntro') or (
   'Esta secção reúne capturas, figuras e materiais do projeto que ajudam a contextualizar a solução apresentada.' if any_real
   else 'Estas representações foram incluídas para ilustrar conceitos técnicos e o estado atual do projeto. Não correspondem necessariamente a capturas da aplicação final.'
 )
 code=('<section class="case-code-block"><div class="case-code-head"><h2>'+e(adv['codigoExemploTitulo'])+'</h2><span>EXEMPLO DIDÁTICO · NÃO EXECUTADO NESTE PORTFÓLIO</span></div><pre><code>'+e(adv['codigoExemplo'].replace('\\n','\n'))+'</code></pre></section>' if adv.get('codigoExemplo') else '')
 skills=''.join('<span>'+e(x)+'</span>' for x in project.get('tecnologias',[]))
 # Ligações para repositórios verificáveis. A nota sobre ULSBA evita atribuir autoria individual de código da equipa.
 repo_url=str(project.get('link') or '').strip()
 if repo_url.startswith('https://github.com/'):
  repo_label='GitHub'
  github_svg='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-1.91c-3.1.68-3.76-1.31-3.76-1.31-.51-1.29-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.43 2.66 3.2 1.9.1-.73.39-1.23.71-1.51-2.48-.28-5.09-1.24-5.09-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.5 10.5 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.54.23 2.68.12 2.96.72.78 1.14 1.78 1.14 3 0 4.27-2.61 5.22-5.1 5.49.4.36.75 1.04.75 2.09v3.11c0 .3.2.65.76.54A11.1 11.1 0 0 0 12 .9Z"/></svg>'
  ext='<a class="case-github-button" href="'+e(repo_url)+'" target="_blank" rel="noopener noreferrer" aria-label="Abrir repositório GitHub: '+e(project['titulo'])+'">'+github_svg+'<span>'+e(repo_label)+'</span><span class="case-github-arrow" aria-hidden="true">↗</span></a>'
  if id=='ulsba':
   ext+='<p class="case-repository-context">Repositório partilhado da equipa do projeto.</p>'
 elif id=='sustentabilidade':
  ext='<p class="case-repository-context case-repository-unavailable">Repositório não disponível para este projeto de estágio.</p>'
 else:
  ext=''
 description=project.get('descricao','')
 html=f'''<!doctype html>
<html lang="pt-PT"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="{e(description[:155])}"><meta name="theme-color" content="#f7f8fa">
<meta property="og:type" content="article"><meta property="og:title" content="{e(project['titulo'])} · Beatriz Caixeiro"><meta property="og:description" content="{e(description[:155])}">
<title>{e(project['titulo'])} · Beatriz Caixeiro</title>
<link rel="icon" type="image/svg+xml" href="../assets/favicon.svg"><link rel="stylesheet" href="../styles.css"><script src="../conteudo.js" defer></script><script src="../site.js" defer></script>
</head><body class="project-page case-static">
<a class="skip-link" href="#conteudo">Saltar para o conteúdo</a>
<header class="site-header"><div class="container nav-inner"><a class="wordmark" href="../index.html">BC<span class="wordmark-dot">.</span><span class="wordmark-label">/ PORTFÓLIO</span></a>
<nav class="desktop-nav" aria-label="Navegação principal"><a href="../index.html#sobre">Sobre</a><a href="../index.html#projetos" aria-current="page">Projetos</a><a href="../index.html#experiencia">Experiência</a><a href="../index.html#competencias">Competências</a><a href="../cv.html">CV</a></nav>
<div class="nav-actions"><button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Ativar modo escuro">◐</button><a class="nav-contact" href="../index.html#contacto">Contactos ↗</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav" aria-label="Abrir menu"><span></span><span></span></button></div></div>
<nav class="mobile-nav" id="mobile-nav" aria-label="Navegação móvel" hidden><a href="../index.html#sobre">Sobre</a><a href="../index.html#projetos">Projetos</a><a href="../index.html#experiencia">Experiência</a><a href="../index.html#competencias">Competências</a><a href="../cv.html">CV</a><a href="../index.html#contacto">Contactos</a></nav></header>
<main id="conteudo"><div class="container case-main">
<nav class="case-back" aria-label="Navegação do projeto"><a href="../index.html#projetos">← Voltar aos projetos</a></nav>
<div class="case-hero"><div><span class="case-kicker">ESTUDO DE CASO / {e(details.get('categoriaVisual',project['tipo']))}</span><h1>{e(project['titulo'])}</h1><p>{e(description)}</p></div><div><span class="case-hero-status">{e(project.get('estado'))}</span></div></div>
<div class="case-facts"><div><div class="case-fact-label">TIPO</div><div class="case-fact-value">{e(project['tipo'])}</div></div><div><div class="case-fact-label">CONTEXTO</div><div class="case-fact-value">{e(project['subtitulo'])}</div></div><div><div class="case-fact-label">ESTADO</div><div class="case-fact-value">{e(project['estado'])}</div></div><div><div class="case-fact-label">CONTRIBUTO</div><div class="case-fact-value">{e(adv.get('papel'))}</div></div></div>
<div class="case-content-grid"><aside class="case-side"><h2>Áreas e tecnologias</h2><p>Stack do projeto. O contributo individual está identificado nas secções seguintes.</p><div class="case-tags">{skills}</div>{ext}</aside><div class="case-content-main">{sections}
<section class="case-steps"><h2>Etapas e componentes</h2><ol>{stages}</ol></section>
</div></div>
<section class="case-proof" aria-labelledby="evidence-heading"><div class="case-proof-heading"><span class="section-number">REFERÊNCIAS VISUAIS</span><h2 id="evidence-heading">{e(evidence_heading)}</h2><p>{e(evidence_intro)}</p></div><div class="case-evidence-grid">{evidence}</div></section>
{code}
<section class="case-learning"><div><span class="section-number">APRENDIZAGEM</span><h2>O que este projeto acrescentou ao meu percurso</h2><p>{e(adv.get('aprendizagem',''))}</p></div><div><span class="section-number">NOTA DE CONTEXTO</span><p>{e(details.get('nota',''))}</p></div></section>
<div class="case-next"><a class="button button-ghost" href="../index.html#projetos">← Todos os projetos</a><a class="button button-primary" href="../cv.html">Consultar CV ↗</a></div>
</div></main><footer class="site-footer"><div class="container footer-inner"><div class="footer-sign">BC<span>.</span></div><p>© 2026 Beatriz Caixeiro · Portefólio profissional</p><a href="../index.html">Voltar à página inicial ↑</a></div></footer>
</body></html>'''
 (OUT/f'{id}.html').write_text(html,encoding='utf-8')
 print('Gerada página:',f'projetos/{id}.html')
