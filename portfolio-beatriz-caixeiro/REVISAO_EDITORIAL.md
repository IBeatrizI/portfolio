# Revisão editorial do portefólio — 29/11/2026

## Objetivo

Rever os conteúdos do website e dos CVs em português de Portugal, com linguagem clara, profissional e sustentada pelo trabalho académico e pelo estágio apresentados. Mantiveram-se o layout, a estrutura de navegação, as galerias e as imagens existentes.

## Melhorias por área

### Apresentação e percurso
- Apresentação pessoal mais concisa, evitando repetições de tecnologias.
- Evolução do CTeSP para a licenciatura apresentada como percurso contínuo.
- Experiência Waymotion explicada pelo objetivo da aplicação e pela articulação React / Spring Boot / PostgreSQL / Docker Compose.
- Competências associadas às experiências em que foram utilizadas, sem apresentar níveis de domínio não confirmados.

### Estudos de caso
1. **Sustentabilidade / Waymotion:** problema, arquitetura, contributo técnico, componentes Java/React e evidências do projeto. Ranking apresentado como resultado do tratamento de dados realizado na aplicação, não como classificação oficial do progresso nos ODS.
2. **Cuidados Paliativos / ULSBA:** objetivos operacionais, stack, responsabilidades específicas em Data & GIS e estado do trabalho, sem sugerir que a plataforma está validada para produção clínica.
3. **MoviesApp / Cinemateca:** funcionalidades visíveis nas capturas web e explicação objetiva do trabalho com interfaces web e Android. Mockup para telemóvel explicitamente identificado como conceptual.
4. **Gestão de Presenças:** problema de organização das pautas e aulas, principais percursos do docente, contributo em requisitos/modelação/prototipagem e estado de desenvolvimento.

### Comunicação visual
- Legendas reescritas para explicar a funcionalidade que cada imagem representa, em vez de repetir apenas «captura real».
- Mantida a distinção entre capturas de interface, protótipos de UC e mockups de apresentação.
- Títulos e resumos da homepage melhorados, sem reformulação desnecessária do design.

### CV
- Perfil e descrições dos projetos alinhados com o website.
- Mantidos **Estágio curricular em Desenvolvimento Web**, **Português: Língua materna** e **Inglês** sem indicação de nível.
- Regenerados CV de duas colunas e CV ATS, com texto selecionável e uma página A4 cada.

## Limitações e verificações antes da publicação
- As ligações a repositórios dos projetos continuam por preencher; não foram inventadas.
- O vídeo de apresentação continua por adicionar.
- Confirma as permissões de divulgação das capturas obtidas na Waymotion e nos projetos em equipa.
- As descrições foram revistas com base nos materiais e ecrãs existentes; não foram acrescentadas métricas de desempenho ou resultados não documentados.
- Valida a experiência visual num navegador local. O navegador de testes deste ambiente bloqueou a abertura de ficheiros locais.

## Atualizar o conteúdo posteriormente

Edita `conteudo.js` e, na raiz da pasta do website, executa:

```powershell
python tools/gerar_paginas_projetos.py
python tools/gerar_cv_pdf.py
python tools/verificar_portfolio.py
```
