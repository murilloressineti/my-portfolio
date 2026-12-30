# Project Spec — Portfólio V2 | Murillo Ressineti

**Status:** design aprovado; especificação para implementação.  
**Referência visual principal:** `Portfolio-V2-Previa-Visual-03.html` (versão aprovada).  
**Stack definida:** React, TypeScript, Vite, Tailwind CSS, template e biblioteca de rotas existentes.  
**Idioma:** português do Brasil.  
**Domínio existente:** murilloressineti.com.br.

## 1. Contexto, objetivos e escopo

O projeto é a segunda versão do portfólio pessoal de Murillo Ressineti, desenvolvedor de software com foco em Front-end e conhecimentos Full Stack. É uma evolução da sua presença profissional, não a criação de outra marca ou de uma agência. A identidade MR, o nome, o domínio e a dimensão humana da página Sobre serão preservados.

O novo site deve ser a central da atuação profissional de Murillo, conciliando dois públicos na mesma identidade: recrutadores e equipes técnicas que avaliam sua capacidade de desenvolver software; empresas e profissionais que buscam sites institucionais ou landing pages. O portfólio deve demonstrar competência técnica, gerar confiança comercial e evidenciar qualidade visual. A experiência não deve obrigar o visitante a escolher um perfil antes de navegar.

**Escopo aprovado:**
- Home, Sobre, Projetos, detalhe individual dos seis projetos, Serviços e Contato, com header e footer compartilhados.
- Filtro de projetos por categoria; detalhes adaptados à natureza técnica ou comercial; página Serviços dedicada à contratação de sites; contato direto pelos canais indicados.
- Preservação dos textos e composições aprovados, com adaptação dos elementos à largura disponível.
- Última alteração aprovada, que prevalece sobre o HTML de referência: **retirar “Baixar currículo” da hero e do footer; disponibilizá-lo apenas no conteúdo das páginas Sobre e Contato.**
- Refatoração no template atual, sem impor um novo framework, marca, domínio ou aplicação separada.

Não fazem parte do escopo: loja, sistema de pagamento, CMS, área de cliente, painel de administração, blog, formulário que exija backend, depoimentos inventados, indicadores de resultado não comprovados, oferta comercial específica de desenvolvimento de sistemas empresariais. Não publicar automaticamente antes da validação do responsável.

### Públicos, necessidades e jornada

| Público | Necessidades | Jornada prioritária | Conversões esperadas |
|---|---|---|---|
| Recrutadores, gestores e equipes técnicas | Entender perfil, experiência, formação, capacidade de implementação, tecnologias e autoria | Home → Projetos → Aplicações e sistemas → detalhe → repositório/aplicação; Sobre → currículo; Contato | Acessar projetos e GitHub, baixar currículo em Sobre/Contato, iniciar conversa profissional |
| Gestores de pequenos negócios, autônomos e prestadores de serviço | Confiança, clareza sobre serviços, processo de trabalho, exemplos reais, investimento e contato direto | Home → Serviços ou Projetos (Sites institucionais) → detalhe de site → Serviços → plano → WhatsApp; também entrada direta em Serviços | Solicitar orçamento e conversar sobre o projeto |
| Parceiros, potenciais indicações e contatos profissionais | Conhecer a pessoa, verificar consistência profissional e identificar formas de colaboração | Home → Sobre/Projetos → Contato | Conectar-se, indicar ou conversar |

O sucesso não depende de prometer resultados comerciais ou de apresentar o desenvolvedor como uma empresa de porte maior. A prova de trabalho e a facilidade de conversar com a própria pessoa responsável substituem alegações genéricas.

## 2. Marca e direção artística

**Conceito criativo:** precisão humana. Minimalismo editorial contemporâneo, tecnológico sem clichês, com estrutura rigorosa e personalidade humana. A estética combina sobriedade e economia de elementos com títulos expressivos, assimetrias controladas e imagens reais. Deve transmitir profissionalismo, clareza, cuidado, organização, confiança e curiosidade intelectual; sem ostentação ou informalidade excessiva.

**Decisões criativas obrigatórias:**
- Hero inicial exclusivamente tipográfica, centralizada e expressiva. Não inserir retrato, saudação, etiqueta, stack tecnológica ou currículo nessa seção.
- Palavra-chave em serifada itálica azul contrastando com a sans-serif em títulos selecionados. Não usar o azul em toda headline nem multiplicar tratamentos tipográficos.
- Fundo marfim quente, branco e azul névoa usados em grandes planos de cor; footer escuro e CTA anterior claro.
- Ritmo editorial: títulos expansivos, margens generosas, linhas divisórias discretas, blocos alternadamente amplos e densos. Usar diferentes composições conforme a finalidade: grid de projetos, retrato assimétrico, tabela de competências, linha do tempo, processo vertical, comparação de planos, FAQ.
- Thumbnails autorais e contextualizadas, com interfaces reais em enquadramentos próprios; não retornar ao formato de uma imagem plana ou ao mesmo mockup para todos os projetos.
- A cor de marca permanece #3171C6 no símbolo MR. Azul mais escuro em links e botões para contraste. A logo original não deve ser redesenhada ou substituída por texto.
- Phosphor Icons Regular como linguagem consistente, seletiva e funcional; ícones devem adicionar legibilidade, não decoração; sem emojis.
- Fotografias pessoais autênticas, sobretudo foto trabalhando no computador na home (Muito além do código) e Sobre; galeria Fora do código preservada.
- Tags de tecnologia neutras em repouso; cor individual em hover discreto. Não transformar o conjunto em arco-íris.

Evitar estética gamer, fundos pretos dominantes, neon, circuitos, terminais decorativos, degradês ostensivos, excesso de sombras, cards para todo conteúdo, pill buttons exagerados, padrões genéricos de agência, preços com descontos artificiais e animações que atrasem a leitura.

**Regra de fidelidade:** o HTML aprovado é referência visual, não código de produção. Priorizar seus enquadramentos, espaços, contraste e composição sobre conveniência de reaproveitar componentes. O template é base técnica; adaptar ou criar componentes quando necessário. Ajustes de acessibilidade, responsividade e performance são permitidos sem descaracterizar a composição. As medidas abaixo correspondem à prévia salvo indicações explícitas de recomendação.

## 3. Arquitetura e navegação

| Rota | Finalidade |
|---|---|
| / | Apresentação híbrida, projetos selecionados, história, tecnologias e serviços |
| /sobre | Perfil, trajetória, formação, currículo e interesses pessoais |
| /projetos | Catálogo completo, filtrável por categoria |
| /projetos/help-desk | Caso técnico |
| /projetos/refund | Caso técnico |
| /projetos/verduras-guimaraes | Caso comercial |
| /projetos/dsr-grafica | Caso comercial |
| /projetos/hair-day | Caso técnico |
| /projetos/agenda-petshop | Caso técnico |
| /servicos | Apresentação e conversão comercial |
| /contato | Canais, GitHub e currículo |

Navegação real via biblioteca de rotas existente (preferencialmente BrowserRouter, se compatível com template). Não replicar hash-routing do protótipo. Cada rota deve abrir diretamente, incluindo recarga em produção; configurar fallback SPA do provedor, preservar suporte a URLs anteriores quando existirem. Criar rota 404 útil (sugestão técnica: mensagem simples e links Home/Projetos). Não criar páginas paralelas para perfis de visitante.

**Header:** logo original à esquerda, navegação central/direita com Início, Sobre, Projetos, Serviços, Contato; CTA “Vamos conversar” → /contato. Ativo com sublinhado azul e contraste de texto, inclusive Projetos nos detalhes. Header em papel, linha inferior fina, altura 88 px. Logo 218 px desktop; 185 px em tablet; 184 px mobile. Não fazer header sticky por padrão (prévia não é sticky).

**Footer:** fundo #1F1F1D, wordmark claro e símbolo azul, três colunas (1,3 : 0,8 : 0,8), descrição, navegação, conexões; linha final copyright e localização. Não usar “Baixar currículo” globalmente.

Textos:
- Desenvolvedor de software. Aplicações, sistemas e experiências web.
- Navegação: Sobre · Projetos · Serviços · Contato.
- Conecte-se: LinkedIn · GitHub · WhatsApp · E-mail.
- © 2026 Murillo Ressineti. Todos os direitos reservados. (Ano dinâmico recomendado.)
- Guarulhos, SP · Atendimento online.

## 4. Sistema visual e tokens

### Cores

| Token | HEX | Uso |
|---|---|---|
| paper | #F7F6F2 | fundo quente principal, CTA |
| white | #FFFFFF | seções de leitura, projetos |
| ink | #1F1F1D | títulos, elementos ativos, footer, escrita da logo |
| blue | #3171C6 | símbolo MR, linhas, detalhes, focos |
| action | #245AA4 | botões primários, links e itálico |
| action-hover | #1E477F | hover de CTA |
| mist | #E7EDF7 | bloco de serviços, processo, ícones |
| muted | #5D626B | textos secundários em fundo claro |
| line | #DADDE2 | divisórias e contornos |
| warm | #ECE9E2 | suporte neutro de imagens |
| plan-highlight | #F2F6FC | plano Profissional |
| footer-text | #F7F6F2 | texto principal sobre fundo escuro |
| footer-muted | #D7D8D5 | links do footer |
| footer-description | #C4C5C2 | descrição do footer |
| footer-bottom | #B8BBB8 | copyright |
| footer-line | #444542 | divisor do footer |

### Tipografia

- Manrope 400 e 700 (sans-serif) para interface, corpo e títulos. Source Serif 4 Regular Italic para destaques editoriais. Georgia serif como fallback; no HTML, o fallback local da serifada pode se aproximar de Lora. Carregar as fontes reais e verificar a aparência comparando com a referência; não trocar arbitrariamente.
- H1 geral: clamp(50 px, 6,6vw, 100 px), peso 700, tracking -0,055em, line-height 1,08; hero de serviços até 104 px, tracking -0,075em, line-height 0,965.
- Hero Home: clamp(58 px, 8,15vw, 117 px), line-height 0,99, tracking -0,075em; mobile clamp(42 px, 10,8vw, 75 px), tracking -0,065em.
- H1 páginas: clamp(58 px, 7,3vw, 96 px); Sobre até 90 px; detalhe até 83 px.
- H2: clamp(34 px, 4vw, 60 px), line-height 1,08; CTA até 66 px. H3 23–31 px; título de projeto 28 px.
- Destaque serifado: 400 itálico, tracking -0,055em; manter a palavra destacada e a pontuação conforme referência.
- Corpo 16 px / 1,65. Lead 20 px / 1,7 (18 px mobile); Sobre 17 px / 1,8; descrição cards 15 px; metadados e legendas 12–14 px. Links e botões 14 px, 700. Não reduzir texto essencial para caber.

### Medidas e componentes

- Container máximo 1184 px, margem lateral 48 px desktop, 32 px até 1020 px, 20 px até 760 px. Seção: clamp(56 px, 8vw, 112 px) vertical, mobile 56 px. Base de espaçamento sugerida: 4/8/12/16/20/24/28/32/36/44/48/56/64/72/88/112 px; adotar medidas específicas da composição.
- Heading de seção: título e descrição à esquerda, link contextual à direita no mesmo eixo inferior quando houver; gap 48 px, margem inferior 44 px; mobile empilhado 28 px.
- Botão: altura mínima 50 px, padding 14 × 20 px, gap 14 px, raio 6 px; primário azul escuro, secundário transparente com borda escura; variante outline borda line. Hover secundário ink/white, primário action-hover. Link textual azul com sublinhado fino #9AB6DB, sem caixa pesada. Focus-visible destacado.
- Bordas 1 px, pequenos raios 4–6 px, cards de plano 6 px, círculos apenas para ícone de seta do projeto e marcadores. Sombras predominantemente reservadas a sobreposição das telas: desktop 0 9px 23px #12182525, mobile 0 8px 18px #10192235; colagens 0 9px 30px #323B4C14 e 0 14px 40px #323B4C22. Sem sombra nos blocos de texto.
- Phosphor Regular: setas direcionais/external, Menu, DownloadSimple, Browser, ícones de soluções e benefícios, contato e redes, checks e indicadores de FAQ. 20 px botão/seta; 48 px caixa de ícone de solução com ícone ~27 px, fundo mist; ícones benefícios 25 px azul; contato caixa 42 px (36 px mobile). Usar biblioteca existente ou @phosphor-icons/react compatível; ícones decorativos com aria-hidden.
- Tags: fonte 12 px, padding 5 × 10 px, raio 4 px, border line, texto muted, gap 7 px, sem affordance de botão. Hover em dispositivo com ponteiro: fundo 13% da cor da tecnologia misturada com branco, borda na cor e texto ink. Cores: React #61DAFB; TypeScript #3178C6; Node.js #339933; PostgreSQL #336791; Tailwind CSS #06B6D4; Axios #5A29E4; HTML #E34F26; CSS #1572B6; JavaScript #D9B900. Sem cor permanente ou interação funcional.

## 5. Sistema de apresentação de projetos

Cards em grid 2 colunas, gap 52 px vertical × 34 px horizontal (mobile 1 coluna, gap 35 px). Sem container card com fundo, sombra ou borda em volta do texto. A capa ocupa a largura inteira. Abaixo: categoria/tipo pequeno com marcador azul de 7 px, margem superior 19 px; título em 28 px com seta circular de 41 px alinhada à direita; descrição em 15 px; tags. O título e a capa são um único destino de navegação acessível; evitar links aninhados. Mobile: título 26 px, seta 36 px, metadado a 14 px da capa.

**Composição das capas V3:** quadro 16:10 com fundo por projeto e raio 5 px; linha discreta interna a 12 px das bordas e pequeno traço diagonal inferior. Tela desktop com moldura fina clara, barra de navegador com três pontos sutis, borda 1 px, padding 5 px, raio 6 px; tela mobile com padding 4 px e raio 10 px sobreposta. Aplicar screenshots reais recortados, não redesenhar interface nem usar ilustração artificial. As molduras e a geometria são parte da identidade editorial, não uma representação literal de hardware. A tabela define posição (percentuais da área da capa) e tamanhos diferentes para cada projeto.

| Projeto | Fundo | Linha | Desktop x/y/largura | Mobile x/y/largura |
|---|---|---|---|---|
| Help Desk | #25314B | #A7B6D342 | 7/10/66% | 68/28/19% |
| Refund | #DEEAE5 | #648D7935 | 8/19/76% | 70/35/20% |
| Verduras Guimarães | #D5DFCA | #4A674D35 | 8/13/66% | 68/25/20% |
| D.S.R. Gráfica | #D9EDF6 | #51859D38 | 12/12/66% | 7/37/18% |
| Hair Day | #E1D3AC | #6B572F35 | 8/10/66% | 67/29/19% |
| Agenda Petshop | #DDD9EC | #59507D38 | 9/11/65% | 68/28/20% |

Preservar principalmente a inversão da posição do celular em DSR, a capa escura Help Desk, a horizontalidade de Refund e cores discretas específicas. Não usar fundo azul da marca indiscriminadamente. Mobile: manter proporção 16:10 e enquadramento, reduzir inset a 7 px, moldura a 3 px; não criar scroll horizontal. Proporções de telas e recortes podem ser ajustados ao conteúdo real.

A colagem de serviços reúne duas capas comerciais sobrepostas: primeiro quadro com 80% largura na esquerda, top 10 px; segundo com 76% na direita, top ~38%; área mínima de 330 px desktop, 260 px tablet, 245 px mobile. Sombras leves e nenhum texto decorativo sobre as capas. Usar a mesma identidade nas capas do catálogo, destaque, detalhes e colagem.

## 6. Composição e ordem de páginas

Os textos completos das seções encontram-se na seção 7 e a base dos projetos na seção 8. Os blocos abaixo especificam a ordem e a composição obrigatórias; nomes internos das seções não são rótulos adicionais visíveis.

### 6.1 Home (/)
1. **Hero:** papel, centrada, sem imagem. H1 em duas linhas “Desenvolvedor” / “de software.” com “software.” serifada azul; lead centrado de até 690 px, 30 px abaixo do título; dois CTAs lado a lado 34 px depois. Container interno máximo 1040 px; padding 106/112 px e min-height 510 px. Em tablet 88/94 px min-height 480 px; mobile 76/78 px sem altura fixa; até 420 px CTAs empilhados (máx. 320 px). Sem currículo ou texto de saudação.
2. **Projetos em destaque:** branco, divisor superior; heading mais link para catálogo. Quatro cards em ordem Help Desk, Refund, Verduras Guimarães, D.S.R. Gráfica.
3. **Muito além do código:** papel, grid duas colunas 1:1, gap 72 px, foto real de Murillo no computador à esquerda (máx. 465 px), texto à direita. Foto com raio 4 px, linha azul superior/direita deslocada para além da imagem e legenda com nome/localização; preservar recorte e espaço negativo. Link Sobre.
4. **Tecnologias:** branco, divisor superior. Coluna esquerda de título, lead e GitHub; coluna direita aproximadamente 1,65× maior, lista tipo tabela com 5 grupos e divisores. Cada linha: rótulo 165 px e ferramentas; nota de IA logo abaixo. Não usar nuvem de logos ou ícones por tecnologia.
5. **Serviços:** azul névoa, split 1:1 com gap 58 px; título e texto à esquerda, colagem comercial à direita. CTA para Serviços.
6. **CTA global:** papel, borda superior #E3E0DA, padding 76 px; h2 e parágrafo à esquerda, botão primário à direita; mobile texto e botão empilhados, padding 54 px. Footer escuro em seguida.

### 6.2 Sobre (/sobre)
1. **Introdução:** papel; split com texto à esquerda e retrato real à direita, alinhados pelo topo. H1 “Prazer, sou Murillo.” com nome serifado azul; lead e dois parágrafos preservados; link LinkedIn. Moldura aberta e legenda como Home.
2. **Trajetória:** névoa azul; heading e timeline vertical de 2017 a 2026. Ano à esquerda da linha, pontos azuis com borda clara; recuo 145 px e gap de 44 px; cada evento em duas colunas (título/descrição), divisor inferior. Mobile recuo ~67 px e 20 px internos, evento empilhado; ano visível sem sobreposição.
3. **Aprendizado contínuo:** branco, três colunas com borda superior azul de 2 px, status pequeno, curso e instituição. Sem cards sombreados. “Baixar currículo” após os três itens, com ícone DownloadSimple. Mobile coluna única.
4. **Fora do código:** papel, texto introdutório seguido de galeria editorial em três colunas de duas fotografias (não uniformizar alturas); ordem Música, Treino, Família, Aprendizado, Games, Esportes segundo a referência. Preservar fotos pessoais, recortes e legendas. Mobile duas colunas, último conjunto ocupa a largura e divide em duas; manter leitura coerente; alt descritivo.
5. CTA global (Contato), footer.

### 6.3 Projetos (/projetos)
1. Intro papel, H1 “Projetos.” (ponto azul), lead, padding 76/58 px; mobile 50/36 px.
2. Branco com padding superior 36 px; filtros “Todos”, “Aplicações e sistemas”, “Sites institucionais” antes do grid. Filtro ativo em ink/white, inativo transparente com borda line, raio 5 px, padding 11 × 17 px, gap 10 px; grid começa 40 px depois. Mostrar todos os seis inicialmente; preservar ordem de catálogo.
3. CTA global (Contato), footer.

### 6.4 Detalhe de projeto (/projetos/:slug)
1. Intro papel; link com seta para voltar ao catálogo, gap 34 px; split 0,9:1,1 com gap 56 px. Tipo, H1 com ponto azul, descrição e tags, CTAs à esquerda, capa do caso à direita. Para aplicações: “Acessar aplicação” e “Acessar repositório”, quando URL confirmada. Para sites: “Visitar site” (URL confirmada) e “Conhecer meus serviços”. Não mostrar GitHub comercial por padrão. Não exibir notas de protótipo como conteúdo final.
2. Conteúdo branco/divisor: duas colunas 260 px + restante, gap 64 px. À esquerda navegação “Neste projeto” com links para os próprios blocos; à direita artigos com h2 34 px, parágrafos/listas 17 px, linha inferior, 36 px de respiro antes e depois. Aplicações: Contexto, Funcionalidades, Minha atuação, Tecnologias, Desafios e aprendizados; sites: Contexto, Objetivo, Solução desenvolvida, Minha atuação, Tecnologias. Refund: screenshot adicional real da listagem ao final. Mobile: uma coluna; referência omite nav lateral em mobile, os próprios headings continuam acessíveis.
3. Papel: “Veja outros projetos.” e link “Ver todos os projetos”, dois cards em grid. Referência seleciona os dois primeiros da coleção que não sejam o projeto atual; manter por padrão, sem inventar recomendação personalizada.
4. CTA específico conforme categoria, footer.

### 6.5 Serviços (/servicos)
1. Hero papel em duas colunas 1,27:0,85, gap 64 px; texto e dois CTAs à esquerda; colagem à direita. Subtítulo acessível, sem jargão técnico. Botão principal WhatsApp e secundário âncora #sites.
2. Branco: “Um site para cada objetivo.”, dois blocos lado a lado (Site institucional e Landing page) com borda superior, ícone em caixa azul névoa, título, texto e etiquetas de público/uso. Terceiro (Projetos personalizados) horizontal ocupa a largura, título/ícone à esquerda e texto/link à direita. Nada de cards repetitivos.
3. Papel: “Conheça meu trabalho.”, somente Verduras Guimarães e D.S.R. Gráfica, link catálogo filtrado em Sites institucionais.
4. Branco: “Desenvolvido com cuidado. Pensado para o seu negócio.” split de texto de abordagem e quatro benefícios em grid 2×2, linhas superiores e ícones discretos junto do título. Sem depoimentos, selos ou números não comprovados.
5. Névoa: “Da primeira conversa à publicação.” título/lead à esquerda (0,85fr), linha vertical dos cinco passos à direita (1,15fr), gap 64 px, marcadores azuis, intervalos 28 px, h3 23 px. Mobile sequência empilhada.
6. Branco: “Escolha a solução ideal para seu negócio.”, três planos de largura igual, gap 18 px, bordas finas, padding 29 × 26 px, preço 42 px, listas com check azul, botões alinhados no fim. Profissional com borda azul 2 px e fundo #F2F6FC, rótulo “Recomendado” (não “mais vendido”). Personalizado tem “A partir de”. Link de ajuda abaixo. Mobile três planos empilhados.
7. Papel: FAQ em split 0,7:1,3, gap 66 px; perguntas à direita com divisores e indicador +/− em azul. Sem caixas pesadas, conteúdo das respostas em 15 px. Mobile heading seguido dos itens.
8. CTA global (WhatsApp), footer.

### 6.6 Contato (/contato)
1. Papel: split 0,85:1,15, gap 70 px, alinhado no topo. À esquerda título expressivo “Vamos conversar.”, dois parágrafos de introdução, indicação de atendimento online e horário com ícone; à direita três linhas de contato com ícone, conteúdo e CTA no final. Divisores horizontais; título da linha 24 px, corpo 14 px, ícone em caixa névoa 42 px, botão mínimo 40 px visual (área clicável adequada). Mobile: ícone + conteúdo, botão abaixo alinhado ao texto; permitir quebra de e-mail.
2. Branco/divisor: “Conheça mais sobre meu trabalho.”, lead, links GitHub e **Baixar currículo** com ícones, estilo discreto conforme referência. Sem formulário. Footer.

## 7. Copywriting final — textos visíveis por seção

Textos extraídos da versão aprovada. Itálico abaixo identifica as ênfases editoriais da referência, não novos títulos. Os rótulos de organização desta especificação não devem transformar-se em kickers ou subtítulos adicionais no site.

### Home

**Hero — Desenvolvedor de *software.***

Desenvolvo aplicações web e sites profissionais, unindo tecnologia, experiência visual e atenção aos detalhes para transformar ideias em soluções digitais.

CTAs: **Conheça meus projetos** → /projetos; **Explore meus serviços** → /servicos.

**Projetos em destaque.**

Diferentes desafios, diferentes soluções. Conheça alguns dos projetos que representam minha atuação.

Link: **Ver todos os projetos**. Cards conforme seção 8.

**Muito além do *código.***

Minha jornada na tecnologia começou em 2022, quando encontrei no desenvolvimento de software a conexão entre lógica, criatividade e experiência visual.

Acredito na constância, no aprendizado contínuo e na importância de construir soluções com propósito. Busco levar esses valores para cada projeto, seja desenvolvendo uma aplicação ou criando a presença digital de um negócio.

Legenda: Murillo Ressineti · Guarulhos, SP. Link: **Conheça minha história**.

**Tecnologias com as quais trabalho.**

Minha atuação tem foco em Front-end, com conhecimentos que abrangem diferentes etapas do desenvolvimento de software.

Link: **Acesse meu GitHub**.

| Grupo | Texto |
|---|---|
| Front-end | HTML, CSS, JavaScript, React, TypeScript |
| Interfaces | Tailwind CSS, Vite |
| Back-end | Node.js, Express, APIs REST |
| Banco de dados | PostgreSQL, Prisma |
| Ferramentas | Git, GitHub, Docker, Figma |

Também utilizo inteligência artificial como apoio à análise, documentação e desenvolvimento, mantendo a atenção à qualidade e às decisões técnicas de cada projeto.

**Sua presença digital também merece *atenção aos detalhes.***

Desenvolvo sites institucionais e landing pages personalizados para empresas e profissionais que desejam apresentar seu trabalho, fortalecer sua credibilidade e facilitar o contato com seus clientes.

Cada projeto é pensado de acordo com a identidade, as necessidades e os objetivos do negócio.

CTA: **Conheça meus serviços**.

**Vamos construir algo juntos?**

Seja para colaborar em um time, desenvolver um novo projeto ou conversar sobre uma oportunidade, será um prazer conhecer sua ideia.

CTA: **Vamos conversar**.

### Sobre

**Prazer, sou *Murillo.***

Desenvolvedor de software, movido pela curiosidade e pela vontade de evoluir.

Minha jornada na tecnologia ganhou direção quando encontrei no desenvolvimento de software a conexão entre lógica, código e experiência visual. Ver uma interface tomar forma no navegador a partir do que construo em código foi o que despertou meu interesse pela área e, desde então, venho aprofundando meus conhecimentos em desenvolvimento web.

Acredito na constância como parte essencial da evolução. Busco desenvolver soluções bem construídas, organizadas e visualmente cuidadas, mas, acima de tudo, quero contribuir com produtos nos quais acredito e que possam gerar impacto positivo na vida das pessoas. É essa combinação entre propósito, aprendizado contínuo e atenção aos detalhes que direciona a carreira que venho construindo.

Link: **Acesse meu LinkedIn**. Legenda: Murillo Ressineti · Guarulhos, SP.

**Uma trajetória em *constante evolução.***

Cada etapa da minha vida profissional contribuiu para a construção do desenvolvedor que sou hoje.

| Ano | Título | Descrição |
|---|---|---|
| 2017 | Início da vida profissional | Iniciei minha trajetória profissional no setor cartorário, onde passei de jovem aprendiz a auxiliar e, posteriormente, escrevente. Essa experiência contribuiu para minha responsabilidade e organização. |
| 2022 | Primeiros passos na programação | Comecei a estudar lógica de programação e Python. Posteriormente encontrei no desenvolvimento web a conexão entre raciocínio lógico e criatividade visual. |
| 2024 | Aprofundamento em desenvolvimento web | Retomei minha formação Full Stack para consolidar fundamentos e ampliar meus conhecimentos. |
| 2025 | Transição para a área de tecnologia | Iniciei a graduação em Análise e Desenvolvimento de Sistemas no Mackenzie e passei a atuar na área de tecnologia no Instituto Jô Clemente. |
| 2026 | Consolidação técnica e atuação independente | Concluí minha formação Full Stack, aprofundei React e TypeScript, desenvolvi aplicações web e iniciei minha atuação freelancer. |

**Aprendizado contínuo.**

Combino formação acadêmica, estudos especializados e projetos práticos para ampliar minha capacidade de construir soluções de software.

| Status | Formação | Instituição |
|---|---|---|
| Em andamento | Análise e Desenvolvimento de Sistemas | Mackenzie |
| Concluída em 2026 | Formação Full Stack | Rocketseat |
| Concluída em 2026 | Formação IA para Devs | Rocketseat |

Link: **Baixar currículo**.

**Fora do *código.***

A tecnologia faz parte da minha vida, mas não define tudo o que sou. Fora do trabalho, encontro inspiração na música, nos esportes, nos games e nos momentos que compartilho com as pessoas importantes para mim.

- Música — A guitarra é uma das minhas formas favoritas de expressão.
- Treino — Foco, disciplina e saúde no dia a dia.
- Família — Os momentos que dão significado às minhas conquistas.
- Aprendizado — Leitura e desenvolvimento pessoal.
- Games — Histórias e experiências para os momentos de lazer.
- Esportes — Uma parte importante da minha rotina e dos meus interesses.

**Boas ideias começam com uma conversa.**

Estou aberto a conhecer pessoas, compartilhar experiências e colaborar em projetos que façam sentido.

CTA: **Entre em contato**.

### Projetos

**Projetos.**

Aplicações, sistemas e sites que representam minha evolução como desenvolvedor e minha maneira de transformar diferentes necessidades em soluções digitais.

Filtros: **Todos** · **Aplicações e sistemas** · **Sites institucionais**. Cards conforme a seção 8.

**Tem um projeto em mente?**

Estou aberto a novas oportunidades e desafios que envolvam desenvolvimento de software e experiências digitais.

CTA: **Vamos conversar**.

### Detalhes de projeto — textos compartilhados

Link: **Voltar aos projetos**. Título, metadados, lead e blocos: ver seção 8.

- Aplicações: **Acessar aplicação**, **Acessar repositório** (apenas com destino confirmado).
- Sites: **Visitar site**, **Conhecer meus serviços**.
- **Neste projeto** — título da navegação interna.
- **Veja outros projetos.** / **Ver todos os projetos**.
- CTA aplicações: **Vamos construir algo juntos?** — Estou aberto a novas oportunidades e desafios. Botão: **Vamos conversar**.
- CTA sites: **Vamos dar vida ao seu projeto?** — Conheça as possibilidades de desenvolvimento de um site para seu negócio. Botão: **Conhecer serviços**.

### Serviços

**Seu negócio, presente no *digital.***

Desenvolvo sites institucionais e landing pages personalizados para empresas e profissionais que desejam apresentar seu trabalho, fortalecer sua credibilidade e criar novas oportunidades de contato.

CTAs: **Solicitar orçamento** · **Conhecer projetos**.

**Um site para cada objetivo.**

Cada negócio possui necessidades diferentes. O desenvolvimento começa pela compreensão daquilo que você deseja comunicar e alcançar.

- **Site institucional:** Apresente sua empresa, seus produtos ou serviços e sua história em um ambiente digital profissional, facilitando o acesso às informações e aos canais de contato. Etiquetas: Pequenas empresas · Profissionais autônomos · Prestadores de serviços.
- **Landing page:** Uma página direcionada a um objetivo específico, como apresentar um serviço, divulgar uma oferta ou incentivar o visitante a entrar em contato. Etiquetas: Campanhas · Divulgação de serviços · Captação de contatos.
- **Projetos personalizados:** Desenvolvimento adaptado às necessidades de negócios que exigem uma estrutura mais abrangente ou funcionalidades específicas, com escopo definido individualmente. Link: **Vamos encontrar a solução ideal**.

**Conheça meu trabalho.**

Alguns dos negócios que já tiveram sua presença digital desenvolvida por mim.

Link: **Ver projetos de sites**. Cards Verduras Guimarães e D.S.R. Gráfica.

**Desenvolvido com cuidado. Pensado para *o seu negócio.***

Acredito que um site profissional deve ir além da aparência. Ele precisa representar a identidade do negócio, comunicar suas informações com clareza e proporcionar uma experiência de navegação agradável.

Conduzo cada projeto de maneira organizada, buscando compreender as necessidades do cliente e acompanhando o desenvolvimento até a publicação.

- **Personalização:** Cada site é pensado de acordo com a identidade, os objetivos e as necessidades do negócio.
- **Experiência responsiva:** Desenvolvimento adaptado à navegação em computadores, tablets e celulares.
- **Processo organizado:** Etapas definidas para facilitar o alinhamento e o acompanhamento do projeto.
- **Atendimento direto:** Comunicação com o profissional responsável pelo desenvolvimento do seu site.

**Da primeira conversa à *publicação.***

Um processo claro e organizado para que você saiba como seu projeto será conduzido, do início ao fim.

1. **Alinhamento inicial:** Conversamos sobre seu negócio, seus objetivos e as necessidades do projeto para definir a solução mais adequada.
2. **Estrutura e conteúdo:** Organizo as informações e defino a estrutura do site com base nas necessidades identificadas.
3. **Design personalizado:** Desenvolvo a proposta visual considerando a identidade, a personalidade e o posicionamento do seu negócio.
4. **Desenvolvimento:** Transformo a proposta aprovada em um site funcional, responsivo e preparado para publicação.
5. **Revisão e publicação:** Realizo a revisão final, os ajustes previstos e a publicação conforme as condições contratadas.

**Escolha a solução ideal para seu negócio.**

Diferentes possibilidades de contratação, de acordo com as necessidades e a complexidade de cada projeto.

**Essencial — R$ 497**

Para quem deseja iniciar sua presença digital com um site objetivo e profissional.

- Estrutura simplificada
- Apresentação do negócio
- Design responsivo
- Canal de contato

CTA: **Solicitar orçamento**.

**Profissional — R$ 897** · Recomendado

Para negócios que desejam uma presença digital mais completa e personalizada.

- Estrutura de conteúdo ampliada
- Identidade visual personalizada
- Design responsivo
- Interações conforme o projeto

CTA: **Solicitar orçamento**.

**Personalizado — A partir de R$ 1.500**

Para projetos que possuem necessidades específicas e exigem uma solução sob medida.

- Escopo definido individualmente
- Estrutura personalizada
- Funcionalidades conforme necessidade

CTA: **Conversar sobre meu projeto**.

Não sabe qual plano escolher? **Vamos conversar**.

**Dúvidas frequentes.**

Informações importantes para começar seu projeto com clareza.

- **O site será personalizado para meu negócio?**
  Sim. A estrutura, a identidade visual e os conteúdos são definidos considerando as características e os objetivos de cada projeto.
- **Meu site funcionará no celular?**
  Sim. O desenvolvimento considera a adaptação das páginas para computadores, tablets e celulares.
- **Quanto tempo leva para desenvolver um site?**
  O prazo depende do plano, da complexidade e da disponibilidade das informações. A previsão de entrega será definida na proposta comercial.
- **Preciso contratar um domínio e uma hospedagem?**
  Sim. O domínio é o endereço do site e a hospedagem permite que ele fique disponível online. As condições e custos são tratados durante a contratação.
- **Como funciona o pagamento?**
  As condições são definidas na proposta comercial e formalizadas antes do início do desenvolvimento.
- **Posso solicitar alterações durante o desenvolvimento?**
  Sim. As etapas de revisão e as condições para ajustes são estabelecidas de acordo com o plano contratado.
- **Existe atendimento após a publicação?**
  As condições de suporte pós-entrega são estabelecidas na contratação, considerando o escopo e o plano escolhido.

**Vamos dar vida ao seu projeto?**

Conte-me um pouco sobre seu negócio e o que você gostaria de construir.

CTA: **Solicitar orçamento pelo WhatsApp**.

### Contato

**Vamos *conversar.***

Seja para desenvolver um projeto, colaborar em um time ou conversar sobre novas possibilidades, estou aberto a conhecer sua ideia.

Escolha o canal de contato que for mais conveniente para você.

Atendimento online · 9h às 18h.

| Canal | Descrição | Informação | CTA |
|---|---|---|---|
| WhatsApp | Para conversar sobre projetos, serviços e novas oportunidades. | (11) 92830-3247 | Conversar |
| E-mail | Para propostas, oportunidades profissionais e contatos comerciais. | murillo@ressineti.com.br | Enviar e-mail |
| LinkedIn | Conecte-se comigo e acompanhe minha trajetória profissional. | — | Acessar |

**Conheça mais sobre meu trabalho.**

Explore meus projetos, códigos-fonte disponíveis e trajetória profissional.

Links: **Acessar GitHub** · **Baixar currículo**.

## 8. Conteúdo estruturado dos projetos

A mesma base de dados alimenta os destaques, catálogo, serviços, capas, relacionados e detalhes. A categoria serve ao filtro; o tipo é o metadado visível. Projetos de formação não devem ser apresentados como contratos profissionais. Os dois sites são projetos reais, porém não afirmar que ambos foram remunerados. O texto dos registros abaixo é o aprovado; não acrescentar clientes, resultados, números, funcionalidades ou tecnologias sem comprovação.

### 8.1 Help Desk

- Slug: `help-desk`
- Categoria: Aplicações e sistemas
- Tipo: Projeto de formação · Full Stack
- Tags: React, TypeScript, Node.js, PostgreSQL
- Descrição (card e lead): Sistema de gerenciamento de chamados, com diferentes perfis de usuários e regras de atendimento.

**Contexto**

Aplicação Full Stack que simula o funcionamento de uma plataforma de suporte técnico, permitindo a organização de chamados, serviços e diferentes perfis de usuários.

**Funcionalidades**

- Autenticação de usuários
- Gerenciamento de clientes e técnicos
- Abertura e acompanhamento de chamados
- Gerenciamento de serviços e status
- Configuração da disponibilidade dos técnicos

**Minha atuação**

Atuei no desenvolvimento do Front-end e do Back-end, trabalhando na construção das interfaces, regras de negócio, comunicação com a API e persistência dos dados.

**Tecnologias**

React, TypeScript, Vite, Tailwind CSS, Node.js, Express, Prisma, PostgreSQL e JWT.

**Desafios e aprendizados**

O desenvolvimento permitiu aprofundar meus conhecimentos na integração entre Front-end e Back-end, no gerenciamento de diferentes perfis e na construção de aplicações com regras de negócio interdependentes.

### 8.2 Refund

- Slug: `refund`
- Categoria: Aplicações e sistemas
- Tipo: Projeto de formação · Front-end
- Tags: React, TypeScript, Tailwind CSS, Axios
- Descrição (card e lead): Aplicação web para gerenciamento de solicitações de reembolso, integrada a uma API.

**Contexto**

Aplicação web desenvolvida para organizar solicitações de reembolso, permitindo cadastrar, consultar e gerenciar registros de despesas.

**Funcionalidades**

- Criação e consulta de solicitações
- Envio de comprovantes
- Filtros e paginação
- Integração com API REST

**Minha atuação**

Desenvolvi a interface em React e TypeScript, integrando suas funcionalidades a uma API disponibilizada pela Rocketseat.

**Tecnologias**

React, TypeScript, Tailwind CSS, Axios, React Hook Form e Zod.

**Desafios e aprendizados**

Aprofundei a construção de componentes reutilizáveis, a organização da interface por meio de um design system e a integração de funcionalidades com uma API.

### 8.3 Verduras Guimarães

- Slug: `verduras-guimaraes`
- Categoria: Sites institucionais
- Tipo: Projeto real · Site institucional
- Tags: React, TypeScript, Tailwind CSS
- Descrição (card e lead): Site institucional desenvolvido para apresentar a empresa e sua atuação no setor de hortifrúti.

**Contexto**

Projeto desenvolvido para a Verduras Guimarães, empresa do segmento de hortifrúti.

**Objetivo**

Criar uma presença digital profissional que apresentasse a empresa e facilitasse o acesso às informações sobre sua atuação.

**Solução desenvolvida**

Desenvolvimento de um site institucional alinhado à identidade visual da empresa, com organização dos conteúdos e adaptação da experiência para diferentes dispositivos.

**Minha atuação**

Fui responsável pela condução do projeto de desenvolvimento web, desde o alinhamento das necessidades do cliente até a implementação do site, em colaboração com uma profissional de design.

**Tecnologias**

React, TypeScript e Tailwind CSS.

### 8.4 D.S.R. Gráfica

- Slug: `dsr-grafica`
- Categoria: Sites institucionais
- Tipo: Projeto real · Site institucional
- Tags: React, TypeScript, Tailwind CSS
- Descrição (card e lead): Site profissional para apresentação de soluções e serviços gráficos.

**Contexto**

Projeto desenvolvido para apresentar a D.S.R. Gráfica e seus serviços por meio de uma presença digital profissional.

**Objetivo**

Apresentar os serviços da gráfica e facilitar o acesso às informações e aos canais de contato.

**Solução desenvolvida**

Desenvolvimento de um site responsivo, alinhado à identidade da empresa e direcionado à apresentação de suas soluções e canais de contato.

**Minha atuação**

Trabalhei no desenvolvimento e na publicação do site, transformando as necessidades da empresa e sua identidade visual em uma experiência web funcional, com participação de uma profissional de design.

**Tecnologias**

React, TypeScript, Vite e Tailwind CSS.

### 8.5 Hair Day

- Slug: `hair-day`
- Categoria: Aplicações e sistemas
- Tipo: Projeto de formação
- Tags: React, TypeScript, Tailwind CSS
- Descrição (card e lead): Aplicação web para organização de agendamentos de serviços.

**Contexto**

Aplicação para organizar a agenda de serviços, clientes e horários disponíveis ao longo do dia.

**Funcionalidades**

- Agendamento de serviços
- Seleção de data e horário
- Organização da agenda por períodos

**Minha atuação**

Desenvolvi a interface web com React e TypeScript, utilizando componentes e formulários.

**Tecnologias**

React, TypeScript e Tailwind CSS.

**Desafios e aprendizados**

Prática de componentização, organização de formulários e tratamento da agenda.

### 8.6 Agenda Petshop

- Slug: `agenda-petshop`
- Categoria: Aplicações e sistemas
- Tipo: Projeto de formação
- Tags: HTML, CSS, JavaScript
- Descrição (card e lead): Aplicação para gerenciamento de agendamentos de serviços para pets.

**Contexto**

Aplicação web para organizar agendamentos de serviços de petshop.

**Funcionalidades**

- Cadastro de agendamentos
- Controle de horários
- Organização de atendimentos por período do dia

**Minha atuação**

Desenvolvi a aplicação web utilizando HTML, CSS e JavaScript.

**Tecnologias**

HTML, CSS e JavaScript.

**Desafios e aprendizados**

Prática de fundamentos web e organização das informações da agenda.

## 9. Recursos visuais e materiais

Utilizar os assets já existentes no repositório e solicitar os originais ausentes. A referência inclui recortes comprimidos e imagens embutidas para demonstrar enquadramento; não é necessário copiá-los literalmente como assets finais. Não gerar retratos fictícios de Murillo, screenshots falsos ou fotos de clientes sem autorização.

| Recurso | Aplicação | Requisito |
|---|---|---|
| Logo MR horizontal original (Logo.webp ou vetor original) | Header e footer | Símbolo #3171C6 e escrita #1F1F1D no claro; variante dark com escrita clara e símbolo azul intacto |
| Foto autenticada de Murillo trabalhando no computador | Home seção Muito além do código e Sobre conforme referência | Original em alta resolução, adaptar recorte sem deformar |
| Seis fotos pessoais: guitarra, treino, família, leitura/aprendizado, games, esportes | Fora do código | Preservar conteúdo e enquadramento; validar autorização de pessoas que aparecem |
| Screenshots desktop e mobile dos seis projetos, 12 capturas ao menos | Capas e colagem | Capturas reais, de preferência obtidas da aplicação/site na versão a ser apresentada; dados fictícios de demonstração sem expor informações de terceiros |
| Screenshot da listagem de reembolsos | Detalhe Refund | Imagem real, legível, conforme prévia |
| Ícones Phosphor Regular | Navegação, serviços, contato, CTAs | Biblioteca única consistente; não rasterizar |
| PDF de currículo atualizado | Sobre e Contato | Um único arquivo com destino funcional, sem informações privadas desnecessárias |
| Favicon | Navegador | Monograma MR original; versão PNG/ICO ou SVG fornecido pelo cliente |
| Imagem de compartilhamento | SEO/OG | Sugestão: identidade MR e elementos editoriais da Home, sem afirmar serviços ou conquistas não previstos |

Usar formatos WebP/AVIF quando adequados, largura/altura intrínsecas, srcset/sizes e recortes CSS responsivos. Preservar a transparência da logo. Para composição de capas, evitar embutir screenshot gigante como base64 no bundle. Usar nomes de arquivos sem espaços e uma organização coerente com o template.

## 10. Funcionalidades, interações e destinos

- Menu mobile: botão acessível “Menu”, ícone List e estado aberto/fechado, aria-expanded e aria-controls. Abre abaixo do header, fundo papel, linha inferior, links em coluna. Fecha ao navegar, ao pressionar Escape e (sugestão) ao clicar fora. Gerenciar foco sem prender usuário caso não seja modal.
- Filtros: seleção exclusiva, todos inicial, renderização reativa sem recarregar; manter metadados e ordem. Usar botão com aria-pressed. A URL /projetos?categoria=sites abre com Sites institucionais selecionado; recomendação: também aceitar categoria=aplicacoes e sincronizar URL para compartilhamento/voltar no histórico. Categoria inválida cai em Todos. Sem página vazia para dados válidos.
- Cards: navegação para /projetos/:slug. Links de detalhes externos somente quando endereço real confirmado; se inexistente ou pendente, omitir CTA indisponível em produção em vez de simular link. A referência contém botões desativados e uma nota de teste que não devem ir ao ar.
- Links de âncora: na página Serviços “Conhecer projetos” vai a #sites; em detalhe “Neste projeto” leva ao heading correspondente por id estável. Navegação por rota começa no topo; âncoras preservam o alvo. Botão voltar do detalhe leva a Projetos, podendo preservar filtro anterior se seguro (sugestão).
- FAQ: acordeão semântico, perguntas clicáveis por teclado, + em fechado e − em aberto; padrão fechado; permitir abertura independente como na referência. Preferir details/summary ou componente acessível equivalente.
- Currículo: link para PDF real, download (com atributo download quando same-origin) ou abertura segura conforme o arquivo. Texto visível “Baixar currículo” com ícone DownloadSimple. Apenas no bloco de formação em Sobre e bloco de links em Contato. Sem modal de demonstração, sem hero, header, footer ou CTA global.
- Contato e orçamento: links externos diretos, sem formulário ou pagamento. Abrir externo de forma previsível; se usar nova aba, rel="noopener noreferrer" e aviso acessível quando necessário.

### Destinos de contato aprovados

| Canal | URL |
|---|---|
| WhatsApp | https://wa.me/5511928303247 |
| E-mail | mailto:murillo@ressineti.com.br |
| LinkedIn | https://www.linkedin.com/in/murilloressineti/ |
| GitHub | https://github.com/murilloressineti/ |

Mensagem de orçamento da prévia, codificada na query text do WhatsApp: “Olá, Murillo! Conheci seu trabalho pelo portfólio e gostaria de conversar sobre o desenvolvimento de um site para meu negócio.”

Nos planos usar: “Olá, Murillo! Gostaria de conversar sobre o plano Essencial.”, “Olá, Murillo! Gostaria de conversar sobre o plano Profissional.” e “Olá, Murillo! Gostaria de conversar sobre o plano Personalizado.”.

**Sugestão de implementação:** na página Contato, usar WhatsApp sem mensagem pré-preenchida comercial ou com saudação neutra para não presumir interesse em sites de recrutadores. Em Serviços manter mensagem comercial contextual. Validar telefone, e-mail e URLs finais antes de publicar.

## 11. Responsividade e comportamento de layout

Reproduzir os breakpoints da prévia em aproximadamente 1020 px e 760 px, com adaptação específica de hero até 420 px. Não implementar um layout mobile separado; mesma estrutura semântica com reflow. Os pontos de corte poderão ser ajustados em poucos pixels apenas para evitar colisões.

| Largura | Comportamento |
|---|---|
| >1020 px | container 1184 px, gutters 48 px, navegação desktop, grids conforme seção 6 |
| 761–1020 px | gutters 32 px, gaps split 38 px, header gap 16 px/nav 18 px, logo 185 px; reduzir sidebar para 200 px, detail gap 36 px; colagem 260 px; preço 34 px; ajustar header ou antecipar menu se houver colisão |
| ≤760 px | gutters 20 px; header 70 px; menu recolhido; hero de serviços padding 48/62 px; grids/splits de projetos, detalhes, serviços, contato e FAQ em uma coluna; gaps 34 px; tabelas tecnologia 115 px + restante; timeline compacta; educação e planos em coluna; galeria de fotos em duas; footer marca full width e duas colunas de links; CTA empilhado; preço 44 px |
| ≤420 px | hero Home CTAs em coluna, máximo 320 px; garantir texto, filtros, e-mail e botões sem overflow; links do footer podem quebrar |

Testar pelo menos 320, 375, 390, 430, 768, 1024, 1440 e 1920 px (recomendação de QA), incluindo zoom 200%, orientação horizontal e texto longo. Larguras não devem resultar em cortes de título, troca indesejada da palavra serifada, captions sobrepostos, imagens achatadas ou elementos fora da viewport. Não usar min-width fixo nos grids. Em mobile, imagens e textos devem manter a ordem de leitura; proteger proporções das capas.

## 12. Movimento e interações

Movimento subordinado à leitura; nenhuma animação deve bloquear acesso a conteúdo.
- Entrada de rota da referência: fade/translateY de 5 px, 320 ms ease-out; opcional manter efeito leve, sem page loader artificial.
- Botões: background/color/transform 200 ms; hover translateY(-2 px). Links: transição de cor/borda 200 ms. Ícones sem loop.
- Capa: no hover, desktop desloca -2 px horizontal/-3 px vertical; celular +2 px/-5 px, 280 ms cubic-bezier(0.22, 0.68, 0.35, 1). Sem efeito em telas touch; não aplicar rotação ou zoom agressivo à interface.
- Tags: 180 ms suave em background-color, border-color e color, apenas hover real.
- FAQ: estado do indicador e abertura clara; transição curta opcional e sem atrasar conteúdo.
- Preferir transições CSS. Se já houver lib de animação compatível, reutilizar apenas onde necessário. Não adicionar dependência pesada para microinterações.
- prefers-reduced-motion: remover deslocamentos, animações e smooth scrolling; conteúdo imediatamente visível. Nunca depender de hover para revelar informação essencial.

## 13. Implementação técnica — requisitos e sugestões (sem código)

**Requisitos definidos:** React, TypeScript, Vite, Tailwind CSS, reaproveitar template e biblioteca de rotas existentes. Não migrar stack por conveniência. Identificar regras e convenções do repositório, versões de pacote, componentes, fontes, configuração Tailwind, assets e rotas antes de alterar. Preservar comportamento funcional existente além dos ajustes aprovados.

**Sugestões, adaptáveis ao repositório:**
- Utilizar tokens globais via CSS vars e Tailwind (sem duplicar HEX em dezenas de componentes). CSS específico para composição de capa e galeria quando classes utilitárias isoladas reduzirem a clareza.
- Componentes compartilhados: RootLayout/Header/Footer, Section/Container, SectionHeading, Button/Link, ProjectCard/ProjectCover/TechTag, SectionCTA, Portrait, menu, timeline, itens FAQ e plano. Evitar abstrair layouts distintos em um único componente genérico.
- Dados tipados centralizados: projeto com slug, categoria, tipo, descrição, blocos, tags, assets, variantes de capa e links opcionais; configuração de contato/links; planos e FAQ. Preferir dados e componentes estáticos simples a CMS ou backend.
- Usar o padrão existente de rotas e troca de metadados. Não copiar o script monolítico, o estado global improvisado, base64 e o hash routing do protótipo. Não introduzir dependência nova se o template já oferece a funcionalidade.
- Reutilizar o comando de instalação, gerenciador de pacote e lockfile existentes. Trabalhar na branch indicada pelo responsável; não atualizar dependências sem necessidade. Validar build, TypeScript e lint configurados antes de entregar. Não publicar sem autorização.

## 14. SEO, acessibilidade e performance

### SEO

- H1 único por página; heading hierarchy sem saltos arbitrários; idioma pt-BR. URLs limpas e legíveis, títulos e descrições por rota, canonical absoluto para domínio confirmado; filtro query canônica para /projetos.
- Metadados abaixo são sugestões editoriais (não novas afirmações sobre a pessoa):

| Rota | Title sugerido | Description sugerida |
|---|---|---|
| / | Murillo Ressineti — Desenvolvedor de software | Aplicações web e sites profissionais, unindo tecnologia, experiência visual e atenção aos detalhes. |
| /sobre | Sobre — Murillo Ressineti | Minha trajetória, formação e interesses como desenvolvedor de software. |
| /projetos | Projetos — Murillo Ressineti | Conheça aplicações, sistemas e sites institucionais que representam minha atuação. |
| /projetos/:slug | [Nome do projeto] — Murillo Ressineti | Usar descrição real do projeto da seção 8. |
| /servicos | Criação de sites institucionais e landing pages — Murillo Ressineti | Sites personalizados para empresas e profissionais. Conheça os projetos, o processo de desenvolvimento e as opções de contratação. |
| /contato | Contato — Murillo Ressineti | Entre em contato para conversar sobre projetos, serviços ou oportunidades profissionais. |

- Open Graph e Twitter Card com imagem válida, título/descrição coerentes e URLs absolutas. sitemap.xml apenas das rotas publicadas e robots.txt adequado; 404 não indexável. Sugestão: JSON-LD Person/WebSite com dados verificáveis, sem avaliações, localização específica ou qualificações inventadas.
- SPA Vite: avaliar estratégia de pré-render/HTML por rota caso necessária para indexação e compartilhamento, sem alterar a stack sem acordo. Metadados client-side sozinhos podem não bastar a certos crawlers. Verificar como o host entrega as rotas e status do 404.
- Não prometer posições em mecanismos de busca.

### Acessibilidade

Alvo WCAG 2.2 AA, com verificação real de contraste (mínimo 4,5:1 para texto normal, 3:1 para texto grande e componentes relevantes), em particular sobre névoa, tags hover, textos do footer e o azul. Não usar azul #3171C6 como única distinção de informação; priorizar action para texto.
- Landmarks header/nav/main/footer, link “Ir para o conteúdo” visível ao foco, aria-current, headings e listas semânticas.
- Teclado completo e foco visível de 3 px azul com offset 5 px, sem remover outline. Área de toque preferencial ≥44 × 44 px; preservar a composição por padding/hit area quando visual menor.
- Ícones decorativos aria-hidden; botões com ícone e sem texto têm accessible name. Imagem relevante com alt específico, decorativa com alt vazio; descrever screenshot pelo conteúdo e contexto sem repetir título. Não usar cor, posição ou hover como únicos indicadores.
- FAQ e filtro comunicam estado por semântica e aparência; menu mobile e navegação funcionam em leitor de tela. Evitar links de imagens duplicados/tabulação redundante.
- PDF de currículo acessível se possível; não ocultar informações essenciais exclusivas do PDF. Suporte a reduced motion e zoom. Validar manualmente teclado, VoiceOver/NVDA disponível e contraste.

### Performance

- Priorizar recursos reais otimizados, lazy loading abaixo da dobra, dimensionamento intrínseco e fonte com font-display: swap. Evitar preload indiscriminado; carregar apenas recursos críticos. Manter hero Home leve por ser tipográfica.
- Compressão e dimensionamento de screenshots e fotos, cache adequado, imports de ícones individualizados e evitar dependências desnecessárias. Revisar bundle, console e rede em build de produção, não só em dev.
- Sugestões de metas de validação: LCP ≤2,5s, INP ≤200ms, CLS ≤0,1 em condições representativas; Lighthouse mobile como diagnóstico (objetivo ≥90 nas categorias quando viável). Não tratar resultados de laboratório como promessa.

## 15. Critérios de aceitação e validação

### Fidelidade visual
- [ ] Visual comparado lado a lado com HTML V3 em desktop e mobile; todas as páginas pertencem à mesma linguagem.
- [ ] Hero inicial tipográfica, sem foto, saudação “Olá”, currículo ou badge; duas ações, tratamento serifado preservado.
- [ ] Logo original, #3171C6 no símbolo e variante escura legível. Fundo papel/bege, planos branco/névoa, footer escuro e CTA claro.
- [ ] Seis thumbnails próprias com cores e posicionamentos descritos, screenshots autênticos e DSR invertido; capas reutilizadas consistentemente. Tags neutras, mudança de cor apenas em hover.
- [ ] Preservadas composições editoriais: timeline, galeria humana, tabela de tecnologias, collage de serviços, processo vertical, preços e FAQ; não convertidas em cards genéricos.
- [ ] Phosphor Regular consistente, sem emojis; espaçamento, tipos e hierarquia coerentes, sem clipping ou textos decorativos adicionais.

### Conteúdo e fluxo
- [ ] Todas as rotas e seis detalhes implementados; nenhum projeto de formação apresentado como cliente pago.
- [ ] Textos iguais aos da seção 7/8, salvo correções factuais aprovadas; sem claims, depoimentos ou números inventados.
- [ ] Home exibe quatro projetos na ordem definida. Filtros mostram seis/todos, quatro aplicações, dois sites; link comercial abre filtro de sites; detalhes exibem os blocos e ações corretos.
- [ ] “Baixar currículo” existe somente em Sobre (após formação) e Contato (links de perfil), funciona com PDF fornecido. Não aparece em Home, header ou footer.
- [ ] CTAs de Serviços e planos direcionam ao WhatsApp com mensagens correspondentes; Contato oferece canais verificados; todos os links reais funcionam e placeholders do protótipo removidos.
- [ ] Sobre preserva trajetória, formação e fotos; serviços e planos têm valores/condições conferidos antes de produção.

### Qualidade técnica
- [ ] Navegação direta e refresh em todas as rotas; fallback deploy/404 coerentes; mobile menu, filtro, FAQ, âncoras e histórico funcionar.
- [ ] Responsividade testada nos tamanhos definidos; ausência de scroll horizontal, layout shift excessivo ou conteúdo oculto.
- [ ] Navegação por teclado e foco, semântica, contrastes, alt text, reduced motion e zoom avaliados.
- [ ] SEO por rota, compartilhamento, sitemap/robots e assets conferidos.
- [ ] Build/lint/typecheck do projeto passam conforme scripts disponíveis; console sem erro e sem requests quebradas; dados sensíveis ausentes das capturas.
- [ ] Revisão final pelo responsável antes de publicação.

## 16. Pendências e definições a confirmar

A especificação diferencia a proposta visual aprovada da validação factual/operacional pré-publicação. Não preencher itens faltantes por suposição.

| Pendente | Providência |
|---|---|
| Logo original e fontes | Localizar no repositório ou solicitar arquivo oficial e licenças; validar a serifada final frente à referência. |
| Fotos originais e screenshots | Localizar os originais de cada item da seção 9; produzir capturas reais faltantes. As capas da prévia são demonstrações de composição, não garantia de resolução final. |
| Currículo | Confirmar PDF atual, nome/caminho e conteúdo; não disponibilizar uma versão desatualizada ou falsa. |
| Links de projetos | Verificar endereços de cada aplicação, repositório e site publicado com Murillo; nenhum endereço individual foi confirmado no protótipo. Caso o recurso não exista, omitir o CTA correspondente. |
| Contatos | Confirmar número, e-mail, links sociais, horário 9h às 18h e dias aplicáveis, antes de publicar. Não afirmar atendimento diário. |
| Planos e contratação | Validar os valores exibidos na V3 (Essencial R$ 497, Profissional R$ 897, Personalizado a partir de R$ 1.500), itens incluídos e compatibilidade com catálogo/proposta/contrato vigente. Sem alterar valores silenciosamente. Prazos, domínio, hospedagem, revisões e suporte seguem condições contratadas; sem garantias adicionais. |
| Dados dos projetos | Conferir stack, role e autorização de screenshots dos clientes, sobretudo caso haja diferenças entre portfólio atual e versão aprovada. No Refund, manter explícito que a API foi fornecida na formação quando aplicável. |
| Ambiente de publicação | Confirmar host atual, regras de roteamento, domínio canônico, versões do template, redirecionamentos e eventual estratégia de pré-render. |
| Decisões opcionais | Metadados sugeridos, analytics (não previsto; só com autorização), mensagem neutra para WhatsApp Contato, organização técnica e rota 404. |

**Instrução de execução para Codex:** leia esta especificação e tenha acesso ao HTML V3 aprovado e aos assets do repositório. O documento é o contrato funcional e de conteúdo; o HTML é a referência visual primária, com a exceção expressa do currículo. Se o template ou materiais não permitirem fidelidade, sinalize a limitação e proponha ajuste pontual antes de descaracterizar o design. Não implantar funcionalidades fora do escopo nem alterar conteúdos factuais por conta própria.
