(function () {
  'use strict';
  const d = window.PORTFOLIO;
  if (!d) return;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const urlValida = (v) => {try {const u = new URL(v); return ['https:', 'http:'].includes(u.protocol) ? u.href : '';} catch {return '';} };
  const setText = (s,t) => {const e=$(s); if(e) e.textContent=t;};
  const setHTML = (s,t) => {const e=$(s); if(e) e.innerHTML=t;};

  const root = document.documentElement;
  try {const saved=localStorage.getItem('bc-theme'); if(['light','dark'].includes(saved)) root.dataset.theme=saved;} catch {}
  function updateThemeLabels(){document.querySelectorAll('[data-theme-toggle]').forEach(b=>{const dark=root.dataset.theme==='dark';b.setAttribute('aria-label',dark?'Ativar modo claro':'Ativar modo escuro');b.title=dark?'Ativar modo claro':'Ativar modo escuro';});}
  document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;try{localStorage.setItem('bc-theme',next);}catch{}updateThemeLabels();}));
  updateThemeLabels();
  const toggle=$('.menu-toggle'), mobile=$('#mobile-nav');
  if(toggle&&mobile){
    const close=()=>{mobile.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menu');};
    toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';mobile.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');});
    mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobile.hidden){close();toggle.focus();}});
    document.addEventListener('click',e=>{if(!mobile.hidden&&!mobile.contains(e.target)&&!toggle.contains(e.target)) close();});
  }
  setText('#ano-atual',new Date().getFullYear());
  if(!$('#lista-projetos')) return;

  setText('#hero-nome-curto', (d.nome||'Beatriz').split(' ')[0]+'.');
  setText('#hero-resumo', d.hero?.resumoCurto||d.resumo);
  setText('#hero-headline', d.hero?.tituloAntes||d.titulo);
  setText('#hero-emphasis', d.hero?.tituloDestaque||'');
  setHTML('#sobre-paragrafos',d.sobre.map(p=>'<p>'+esc(p)+'</p>').join(''));
  setHTML('#interesses',d.interesses.map(x=>'<span class="interest-pill">'+esc(x)+'</span>').join(''));

  const projectList=[...d.projetos].sort((a,b)=>Number(!!d.estudosDeCaso[b.id]?.destaque)-Number(!!d.estudosDeCaso[a.id]?.destaque));
  const urlProjeto=(p)=>'projetos/'+encodeURIComponent(p.id)+'.html';
  const projectHTML=p=>{
    const extra=d.estudosDeCaso[p.id]||{},href=urlProjeto(p);
    const isReal=!!extra.visualReal;
    const isPrototype=extra.visualTipo==='prototipo';
    const visualAlt=extra.visualAlt||(isReal?('Captura real do projeto '+p.titulo):('Ilustração conceptual da área do projeto '+p.titulo));
    const stamp=extra.visualLabel||(isReal?'CAPTURA REAL':'ILUSTRAÇÃO CONCEPTUAL');
    return '<article class="project-card '+(extra.destaque?'featured ':'')+((isReal||isPrototype)?'screenshot':'')+'" data-categorias="'+esc((p.categorias||[]).join(' '))+'">'
      +'<a class="project-image" href="'+href+'" aria-label="Ver estudo de caso: '+esc(p.titulo)+'">'
      +'<img src="'+esc(extra.visual||'assets/visuals/generic.svg')+'" loading="lazy" alt="'+esc(visualAlt)+'">'
      +'<span class="concept-stamp">'+esc(stamp)+'</span></a>'
      +'<div class="project-body"><div class="project-meta"><span class="project-type">'+esc(extra.categoriaVisual||p.tipo)+'</span><span class="project-state">'+esc(p.estado)+'</span></div>'
      +'<h3><a href="'+href+'">'+esc(p.titulo)+'</a></h3><p class="project-description">'+esc(p.descricao)+'</p>'
      +'<div class="project-tech">'+(p.tecnologias||[]).slice(0,5).map(s=>'<span>'+esc(s)+'</span>').join('')+'</div>'
      +'<div class="project-card-footer"><span>'+esc(p.tipo)+'</span><a href="'+href+'">Explorar projeto ↗</a></div></div></article>';
  };
  let status='todos', area='todas';
  const render=()=>{
    const shown=projectList.filter(p=>(status==='todos'||p.categorias.includes(status))&&(area==='todas'||p.categorias.includes(area)));
    setHTML('#lista-projetos',shown.length?shown.map(projectHTML).join(''):'<p class="projects-empty">Não existem projetos nesta combinação de filtros.</p>');
    $('#lista-projetos').classList.toggle('is-odd',shown.length%2!==0);
    $('#lista-projetos').classList.toggle('filtered',status!=='todos'||area!=='todas');
    setText('#contagem-projetos', shown.length+' '+(shown.length===1?'projeto':'projetos'));
  };
  render();
  setHTML('#filtros-projetos',d.filtros.map((f,i)=>'<button type="button" class="filter-btn" aria-pressed="'+(i===0?'true':'false')+'" data-filter="'+esc(f.id)+'">'+esc(f.nome)+'</button>').join(''));
  $('#filtros-projetos')?.addEventListener('click',e=>{
    const b=e.target.closest('button[data-filter]');if(!b)return;status=b.dataset.filter;
    $('#filtros-projetos').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();
  });
  setHTML('#filtro-area',(d.areasProjeto||[]).map(a=>'<option value="'+esc(a.id)+'">'+esc(a.nome)+'</option>').join(''));
  $('#filtro-area')?.addEventListener('change',e=>{area=e.target.value;render();});

  const entry=e=>'<article class="journey-entry"><div class="journey-entry-date">'+esc(e.periodo)+'</div><div><h3>'+esc(e.titulo)+'</h3><p class="journey-entry-org">'+esc(e.entidade)+'</p><p>'+esc(e.descricao)+'</p></div></article>';
  setHTML('#lista-experiencias', d.experiencias.map(entry).join(''));
  setHTML('#lista-formacao', d.formacao.map(entry).join(''));
  const icons=['{ }','↔','◈','✦'];
  setHTML('#lista-competencias',(d.competenciasComContexto||[]).map((g,i)=>'<article class="skill-card skill-card-context"><div class="skill-head"><span class="skill-icon" aria-hidden="true">'+icons[i%icons.length]+'</span><div><h3>'+esc(g.area)+'</h3><p>'+esc(g.tecnologias)+'</p></div></div><p class="skill-evidence"><strong>Experiência e contexto</strong><span>'+esc(g.contexto)+'</span></p></article>').join(''));
  const c=d.contactos||{}, demo=c.exemplosParaSubstituir===true;
  const mail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email||'')?c.email:'';
  const contacts=[];
  if(mail) contacts.push(demo?'<span class="contact-demo-item"><strong>Email</strong> '+esc(mail)+'</span>':'<a href="mailto:'+esc(mail)+'">Email ↗ <small>'+esc(mail)+'</small></a>');
  for(const [key,label] of [['github','GitHub'],['linkedin','LinkedIn']]){
    const value=urlValida(c[key]);if(!value)continue;
    contacts.push(demo?'<span class="contact-demo-item"><strong>'+label+'</strong> '+esc(c[key])+'</span>':'<a href="'+esc(value)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>');
  }
  setHTML('#links-contacto',contacts.join('')+(demo?'<p class="example-contact-note"></p>':''));
  if(!contacts.length)setHTML('#links-contacto','<p class="contact-pending">Contactos profissionais disponíveis brevemente.</p>');
  const video = d.video || {};
  const vc = $('#video-container');

  if (video.disponivel && vc) {
    vc.innerHTML = `
      <video
        controls
        preload="metadata"
        playsinline
        poster="assets/visuals/video-capa.jpg"
        style="width:100%;border-radius:12px;"
      >
        <source src="assets/videos/apresentacao.mp4" type="video/mp4">
        O teu navegador não suporta a reprodução deste vídeo.
      </video>
    `;
  })();
