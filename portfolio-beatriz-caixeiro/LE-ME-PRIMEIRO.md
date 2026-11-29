# Portefólio profissional de Beatriz Caixeiro — v3.1

Website estático (HTML, CSS e JavaScript) para o portefólio de Dinâmica de Grupo e Comunicação / Engenharia Informática. Foi atualizado a partir da versão que alteraste, preservando **quatro projetos** e o CV em duas colunas. Não é um projeto Next.js/Magic UI.

## 1. Abrir e testar

1. Extrai o ZIP inteiro, mantendo a estrutura das pastas.
2. Abre a pasta `portfolio-beatriz-caixeiro` no Visual Studio Code.
3. Abre `index.html` diretamente no navegador ou usa a extensão **Live Server**.
4. O website funciona sem `npm install`, Docker ou serviços externos. Os Google Fonts são opcionais; se estiveres offline, são utilizados tipos de letra de substituição.

## 2. Contactos e idiomas

Esta versão incorpora os contactos que preencheste no ficheiro `conteudo.js` e não os antigos dados demonstrativos. Confirma sempre os dados antes de partilhar o portefólio publicamente.

```javascript
contactos: {
  email: "bcaixeiro0@gmail.com",
  github: "https://github.com/IBeatrizI",
  exemplosParaSubstituir: false,
  localizacaoPublica: "Portugal"
},
idiomas: ["Português: Língua materna", "Inglês"]
```

Para adicionar um LinkedIn, acrescenta `linkedin: "https://www.linkedin.com/in/TEU-PERFIL/"` dentro de `contactos`. Se quiseres ocultar um contacto, remove-o ou deixa-o vazio. Os dois currículos PDF são gerados a partir dos mesmos dados, incluindo ambos os idiomas.

## 3. Editar os textos e projetos

O ficheiro central é `conteudo.js`:

- `hero`, `sobre`, `experiencias`, `formacao` — apresentação profissional.
- `competencias`, `competenciasComContexto` — competências e respetivo contexto demonstrável.
- `projetos` — os quatro cartões, ordem, estado e informação técnica.
- `estudosDeCaso` e `estudosDeCasoAvancados` — conteúdo e ilustrações das páginas individuais.
- `video` — ligação futura para o vídeo de apresentação.

### Ligações para o código dos projetos

Cada estudo de caso tem uma ligação direta ao GitHub, quando existe repositório:

- **Sistema de Gestão de Presenças** — `https://github.com/IBeatrizI/DAW-2627`
- **MoviesApp · Android e Web** — `https://github.com/IBeatrizI/MoviesApp`
- **Plataforma ULSBA** — `https://github.com/SalomaoCunha/ulsba-projeto-final` (repositório partilhado da equipa)
- **Projeto de estágio Waymotion/ODS** — sem repositório disponível; não tem ligação de código.

Os endereços estão no campo `link` de cada projeto no `conteudo.js`. Para alterar o botão de um projeto, atualiza aí o endereço e **regenera as páginas** com o comando abaixo. Não edites manualmente os botões nos HTML gerados.

**Ao editar nomes, textos ou adicionar/remover projetos, regenera as páginas estáticas de detalhe:**

```powershell
python tools/gerar_paginas_projetos.py
```

Requisitos para este script: Python 3 e Node.js. **Se adicionares um novo projeto**, precisas também de criar um registo nos objetos `estudosDeCaso` e `estudosDeCasoAvancados` e fornecer um SVG ou captura de imagem. Se eliminares um projeto, elimina também o ficheiro HTML antigo da pasta `projetos/` ou adapta o script.

## 4. Capturas e evidências técnicas

As imagens de `assets/evidencias/` têm origens diferentes: existem **capturas reais** dos projetos Waymotion/ODS, ULSBA e MoviesApp (Cinemateca); **protótipos** do Sistema de Gestão de Presenças; e **mockups ilustrativos**, nomeadamente a adaptação mobile conceptual do MoviesApp. As legendas indicam a natureza de cada imagem.

Para substituir ou atualizar imagens:

1. Exporta uma captura real do teu projeto, sem dados confidenciais nem de pacientes.
2. Guarda-a em `assets/evidencias/`, por exemplo `ulsba-mapa-real.png`.
3. No objeto `estudosDeCasoAvancados.ulsba.evidencias`, altera `imagemExemplo` e a `legenda` para descrever a imagem com exatidão, deixando de a chamar «ilustrativa» quando for real.
4. Executa `python tools/gerar_paginas_projetos.py` para atualizar o HTML.

No projeto ULSBA, utiliza **apenas dados fictícios** e imagens autorizadas pela equipa. Para Waymotion, confirma que podes divulgar o relatório, código ou capturas. Não inventes métricas, implementações ou resultados.

Para alterar as ilustrações demonstrativas em SVG, consulta `tools/gerar_exemplos.py`.

## 5. Currículo Vitae

- **CV visual de duas colunas**: `cv.html` e `assets/cv-beatriz-caixeiro.pdf`.
- **Versão ATS de uma coluna**: `cv-ats.html` e `assets/cv-beatriz-caixeiro-ats.pdf`.

Depois de modificar o `conteudo.js`, os dados do CV online são atualizados automaticamente, mas os PDFs NÃO. Para regenerar ambos os PDFs:

```powershell
pip install weasyprint
python tools/gerar_cv_pdf.py
```

O script também necessita de Node.js. Se o WeasyPrint não funcionar no teu Windows, abre `cv.html` no Chrome/Edge e usa **Imprimir → Guardar como PDF**, com tamanho A4, sem cabeçalhos/rodapés. Depois substitui manualmente `assets/cv-beatriz-caixeiro.pdf`. A versão ATS tem o seu próprio ficheiro HTML.

## 6. Vídeo (a adicionar quando estiver gravado)

Em `conteudo.js`, muda:

```javascript
video: { disponivel: true, url: "https://..." }
```

A ligação deverá abrir um vídeo de apresentação teu. O enunciado prevê duração máxima de **1 minuto**.

## 7. Publicar

**GitHub Pages:** cria um repositório, adiciona **o conteúdo da pasta `portfolio-beatriz-caixeiro` à raiz do repositório**, ativa Pages em **Settings → Pages**, com a branch `main` e a pasta `/ (root)`. O ficheiro `.nojekyll` já está incluído. A homepage abre em `index.html` e as páginas dos projetos ficam em `projetos/*.html`.

A ligação pública, o PDF e o vídeo são elementos de entrega previstos no enunciado. Antes de publicar, confirma os contactos, testa os links, revê os textos e assegura-te de que tens autorização para divulgar os materiais dos projetos, sobretudo os do estágio e da ULSBA.

## 8. Verificação rápida

```powershell
python tools/verificar_portfolio.py
```

Este script confirma que as páginas de detalhe e os recursos locais principais existem; não substitui os testes de navegação no teu navegador.

## Estrutura principal

```text
portfolio-beatriz-caixeiro/
├── index.html                 # Homepage
├── conteudo.js                # Dados editáveis
├── styles.css                 # UI, responsividade e temas
├── site.js                    # Filtros, navegação, contactos
├── cv.html, cv.js             # CV online a duas colunas
├── cv-layout.css              # Estilos do CV
├── cv-ats.html                # CV alternativo de uma coluna
├── projeto.html               # Redirecionamento de links antigos
├── projetos/                  # Quatro estudos de caso HTML estáticos
├── assets/
│   ├── cv-beatriz-caixeiro.pdf
│   ├── cv-beatriz-caixeiro-ats.pdf
│   ├── visuals/               # Ilustrações conceptuais
│   └── evidencias/            # Capturas reais, protótipos e exemplos identificados
└── tools/
    ├── gerar_cv_pdf.py
    ├── gerar_paginas_projetos.py
    ├── gerar_exemplos.py
    └── verificar_portfolio.py
```

**Nota de autoria:** o layout e os ficheiros são uma adaptação específica do portefólio anterior. A experiência profissional e os projetos devem refletir exclusivamente trabalho verdadeiro do estudante. Os exemplos estão identificados de forma visível para evitar confusão na entrega.

## Ajuste de visualização das capturas

Os cartões da homepage mantêm o tamanho compacto original, sem cortar as imagens (`object-fit: contain`). Nas páginas individuais, as capturas estão organizadas em **duas colunas**, com enquadramento completo e ligação «Ver imagem completa» para consultar os detalhes no tamanho original. Estes ajustes estão em `styles.css` e as ligações das imagens em `tools/gerar_paginas_projetos.py`, pelo que são mantidos ao regenerar as páginas.

## Revisão de novembro de 2026

- Designação profissional uniformizada: **Estágio curricular em Desenvolvimento Web**.
- Idiomas no website, CV visual e ATS: **Português: Língua materna** e **Inglês** (sem nível).
- Dois CVs regenerados a partir de `conteudo.js`; não edites os PDFs manualmente.
- O CV visual mostra o endereço do GitHub em vez de um rótulo genérico.
- Consulta `REVISAO_FINAL.md` para as verificações e os pontos que ainda precisas de confirmar antes de partilhar o portefólio.


## Revisão editorial (29/11/2026)

O ficheiro `REVISAO_EDITORIAL.md` resume as melhorias de redação feitas no website e no CV e identifica os pontos a confirmar antes da publicação.
