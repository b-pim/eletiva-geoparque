(function () {
  "use strict";

  var dados = window.GEOPARQUE;
  var CHAVE_VISITADOS = "geoparque_corumbatai_visitados_v1";
  var CHAVE_SOM = "geoparque_corumbatai_som_v1";
  var MARGEM = 18;

  var canvas = null;
  var ctx = null;
  var mapaImg = null;
  var spriteImg = null;

  var dpr = 1;
  var viewW = 0;
  var viewH = 0;
  var zoom = 2.2;
  var camera = { x: 0, y: 0 };

  var player = {
    x: dados.inicio.x,
    y: dados.inicio.y,
    dir: "baixo",
    moving: false,
    animT: 0
  };

  var visitados = new Set();
  var pertoDe = null;
  var rodando = false;
  var pausado = false;
  var loopAtivo = false;
  var overlays = new Set();

  var debug = false;
  var debugSelecionado = null;
  var ultimoTempo = 0;
  var tempoPasso = 0;

  var somAtivo = true;
  var audioCtx = null;

  var posicoesOriginais = dados.campos.map(function (campo) {
    return {
      id: campo.id,
      x: campo.posicao.x,
      y: campo.posicao.y
    };
  });

  var J = {};

  function iniciarAplicacao() {
    canvas = document.getElementById("canvas");
    ctx = canvas.getContext("2d", { alpha: false });

    Entrada.ligarBotoesToque();
    UI.init(J);

    carregarPreferencias();
    carregarVisitados();
    UI.atualizarProgresso(visitados);
    UI.atualizarSom(somAtivo);

    window.addEventListener("resize", redimensionar);
    window.addEventListener("orientationchange", redimensionar);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        Entrada.reset();
      }
      ultimoTempo = performance.now();
    });

    canvas.addEventListener("pointerdown", aoClicarCanvas);

    redimensionar();
    precarregar();
  }

  function precarregar() {
    UI.atualizarBarra(0.08, "Carregando mapa...");

    carregarImagem(dados.mapa)
      .then(function (imagem) {
        mapaImg = imagem;
        UI.atualizarBarra(0.62, "Carregando personagem...");
        return carregarImagem(dados.sprite);
      })
      .then(function (imagem) {
        spriteImg = imagem;
        UI.atualizarBarra(1, "Tudo pronto!");
        renderizar();
        window.setTimeout(function () {
          UI.mostrarInicio();
        }, 220);
      })
      .catch(function () {
        UI.atualizarBarra(1, "Não foi possível carregar todos os arquivos.");
        window.setTimeout(function () {
          UI.mostrarInicio();
        }, 600);
      });
  }

  function carregarImagem(src) {
    return new Promise(function (resolve) {
      var imagem = new Image();
      imagem.onload = function () {
        resolve(imagem);
      };
      imagem.onerror = function () {
        resolve(null);
      };
      imagem.src = src;
    });
  }

  function redimensionar() {
    if (!canvas) {
      return;
    }

    viewW = canvas.clientWidth || window.innerWidth;
    viewH = canvas.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.max(1, Math.round(viewW * dpr));
    canvas.height = Math.max(1, Math.round(viewH * dpr));

    zoom = viewW < 700 ? 1.8 : 2.2;

    atualizarCamera();
    renderizar();
  }

  function atualizarCamera() {
    var larguraVisivel = viewW / zoom;
    var alturaVisivel = viewH / zoom;
    var larguraMundo = dados.mundo.largura;
    var alturaMundo = dados.mundo.altura;

    var alvoX = player.x - larguraVisivel / 2;
    var alvoY = player.y - alturaVisivel / 2;

    if (larguraVisivel >= larguraMundo) {
      camera.x = (larguraMundo - larguraVisivel) / 2;
    } else {
      camera.x = limitar(alvoX, 0, larguraMundo - larguraVisivel);
    }

    if (alturaVisivel >= alturaMundo) {
      camera.y = (alturaMundo - alturaVisivel) / 2;
    } else {
      camera.y = limitar(alvoY, 0, alturaMundo - alturaVisivel);
    }
  }

  function limitar(valor, minimo, maximo) {
    return Math.max(minimo, Math.min(maximo, valor));
  }

  function resetarJogador() {
    player.x = dados.inicio.x;
    player.y = dados.inicio.y;
    player.dir = "baixo";
    player.moving = false;
    player.animT = 0;
    pertoDe = null;
  }

  function iniciar(manterProgresso) {
    if (!manterProgresso) {
      visitados.clear();
      salvarVisitados();
      UI.atualizarProgresso(visitados);
    }

    overlays.clear();
    pausado = false;
    rodando = true;

    resetarJogador();
    atualizarCamera();
    UI.mostrarJogo();
    UI.esconderDica();
    iniciarLoop();
    som("iniciar");

    if (manterProgresso && visitados.size >= dados.campos.length) {
      mostrarFinal();
    }
  }

  function iniciarLoop() {
    if (loopAtivo) {
      return;
    }

    loopAtivo = true;
    ultimoTempo = performance.now();
    window.requestAnimationFrame(loop);
  }

  function loop(tempo) {
    var delta = (tempo - ultimoTempo) / 1000;
    ultimoTempo = tempo;

    if (!isFinite(delta) || delta < 0) {
      delta = 0;
    }

    delta = Math.min(delta, 0.05);

    if (rodando && !pausado) {
      atualizar(delta);
    }

    renderizar();

    if (Entrada.consumirDebug()) {
      alternarDebug();
    }

    if (Entrada.consumirAjuda() && rodando && !pausado) {
      UI.mostrarAjuda();
    }

    window.requestAnimationFrame(loop);
  }

  function atualizar(delta) {
    var direcaoX = 0;
    var direcaoY = 0;

    if (Entrada.estado.left) {
      direcaoX -= 1;
    }
    if (Entrada.estado.right) {
      direcaoX += 1;
    }
    if (Entrada.estado.up) {
      direcaoY -= 1;
    }
    if (Entrada.estado.down) {
      direcaoY += 1;
    }

    if (direcaoX !== 0 || direcaoY !== 0) {
      var comprimento = Math.sqrt(direcaoX * direcaoX + direcaoY * direcaoY);
      direcaoX /= comprimento;
      direcaoY /= comprimento;

      player.x = limitar(
        player.x + direcaoX * dados.velocidade * delta,
        MARGEM,
        dados.mundo.largura - MARGEM
      );
      player.y = limitar(
        player.y + direcaoY * dados.velocidade * delta,
        MARGEM,
        dados.mundo.altura - MARGEM
      );

      player.moving = true;
      player.animT += delta;

      if (Math.abs(direcaoX) > Math.abs(direcaoY)) {
        player.dir = direcaoX > 0 ? "direita" : "esquerda";
      } else {
        player.dir = direcaoY > 0 ? "baixo" : "cima";
      }

      tempoPasso -= delta;
      if (tempoPasso <= 0) {
        som("passo");
        tempoPasso = 0.34;
      }
    } else {
      player.moving = false;
      player.animT = 0;
      tempoPasso = 0;
    }

    atualizarCamera();
    verificarProximidade();

    if (debug && player.moving) {
      atualizarDebugInfo();
    }

    if (Entrada.consumirAcao() && pertoDe) {
      abrirCampo(pertoDe);
    }
  }

  function verificarProximidade() {
    var encontrado = null;
    var menorDistancia = Infinity;

    dados.campos.forEach(function (campo) {
      var dx = player.x - campo.posicao.x;
      var dy = player.y - campo.posicao.y;
      var distancia = Math.sqrt(dx * dx + dy * dy);

      if (distancia < dados.raioInteracao && distancia < menorDistancia) {
        menorDistancia = distancia;
        encontrado = campo;
      }
    });

    if (encontrado) {
      pertoDe = encontrado;
      UI.mostrarDica("Abrir Campo " + encontrado.numero + " — " + encontrado.curto + "  (E / A)");
    } else {
      pertoDe = null;
      UI.esconderDica();
    }
  }

  function abrirCampo(campo) {
    if (!campo || pausado) {
      return;
    }

    abrirOverlay("campo");
    UI.esconderDica();
    UI.abrirCampo(campo);
    marcarVisitado(campo.id);
    som("abrir");
  }

  function aoFecharCampo() {
    if (visitados.size >= dados.campos.length) {
      mostrarFinal();
    }
  }

  function mostrarFinal() {
    if (overlays.has("final")) {
      return;
    }

    abrirOverlay("final");
    UI.esconderDica();
    UI.mostrarFinal(dados.campos, visitados);
    som("final");
  }

  function jogarNovamente() {
    overlays.clear();
    pausado = false;
    rodando = true;

    visitados.clear();
    salvarVisitados();
    UI.atualizarProgresso(visitados);

    resetarJogador();
    atualizarCamera();
    alternarDebug(false);
    UI.mostrarJogo();
    UI.esconderDica();
    iniciarLoop();
    som("iniciar");
  }

  function menuInicial() {
    rodando = false;
    pausado = false;
    overlays.clear();
    Entrada.reset();
    alternarDebug(false);
    UI.mostrarMenuInicial();
    UI.atualizarProgresso(visitados);
  }

  function abrirOverlay(nome) {
    overlays.add(nome);
    pausado = true;
    Entrada.reset();
  }

  function fecharOverlay(nome) {
    overlays.delete(nome);

    if (overlays.size === 0) {
      pausado = false;
    }

    Entrada.reset();
  }

  function marcarVisitado(id) {
    if (visitados.has(id)) {
      return;
    }

    visitados.add(id);
    salvarVisitados();
    UI.atualizarProgresso(visitados);
    som("progresso");
  }

  function carregarVisitados() {
    try {
      var bruto = window.localStorage.getItem(CHAVE_VISITADOS);
      if (!bruto) {
        return;
      }

      var lista = JSON.parse(bruto);
      if (!Array.isArray(lista)) {
        return;
      }

      lista.forEach(function (id) {
        var existe = dados.campos.some(function (campo) {
          return campo.id === id;
        });

        if (existe) {
          visitados.add(id);
        }
      });
    } catch (erro) {
      visitados.clear();
    }
  }

  function salvarVisitados() {
    try {
      window.localStorage.setItem(CHAVE_VISITADOS, JSON.stringify(Array.from(visitados)));
    } catch (erro) {
      // O jogo continua funcionando mesmo sem armazenamento local.
    }
  }

  function carregarPreferencias() {
    try {
      var valor = window.localStorage.getItem(CHAVE_SOM);
      if (valor !== null) {
        somAtivo = valor !== "0";
      }
    } catch (erro) {
      somAtivo = true;
    }
  }

  function salvarPreferencias() {
    try {
      window.localStorage.setItem(CHAVE_SOM, somAtivo ? "1" : "0");
    } catch (erro) {
      // Ignora falha de armazenamento.
    }
  }

  function alternarSom() {
    somAtivo = !somAtivo;
    salvarPreferencias();
    UI.atualizarSom(somAtivo);

    if (somAtivo) {
      som("abrir");
    }
  }

  function alternarTelaCheia() {
    var elemento = document.documentElement;
    var promessa;

    if (!document.fullscreenElement) {
      if (elemento.requestFullscreen) {
        promessa = elemento.requestFullscreen();
        if (promessa && promessa.catch) {
          promessa.catch(function () {});
        }
      }
    } else if (document.exitFullscreen) {
      promessa = document.exitFullscreen();
      if (promessa && promessa.catch) {
        promessa.catch(function () {});
      }
    }
  }

  function obterAudio() {
    if (!audioCtx) {
      var Construtor = window.AudioContext || window.webkitAudioContext;
      if (!Construtor) {
        return null;
      }
      audioCtx = new Construtor();
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    return audioCtx;
  }

  function som(tipo) {
    if (!somAtivo) {
      return;
    }

    var audio = obterAudio();
    if (!audio) {
      return;
    }

    var agora = audio.currentTime + 0.01;

    function tom(frequencia, atraso, duracao, volume) {
      var oscilador = audio.createOscillator();
      var ganho = audio.createGain();

      oscilador.type = "square";
      oscilador.frequency.setValueAtTime(frequencia, agora + atraso);

      ganho.gain.setValueAtTime(0.0001, agora + atraso);
      ganho.gain.exponentialRampToValueAtTime(volume, agora + atraso + 0.01);
      ganho.gain.exponentialRampToValueAtTime(0.0001, agora + atraso + duracao);

      oscilador.connect(ganho);
      ganho.connect(audio.destination);
      oscilador.start(agora + atraso);
      oscilador.stop(agora + atraso + duracao + 0.02);
    }

    try {
      if (tipo === "passo") {
        tom(96, 0, 0.045, 0.018);
      } else if (tipo === "abrir") {
        tom(392, 0, 0.07, 0.035);
        tom(523, 0.07, 0.1, 0.035);
      } else if (tipo === "progresso") {
        tom(523, 0, 0.07, 0.045);
        tom(659, 0.07, 0.07, 0.045);
        tom(784, 0.14, 0.13, 0.045);
      } else if (tipo === "final") {
        tom(523, 0, 0.09, 0.045);
        tom(659, 0.09, 0.09, 0.045);
        tom(784, 0.18, 0.09, 0.045);
        tom(1047, 0.27, 0.24, 0.05);
      } else if (tipo === "iniciar") {
        tom(330, 0, 0.07, 0.035);
        tom(440, 0.07, 0.1, 0.035);
      }
    } catch (erro) {
      // Áudio é um extra; falhas não interrompem o jogo.
    }
  }

  function alternarDebug(forcar) {
    debug = typeof forcar === "boolean" ? forcar : !debug;

    if (!debug) {
      debugSelecionado = null;
    }

    UI.mostrarDebug(debug);

    if (debug) {
      atualizarDebugInfo();
    }
  }

  function aoClicarCanvas(evento) {
    if (!debug) {
      return;
    }

    var retangulo = canvas.getBoundingClientRect();
    var x = limitar((evento.clientX - retangulo.left) / zoom + camera.x, 0, dados.mundo.largura);
    var y = limitar((evento.clientY - retangulo.top) / zoom + camera.y, 0, dados.mundo.altura);

    var selecionado = null;
    var menorDistancia = 34;

    dados.campos.forEach(function (campo) {
      var dx = x - campo.posicao.x;
      var dy = y - campo.posicao.y;
      var distancia = Math.sqrt(dx * dx + dy * dy);

      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        selecionado = campo;
      }
    });

    if (selecionado) {
      debugSelecionado = selecionado;
    } else if (debugSelecionado) {
      debugSelecionado.posicao.x = Math.round(x);
      debugSelecionado.posicao.y = Math.round(y);
    }

    atualizarDebugInfo();
    evento.preventDefault();
  }

  function montarPosicoes() {
    return dados.campos
      .map(function (campo) {
        return (
          "Campo " + campo.numero + ": { x: " + Math.round(campo.posicao.x) +
          ", y: " + Math.round(campo.posicao.y) + " }"
        );
      })
      .join("\n");
  }

  function atualizarDebugInfo(mensagem) {
    var linhas = [
      "Posições atuais (edite em js/dados.js):",
      montarPosicoes(),
      "",
      "Jogador: x: " + Math.round(player.x) + ", y: " + Math.round(player.y),
      debugSelecionado
        ? "Selecionado: Campo " + debugSelecionado.numero + " — " + debugSelecionado.curto
        : "Clique em um marcador para selecionar."
    ];

    if (mensagem) {
      linhas.push("");
      linhas.push(mensagem);
    }

    UI.atualizarDebug(linhas.join("\n"));
  }

  function copiarTexto(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto);
    }

    return new Promise(function (resolve, reject) {
      try {
        var area = document.createElement("textarea");
        area.value = texto;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        var copiou = document.execCommand("copy");
        document.body.removeChild(area);

        if (copiou) {
          resolve();
        } else {
          reject(new Error("Não foi possível copiar."));
        }
      } catch (erro) {
        reject(erro);
      }
    });
  }

  function copiarPosicoes() {
    var texto = montarPosicoes();

    copiarTexto(texto)
      .then(function () {
        atualizarDebugInfo("✓ Posições copiadas.");
      })
      .catch(function () {
        atualizarDebugInfo("Não foi possível copiar automaticamente. Selecione o texto acima.");
      });
  }

  function restaurarPosicoesDebug() {
    posicoesOriginais.forEach(function (original) {
      dados.campos.forEach(function (campo) {
        if (campo.id === original.id) {
          campo.posicao.x = original.x;
          campo.posicao.y = original.y;
        }
      });
    });

    debugSelecionado = null;
    atualizarDebugInfo("Posições restauradas.");
  }

  function renderizar() {
    if (!ctx || !canvas) {
      return;
    }

    var escala = dpr * zoom;
    var larguraMundo = dados.mundo.largura;
    var alturaMundo = dados.mundo.altura;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#14200f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.setTransform(
      escala,
      0,
      0,
      escala,
      -camera.x * escala,
      -camera.y * escala
    );

    if (mapaImg) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(mapaImg, 0, 0, larguraMundo, alturaMundo);
    } else {
      ctx.fillStyle = "#2b3d22";
      ctx.fillRect(0, 0, larguraMundo, alturaMundo);
      ctx.fillStyle = "#f5efd8";
      ctx.font = 'bold 18px "Courier New", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Mapa não encontrado", larguraMundo / 2, alturaMundo / 2);
    }

    if (debug) {
      desenharGradeDebug();
    }

    dados.campos.forEach(function (campo) {
      desenharMarcador(campo);
    });

    desenharJogador();

    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  function desenharGradeDebug() {
    var larguraMundo = dados.mundo.largura;
    var alturaMundo = dados.mundo.altura;
    var passo = 100;

    ctx.save();
    ctx.strokeStyle = "rgba(224, 166, 60, 0.28)";
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);

    for (var x = 0; x <= larguraMundo; x += passo) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, alturaMundo);
      ctx.stroke();
    }

    for (var y = 0; y <= alturaMundo; y += passo) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(larguraMundo, y);
      ctx.stroke();
    }

    ctx.setLineDash([]);
    ctx.restore();
  }

  function desenharMarcador(campo) {
    var x = campo.posicao.x;
    var y = campo.posicao.y;
    var marcado = visitados.has(campo.id);
    var proximo = pertoDe && pertoDe.id === campo.id;
    var tempo = performance.now() / 1000;
    var pulso = 1 + Math.sin(tempo * 3 + campo.numero) * 0.06;

    ctx.save();
    ctx.globalAlpha = proximo ? 0.36 : 0.2;
    ctx.fillStyle = campo.cor;
    ctx.beginPath();
    ctx.arc(x, y - 16, (proximo ? 25 : 19) * pulso, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 12, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (proximo) {
      ctx.save();
      ctx.globalAlpha = 0.7;
      ctx.strokeStyle = "#f5efd8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 19 + Math.sin(tempo * 4) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = "#3a2a20";
    ctx.fillRect(x - 1.5, y - 34, 3, 36);

    var largura = 32;
    var altura = 24;
    var topo = y - 48;

    ctx.fillStyle = campo.cor;
    ctx.strokeStyle = "#2a1c18";
    ctx.lineWidth = 2;
    desenharRetanguloArredondado(ctx, x - largura / 2, topo, largura, altura, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
    ctx.fillRect(x - largura / 2 + 2, topo + 2, largura - 4, 3);

    ctx.fillStyle = "#ffffff";
    ctx.font = 'bold 13px "Courier New", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(campo.numero), x, topo + altura / 2 + 1);

    if (marcado) {
      ctx.fillStyle = "#2a1c18";
      ctx.beginPath();
      ctx.arc(x + 14, topo + 1, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#a4ca74";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 10, topo + 1);
      ctx.lineTo(x + 13, topo + 4);
      ctx.lineTo(x + 18, topo - 3);
      ctx.stroke();
    }

    if (debug) {
      ctx.save();
      ctx.strokeStyle = "rgba(224, 166, 60, 0.42)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, y, dados.raioInteracao, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#f5efd8";
      ctx.font = 'bold 10px "Courier New", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(campo.curto, x, y + 16);

      if (debugSelecionado === campo) {
        ctx.strokeStyle = "#e0a63c";
        ctx.lineWidth = 3;
        ctx.setLineDash([5, 3]);
        ctx.strokeRect(x - 25, topo - 12, 50, 62);
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
  }

  function desenharJogador() {
    var linhas = { baixo: 0, esquerda: 1, direita: 2, cima: 3 };
    var linha = linhas[player.dir] == null ? 0 : linhas[player.dir];
    var quadro = player.moving ? 1 + (Math.floor(player.animT * 8) % 2) : 0;

    ctx.save();
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 1, 9, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (spriteImg) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(
        spriteImg,
        quadro * 24,
        linha * 24,
        24,
        24,
        player.x - 12,
        player.y - 24,
        24,
        24
      );
      ctx.restore();
    } else {
      ctx.fillStyle = "#e0a63c";
      ctx.fillRect(player.x - 8, player.y - 22, 16, 22);
      ctx.fillStyle = "#2a1c18";
      ctx.fillRect(player.x - 5, player.y - 18, 3, 3);
      ctx.fillRect(player.x + 2, player.y - 18, 3, 3);
    }
  }

  function desenharRetanguloArredondado(contexto, x, y, largura, altura, raio) {
    contexto.beginPath();
    contexto.moveTo(x + raio, y);
    contexto.arcTo(x + largura, y, x + largura, y + altura, raio);
    contexto.arcTo(x + largura, y + altura, x, y + altura, raio);
    contexto.arcTo(x, y + altura, x, y, raio);
    contexto.arcTo(x, y, x + largura, y, raio);
    contexto.closePath();
  }

  J.iniciar = iniciar;
  J.jogarNovamente = jogarNovamente;
  J.menuInicial = menuInicial;
  J.alternarSom = alternarSom;
  J.alternarTelaCheia = alternarTelaCheia;
  J.alternarDebug = alternarDebug;
  J.copiarPosicoes = copiarPosicoes;
  J.restaurarPosicoesDebug = restaurarPosicoesDebug;
  J.abrirOverlay = abrirOverlay;
  J.fecharOverlay = fecharOverlay;
  J.aoFecharCampo = aoFecharCampo;

  window.Jogo = J;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarAplicacao);
  } else {
    iniciarAplicacao();
  }
})();
