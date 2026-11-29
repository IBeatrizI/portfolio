from pathlib import Path
out=Path(__file__).resolve().parent.parent/'assets'/'visuals'
out.mkdir(exist_ok=True,parents=True)
base='''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img" aria-label="{label}">
<rect width="1200" height="675" fill="{bg}"/><circle cx="1056" cy="125" r="277" fill="{wash}" opacity=".7"/>
<rect x="70" y="53" width="1060" height="568" rx="19" fill="#FFFFFF" stroke="#D3E2E5" stroke-width="2"/>
<path d="M89 53 H1111 Q1130 53 1130 72 V117 H70 V72 Q70 53 89 53" fill="#F8FAFB"/>
<circle cx="106" cy="85" r="7" fill="#DEEBED"/><circle cx="131" cy="85" r="7" fill="#DEEBED"/><circle cx="156" cy="85" r="7" fill="#DEEBED"/>
<text x="196" y="91" fill="#6A8190" font-family="Arial" font-size="17" font-weight="700">{top}</text>
{content}
<text x="1109" y="595" text-anchor="end" font-size="13" fill="#91A8AF" font-family="Arial" letter-spacing="2">CONCEITO DE INTERFACE</text></svg>'''

def save(name,label,bg,wash,top,content):
    (out/name).write_text(base.format(label=label,bg=bg,wash=wash,top=top,content=content),encoding='utf8')

ulsba='''<rect x="71" y="117" width="284" height="503" fill="#F6FAFB"/>
<text x="104" y="162" font-family="Arial" fill="#286B77" font-weight="800" font-size="18" letter-spacing="2">PLANEAMENTO</text>
<text x="104" y="205" font-family="Arial" fill="#1E374A" font-weight="800" font-size="30">Visitas e rotas</text>
<rect x="104" y="245" width="219" height="63" fill="#FFFFFF" rx="12" stroke="#DCE7EA"/>
<circle cx="134" cy="275" r="11" fill="#4C9EA0"/>
<rect x="155" y="263" width="128" height="9" rx="4" fill="#B7CDD1"/>
<rect x="155" y="281" width="92" height="7" rx="3" fill="#DFE9EB"/>
<rect x="104" y="323" width="219" height="63" fill="#FFFFFF" rx="12" stroke="#DCE7EA"/>
<circle cx="134" cy="355" r="11" fill="#D6A36E"/>
<rect x="155" y="343" width="128" height="9" rx="4" fill="#B7CDD1"/>
<rect x="155" y="361" width="79" height="7" rx="3" fill="#DFE9EB"/>
<rect x="104" y="402" width="219" height="63" fill="#FFFFFF" rx="12" stroke="#DCE7EA"/>
<circle cx="134" cy="433" r="11" fill="#8C9FCA"/>
<rect x="155" y="421" width="128" height="9" rx="4" fill="#B7CDD1"/>
<rect x="155" y="439" width="105" height="7" rx="3" fill="#DFE9EB"/>
<rect x="380" y="140" width="720" height="438" rx="13" fill="#E7F2F1"/>
<path d="M391 225 Q490 130 610 236 T910 204 T1120 265" stroke="#FAFFFD" stroke-width="26" fill="none"/>
<path d="M389 414 Q517 488 610 379 T868 411 T1110 332" stroke="#FAFFFD" stroke-width="21" fill="none"/>
<path d="M425 135 Q481 285 532 316 T700 592" stroke="#D7E8E5" stroke-width="29" fill="none"/>
<path d="M761 126 Q735 246 846 321 T910 577" stroke="#D5E6E3" stroke-width="27" fill="none"/>
<path d="M463 499 Q565 442 632 361 T892 275" stroke="#247987" stroke-width="8" stroke-dasharray="16 12" fill="none" stroke-linecap="round"/>
<g fill="#FFFFFF" stroke="#247987" stroke-width="8"><circle cx="463" cy="499" r="20"/><circle cx="632" cy="361" r="20"/><circle cx="892" cy="275" r="20"/></g>
<circle cx="632" cy="361" r="8" fill="#247987"/>
<rect x="852" y="466" rx="11" width="226" height="75" fill="#FFFFFF"/>
<circle cx="882" cy="501" r="11" fill="#247987"/><rect x="907" y="489" width="131" height="10" rx="5" fill="#A9C6CB"/><rect x="907" y="508" width="93" height="8" rx="4" fill="#E2ECEE"/>'''
save('ulsba.svg','Conceito de mapa e planeamento geográfico',' #EAF4F3'.strip(),'#D2E9E7','PLATAFORMA / GEOLOCALIZAÇÃO',ulsba)

ods='''<rect x="99" y="141" width="970" height="118" rx="14" fill="#F4F8FA"/>
<text x="134" y="186" font-family="Arial" font-size="18" fill="#64818D" font-weight="700">INDICADORES E EVOLUÇÃO</text>
<text x="134" y="223" font-family="Arial" font-size="34" fill="#223747" font-weight="800">Sustentabilidade em dados</text>
<rect x="100" y="283" width="641" height="290" rx="13" fill="#FFFFFF" stroke="#E0E9EC"/>
<text x="136" y="323" font-family="Arial" font-size="17" fill="#64818D" font-weight="700">Evolução por indicador</text>
<line x1="140" y1="524" x2="697" y2="524" stroke="#D2E0E4" stroke-width="3"/>
<line x1="140" y1="460" x2="697" y2="460" stroke="#EEF2F4" stroke-width="3"/>
<line x1="140" y1="396" x2="697" y2="396" stroke="#EEF2F4" stroke-width="3"/>
<rect x="164" y="436" width="46" height="88" rx="6" fill="#D65C5B"/>
<rect x="230" y="407" width="46" height="117" rx="6" fill="#D5A342"/>
<rect x="296" y="365" width="46" height="159" rx="6" fill="#5EAD8C"/>
<rect x="362" y="387" width="46" height="137" rx="6" fill="#4B92B2"/>
<rect x="428" y="347" width="46" height="177" rx="6" fill="#A47EB2"/>
<rect x="494" y="375" width="46" height="149" rx="6" fill="#DDA36A"/>
<rect x="560" y="344" width="46" height="180" rx="6" fill="#327E91"/>
<rect x="626" y="328" width="46" height="196" rx="6" fill="#76AFC1"/>
<rect x="761" y="283" width="308" height="134" rx="13" fill="#E7F1F2"/>
<text x="787" y="327" font-family="Arial" font-size="18" fill="#657E89" font-weight="700">MÉTRICA A</text>
<text x="787" y="379" font-family="Arial" font-size="47" fill="#1A6776" font-weight="800">↗</text>
<rect x="761" y="437" width="308" height="136" rx="13" fill="#EEF0F9"/>
<text x="787" y="482" font-family="Arial" font-size="18" fill="#657E89" font-weight="700">MÉTRICA B</text>
<path d="M797 533 L840 503 L879 516 L920 490 L968 495 L1029 468" fill="none" stroke="#6E8DB4" stroke-width="7" stroke-linecap="round"/>'''
save('ods.svg','Conceito gráfico de indicadores de sustentabilidade','#EFF3F7','#E3EFF0','PROJETO / INDICADORES',ods)

pres='''<rect x="97" y="145" width="965" height="73" rx="11" fill="#F4F8FA"/>
<text x="132" y="191" font-family="Arial" font-size="29" fill="#203C4C" font-weight="800">Gestão de presenças</text>
<rect x="794" y="163" width="229" height="39" rx="8" fill="#1E7881"/>
<text x="908" y="188" text-anchor="middle" font-size="17" fill="white" font-family="Arial" font-weight="700">+ Nova aula</text>
<rect x="97" y="242" width="965" height="305" rx="13" fill="white" stroke="#DCE8EC"/>
<rect x="98" y="243" width="962" height="53" rx="12" fill="#F3F8F9"/>
<g font-family="Arial" fill="#627D88" font-size="17" font-weight="700"><text x="143" y="276">HORÁRIO</text><text x="323" y="276">SEG</text><text x="489" y="276">TER</text><text x="653" y="276">QUA</text><text x="821" y="276">QUI</text><text x="987" y="276">SEX</text></g>
<g stroke="#E4EDF0" stroke-width="2"><line x1="258" y1="296" x2="258" y2="547"/><line x1="423" y1="296" x2="423" y2="547"/><line x1="590" y1="296" x2="590" y2="547"/><line x1="756" y1="296" x2="756" y2="547"/><line x1="923" y1="296" x2="923" y2="547"/><line x1="98" y1="376" x2="1060" y2="376"/><line x1="98" y1="457" x2="1060" y2="457"/></g>
<g font-family="Arial" fill="#718491" font-size="17" font-weight="700"><text x="135" y="338">09:00</text><text x="135" y="420">11:00</text><text x="135" y="504">14:00</text></g>
<rect x="275" y="308" width="130" height="55" rx="9" fill="#DDF0EC"/><text x="291" y="341" font-family="Arial" font-size="15" font-weight="800" fill="#246E71">Aula A</text>
<rect x="608" y="389" width="130" height="55" rx="9" fill="#E5E9F9"/><text x="624" y="423" font-family="Arial" font-size="15" font-weight="800" fill="#6476AC">Aula B</text>
<rect x="775" y="467" width="130" height="58" rx="9" fill="#DDF0EC"/><text x="791" y="501" font-family="Arial" font-size="15" font-weight="800" fill="#246E71">Aula C</text>'''
save('presencas.svg','Conceito de calendário de aulas para aplicação de presenças','#EBF5F5','#CDE5E6','SISTEMA / ASSIDUIDADE',pres)

movies='''<rect x="96" y="142" width="969" height="411" rx="18" fill="#1F293A"/>
<text x="137" y="192" font-family="Arial" fill="#F7FBFF" font-size="27" font-weight="800">MoviesApp</text>
<text x="137" y="226" font-family="Arial" fill="#B9C6D2" font-size="16">Explorar filmes</text>
<rect x="135" y="258" width="270" height="235" rx="14" fill="#4D6D78"/>
<path d="M135 427 L210 332 L262 388 L309 308 L405 421 L405 493 L135 493Z" fill="#8EB4AE" opacity=".75"/>
<circle cx="224" cy="316" r="27" fill="#F2DBB5" opacity=".85"/>
<rect x="428" y="258" width="270" height="235" rx="14" fill="#6D626B"/>
<path d="M428 448 L484 370 L533 422 L603 308 L698 455 L698 493 L428 493Z" fill="#C29A95" opacity=".85"/>
<circle cx="628" cy="311" r="26" fill="#F2D0A8" opacity=".8"/>
<rect x="722" y="258" width="268" height="235" rx="14" fill="#375D77"/>
<path d="M722 457 L796 368 L856 423 L902 335 L990 431 L990 493 L722 493Z" fill="#7EA8C2" opacity=".8"/>
<circle cx="800" cy="323" r="29" fill="#E8D8C1" opacity=".8"/>
<g fill="#D9E3EC"><rect x="135" y="504" width="210" height="9" rx="4"/><rect x="428" y="504" width="192" height="9" rx="4"/><rect x="722" y="504" width="185" height="9" rx="4"/></g>'''
save('movies.svg','Ilustração conceptual de galeria de filmes da MoviesApp','#E9EEF3','#E2E7EF','APLICAÇÕES / ANDROID + WEB',movies)

portalsa='''<rect x="98" y="143" width="960" height="71" rx="10" fill="#F5F8FA"/>
<text x="132" y="188" font-family="Arial" font-weight="800" font-size="27" fill="#203A50">PortalSA</text>
<text x="745" y="188" font-family="Arial" font-weight="700" font-size="18" fill="#6D8291">Programas · Estudantes · Avaliações</text>
<rect x="99" y="241" width="959" height="302" rx="13" fill="white" stroke="#DCE8EE"/>
<rect x="99" y="241" width="959" height="56" rx="13" fill="#EAF2F5"/>
<g font-family="Arial" font-size="18" font-weight="700" fill="#587283"><text x="137" y="275">ID</text><text x="250" y="275">PROGRAMA</text><text x="639" y="275">CÓDIGO</text><text x="888" y="275">ESTADO</text></g>
<g stroke="#E3EBEF" stroke-width="2"><line x1="99" y1="368" x2="1058" y2="368"/><line x1="99" y1="447" x2="1058" y2="447"/></g>
<g font-family="Arial" font-size="19" fill="#3D5264"><text x="137" y="341">01</text><text x="250" y="341">Programação</text><text x="640" y="341">P-01</text><text x="137" y="416">02</text><text x="250" y="416">Sistemas Web</text><text x="640" y="416">P-02</text><text x="137" y="496">03</text><text x="250" y="496">Bases de Dados</text><text x="640" y="496">P-03</text></g>
<g fill="#DBEEE9"><rect x="864" y="315" width="145" height="34" rx="17"/><rect x="864" y="392" width="145" height="34" rx="17"/><rect x="864" y="472" width="145" height="34" rx="17"/></g><g font-family="Arial" fill="#287769" font-size="17" font-weight="800"><text x="890" y="339">ATIVO</text><text x="890" y="416">ATIVO</text><text x="890" y="496">ATIVO</text></g>'''
save('portalsa.svg','Conceito de tabela de gestão académica para PortalSA','#E8F0F3','#DDEBF0','LARAVEL / GESTÃO ACADÉMICA',portalsa)
print('Generated SVG:',[(p.name,p.stat().st_size) for p in out.glob('*.svg')])
