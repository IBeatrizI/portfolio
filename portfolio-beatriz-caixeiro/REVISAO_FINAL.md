# Revisão final do portefólio — 29/11/2026

## Correções aplicadas

- Designação profissional uniformizada: **Estágio curricular em Desenvolvimento Web**, visível no website e nos dois CVs.
- Idiomas: **Português: Língua materna** e **Inglês**; sem atribuição de nível de inglês não confirmado.
- CV de duas colunas: pequenos ajustes de legibilidade e GitHub apresentado com o endereço legível para impressão.
- CV de uma coluna: exportação atualizada e informação alinhada com os mesmos dados de `conteudo.js`.
- Experiência Waymotion: descrição mais específica dos 17 ODS, metas, indicadores, ranking e tecnologias, sem métricas inventadas.
- Projetos académicos no CV: descrições mais concisas, com referências explícitas ao trabalho realizado.
- Quatro estudos de caso HTML reconstruídos do mesmo conteúdo editável; dados e imagens dos projetos preservados.
- Guia de edição corrigido para distinguir **capturas reais**, **protótipos** e **mockups conceptuais**.
- Validação de referências locais ampliada para verificar também imagens configuradas em `conteudo.js`.

## Pontos fortes encontrados

- Organização clara: apresentação, projetos, percurso, competências, CV e contactos.
- Projetos com páginas individuais e com origem das imagens explicitada nas legendas.
- Estado «Em desenvolvimento» identificado na ULSBA e na Gestão de Presenças.
- CV de uma página A4, disponível em duas versões (visual e de uma coluna).
- Conteúdo centralizado e editável sem depender de plataformas externas.

## Elementos que exigem informação tua antes da publicação final

- **Vídeo de apresentação:** ainda não está associado a uma ligação; o website mantém a indicação de indisponibilidade.
- **Repositórios e demos dos projetos:** os campos `link` estão vazios; acrescentar apenas links que possam ser partilhados.
- **Permissões de divulgação:** confirmar autorização para publicação de capturas do estágio e de trabalho em equipa; dados clínicos apenas fictícios.
- **Contactos:** confirmar que o email e o GitHub configurados são os que pretendes divulgar publicamente.

## Validações técnicas e limitações

- Scripts de geração e validação executados na pasta do website.
- Ambos os PDFs têm uma página A4 e texto selecionável.
- As referências locais em HTML e as imagens referidas no conteúdo foram verificadas.
- Não foi possível completar a validação visual com browser automatizado devido a uma restrição de navegação local do ambiente; testa o website no Chrome/Edge e num telemóvel antes de publicar.

## Regerar após alterações

```powershell
python tools/gerar_paginas_projetos.py
python tools/gerar_cv_pdf.py
python tools/verificar_portfolio.py
```

Para os PDFs, instala primeiro `weasyprint` e mantém Node.js no PATH, como indicado no ficheiro `LE-ME-PRIMEIRO.md`.
