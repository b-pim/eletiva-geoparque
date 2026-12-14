# Expedição Geoparque Corumbataí

Jogo de navegação top-down em pixel art para a culminância da Eletiva Geoparque Corumbataí, da E.E. Silvia Aparecida Bueno Ortolan — Ipeúna/SP.

O jogador percorre o mapa, visita cinco campos de estudo e abre cards com relatos dos alunos, fotos, localização e uma síntese geológica revisada.

## Como abrir

Não precisa instalar nada nem usar servidor.

1. Abra `index.html` no navegador.
2. Clique em **Iniciar expedição**.
3. Para jogar novamente, use **Recomeçar do zero** ou **Jogar novamente** na tela final.

Também funciona publicado no GitHub Pages. O progresso fica salvo no `localStorage` do navegador.

## Controles

| Ação | Teclado | Celular |
| --- | --- | --- |
| Andar | Setas ou WASD | Direcional na tela |
| Abrir card | E, Enter ou Espaço | Botão A |
| Fechar janelas | Esc | Botão × |
| Ajuda | ? ou / | Botão ? |
| Som | Botão ♪ | Botão ♪ |
| Tela cheia | F ou botão ⛶ | Botão ⛶ |
| Ajustar marcadores | M | — |

## Campos

1. **Campo 1 — Assistência** (Rio Claro/SP): Formação Irati, calcário, folhelho pirobetuminoso, sílex e fósseis de mesossauro.
2. **Campo 2 — Cuesta do Índio** (Ipeúna/SP): arenitos Pirambóia/Botucatu, relevo de cuesta e nascentes.
3. **Campo 3 — Salto do Altarúgio** (Ipeúna/SP): diabásio, diques e soleiras da Formação Serra Geral.
4. **Campo 4 — Trilha do Vagalume** (Ipeúna/SP): arenitos do antigo deserto e o paredão Cara do Índio.
5. **Campo 5 — Morro do Cuscuzeiro** (Analândia/SP): arenitos Botucatu e basalto da Formação Serra Geral, um morro-testemunho.

## Estrutura

```text
jogo/
├── index.html
├── css/estilo.css
├── js/
│   ├── dados.js       textos, relatos, geologia, fotos e posições
│   ├── entrada.js     teclado e controles de toque
│   ├── ui.js          cards, abas, fotos, ajuda e tela final
│   └── jogo.js        mapa, personagem, câmera, progresso e som
├── assets/
│   ├── mapa/mapa.jpg
│   ├── personagem/player.png
│   └── fotos/campo1..campo5/
└── ferramentas/preparar_assets.py
```

## Ajustar os marcadores

As posições atuais são provisórias. Para conferir no mapa:

1. Entre no jogo e pressione **M**.
2. Clique em um marcador para selecioná-lo.
3. Clique no ponto correto do mapa para reposicioná-lo.
4. Use **Copiar posições** e atualize os valores de `posicao` em `js/dados.js`.

O modo de ajuste não altera `js/dados.js` automaticamente; as mudanças valem só até recarregar a página.

## Fotos

As fotos foram convertidas dos registros da eletiva e organizadas em `assets/fotos/campo1..campo5/`. Foram incluídas todas as fotos disponíveis nas pastas dos grupos; os PDFs digitalizados e o vídeo `.MOV` não foram usados. É possível que haja fotos repetidas ou de baixa qualidade entre grupos — a seleção pode ser refinada depois.

- Campo 1: 16 fotos
- Campo 2: 4 fotos
- Campo 3: 4 fotos
- Campo 4: 24 fotos
- Campo 5: 16 fotos

Para trocar uma foto, substitua o arquivo mantendo o mesmo nome ou edite a lista `fotos` do campo em `js/dados.js`. Antes de publicar, confirme as autorizações de uso de imagem dos estudantes e responsáveis.

## Publicar no GitHub Pages

1. Envie a pasta `jogo/` para o repositório.
2. No GitHub, abra **Settings → Pages**.
3. Escolha a branch principal e a pasta raiz do site.
4. Se o jogo ficar em uma subpasta, o endereço será parecido com `https://usuario.github.io/repositorio/jogo/`.

O jogo não usa CDN, bibliotecas externas, build ou servidor. Todos os arquivos são locais.

## Créditos

**Aplicativo:** desenvolvido por Profº Bruno Pim (Física — E.E. Silvia Aparecida Bueno Ortolan).

**Eletiva Geoparque Corumbataí:** Profº Gabriel Duque (Geografia — E.E. Silvia Aparecida Bueno Ortolan), Profº Bruno Pim (Física — E.E. Silvia Aparecida Bueno Ortolan), Profº Rodolfo Schiavon (Geologia — UNESP Rio Claro) e Profº Matheus Lisboa (Geologia — UNESP Rio Claro).

E.E. Silvia Aparecida Bueno Ortolan — Ipeúna/SP

Os relatos pertencem aos estudantes e grupos da eletiva. A aba **Geologia** apresenta a informação revisada para estudo.
