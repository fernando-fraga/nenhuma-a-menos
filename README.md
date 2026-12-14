# Nenhuma Luana a Menos

Memorial digital em homenagem a Luana Barbosa dos Reis (1981–2016): sua vida, sua memória e a luta por justiça.

## Como rodar

```powershell
npm install
npm run dev       # desenvolvimento em http://localhost:4321/nenhuma-a-menos/
npm run build     # gera o site estático em dist/
npm run preview   # serve o build em http://localhost:4322/nenhuma-a-menos/
```

Requer Node 22 ou superior.

## Publicação

O site é publicado no GitHub Pages em **https://fernando-fraga.github.io/nenhuma-a-menos/**.
Cada push na branch `main` gera e publica o site automaticamente (`.github/workflows/deploy.yml`);
o andamento aparece na aba **Actions** do repositório.

Na primeira vez é preciso ativar o Pages: **Settings → Pages → Build and deployment → Source:
GitHub Actions**. Depois disso, rode o workflow de novo (Actions → "Publicar no GitHub Pages" →
Run workflow) ou faça um novo push.

## Estrutura

```
src/
  conteudo/          ← TODO o conteúdo editável do site
    site.ts            título, descrição, nome e datas, link da vaquinha
    manifesto.ts       as cinco palavras (com um fato de cada) e as palavras de ordem da faixa
    acontecimentos.ts  linha do tempo (ordem pela data, não pela posição no arquivo)
    marcos.ts          marcos principais do indicador de progresso
    fotos.ts           registro das fotografias (alt, legenda, crédito)
    biografia.ts       seção "A história de Luana"
    publicacoes.ts     acervo bibliográfico
    citacoes.ts        citações (sempre com autor e fonte)
    mobilizacao.ts     seção "A luta por justiça continua"
    tipos.ts           formato de cada tipo de conteúdo
  assets/acervo/     fotografias copiadas do material de referência
  components/        uma seção por componente (Abertura, Palavras, Historia, LinhaDoTempo,
                     Acervo, Mobilizacao com Faixa, Rodape) e Foto
  scripts/           linha do tempo horizontal, carrossel, entradas e obturador
  styles/global.css  paleta, tipografia (Anton + Work Sans) e base visual
docs/
  analise-inicial.md análise dos materiais, inconsistências e lacunas
  referencias/       cópias do briefing e da planilha (os originais ficam intactos)
```

## Direção visual

O memorial se veste como os impressos do próprio movimento: a faixa pintada à mão, o panfleto
da caminhada, o lambe-lambe. Campos chapados de vinho, marfim, areia e preto; letras comprimidas
(Anton) em caixa alta; nenhum gradiente, sombra ou ornamento.

- **Abertura:** um cartaz. O nome gritado no campo vinho e o retrato de Luana colado em arco sobre a emenda.
- **Palavras:** Mulher. Negra. Lésbica. Mãe. Resistência., uma por linha, como as linhas de um cartaz.
- **Linha do tempo:** a vida no marfim; a partir de 13/04/2016 a trilha entra no campo preto da memória.
- **Faixa:** as palavras de ordem dos atos correndo de borda a borda (com botão de pausa).
- **A luta:** muro de lambe-lambes em preto e branco e o cartão de resposta da vaquinha.
- **Rodapé:** o nome do movimento em blocos de alturas diferentes, como placas erguidas numa caminhada.

## Tarefas comuns

- **Trocar a foto do hero:** coloque a imagem em `src/assets/luana/` e, em `src/conteudo/fotos.ts`, importe-a e adicione `src` a `luanaDiploma` (removendo `provisoria`). A mesma foto aparece na transição da linha do tempo.
- **Novo acontecimento:** adicione um objeto em `acontecimentos.ts`. O marco é deduzido pelo ano. Com `periodo: 'memoria'`, as fotos aparecem em preto e branco automaticamente.
- **Link da vaquinha:** preencha `vaquinhaUrl` em `site.ts`.
- **Publicar sem as marcações de provisório:** `mostrarMarcacoesProvisorias: false` em `site.ts`, só depois de revisar todo o conteúdo.
- **Domínio próprio:** em `astro.config.mjs`, troque `site` pelo domínio e apague `base`; atualize `url` em `site.ts` e configure o domínio em Settings → Pages.

## Comportamento da linha do tempo

- Telas a partir de 900 × 560 px, sem preferência por movimento reduzido: o scroll vertical move a narrativa na horizontal (GSAP ScrollTrigger). Há indicador de marcos clicável, botões anterior/próximo e setas do teclado, e o foco em um link traz o acontecimento à tela.
- Celular, movimento reduzido ou sem JavaScript: lista vertical com atalhos por marco. Nenhum bloqueio de scroll.
- 13 de abril de 2016: a fotografia passa gradualmente para o preto e branco conforme o scroll e recupera a cor ao voltar.

## Pendências de conteúdo

Ver `docs/analise-inicial.md`, seções 4 e 6. Em resumo:

1. Foto original de Luana com o diploma (hero, imagem de compartilhamento `public/compartilhamento.png` e transição da linha do tempo).
2. Situação processual atual (acontecimento "Dias atuais").
3. Link atual da vaquinha.
4. Autoria, datas e autorizações das fotografias.
5. Autores e anos das publicações.
6. Texto biográfico definitivo, depoimentos e o desenho de "O Direito do Olhar".
7. Divergências de datas (saída da prisão em 2006 ou 2009; arquivamento em janeiro ou fevereiro de 2017).
8. Créditos, organizações responsáveis e contato do rodapé.
