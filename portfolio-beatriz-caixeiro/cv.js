(function(){
  'use strict';
  const d=window.PORTFOLIO; if(!d)return;
  const $=s=>document.querySelector(s);
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl=v=>{try{const u=new URL(v);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
  const setText=(sel,val)=>{const el=$(sel);if(el)el.textContent=val||''};
  setText('#cv-nome',d.nome);
  setText('#cv-funcao',(d.funcao||'Engenharia Informática')+' · '+(d.instituicao||'Universidade Politécnica de Beja'));
  setText('#cv-perfil',d.cvPerfil||d.resumo);
  const contacts=[esc(d.contactos?.localizacaoPublica||d.localizacao||'Portugal')];
  const contactosExemplo=d.contactos?.exemplosParaSubstituir===true;
  if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.contactos?.email||'')) contacts.push(contactosExemplo ? esc(d.contactos.email) : '<a href="mailto:'+esc(d.contactos.email)+'">'+esc(d.contactos.email)+'</a>');
  for(const [key,label] of [['github','GitHub'],['linkedin','LinkedIn']]){
    const url=safeUrl(d.contactos?.[key]);if(url){const display=label==='GitHub' ? 'github.com/'+url.split('github.com/').pop().replace(/\/$/,'') : label;contacts.push(contactosExemplo ? esc(label+' (exemplo)') : '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(display)+'</a>');}
  }
  $('#cv-contactos').innerHTML=contacts.map(x=>'<span>'+x+'</span>').join('');
  if(contactosExemplo) document.querySelector('#cv-exemplos')?.removeAttribute('hidden');
  const entry=(x,type)=>{
    const subtitle=x.entidade||x.subtitulo||'';
    const date=x.periodo||x.estado||'';
    const desc=x.cvDescricao||x.descricao||x.contributo||'';
    const tech=type==='project' ? (x.cvTecnologias||x.tecnologias||[]) : [];
    return '<article class="cv-entry"><h3>'+esc(x.titulo)+'</h3><p class="cv-entry-sub">'+esc(subtitle)+'</p>'+
      (date?'<p class="cv-entry-date">'+esc(date)+'</p>':'')+
      '<p class="cv-entry-description">'+esc(desc)+'</p>'+
      (tech.length?'<p class="cv-entry-tech">'+tech.map(esc).join(' · ')+'</p>':'')+'</article>';
  };
  $('#cv-experiencia').innerHTML=(d.experiencias||[]).map(x=>entry(x,'experience')).join('');
  $('#cv-formacao').innerHTML=(d.formacao||[]).map(x=>entry(x,'education')).join('');
  $('#cv-projetos').innerHTML=(d.projetos||[]).filter(p=>p.mostrarNoCV!==false)
    .sort((a,b)=>(a.id==='ulsba'?-1:b.id==='ulsba'?1:0))
    .map(x=>entry(x,'project')).join('');
  $('#cv-competencias').innerHTML=(d.competencias||[]).map(g=>'<div class="cv-skill-item"><strong>'+esc(g.titulo)+'</strong><p>'+g.itens.map(esc).join(' · ')+'</p></div>').join('');
  $('#cv-interesses').innerHTML=(d.interesses||[]).map(x=>'<li>'+esc(x)+'</li>').join('');
  const languages=(d.idiomas&&d.idiomas.length)?d.idiomas:['Português'];
  $('#cv-idiomas').innerHTML=languages.map(l=>'<p>'+esc(typeof l==='string'?l:l.nome+' · '+l.nivel)+'</p>').join('');
  $('#cv-transversais').innerHTML=(d.competenciasTransversais||[]).map(x=>'<li>'+esc(x)+'</li>').join('');
  $('#cv-print')?.addEventListener('click',()=>window.print());
})();
