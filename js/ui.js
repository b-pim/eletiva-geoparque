(function () {
  "use strict";

  var JogoRef = null;
  var campoAtual = null;
  var abaAtual = "relatos";
  var ultimoFoco = null;
  var els = {};

  function $(seletor) {
    return document.querySelector(seletor);
  }

  function esc(valor) {
    return String(valor == null ? "" : valor).replace(/[&<>"']/g, function (caractere) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[caractere];
    });
  }

  function visitado(visitados, id) {
    if (!visitados) {
      return false;
    }
    if (typeof visitados.has === "function") {
      return visitados.has(id);
    }
    return visitados.indexOf(id) !== -1;
  }

  function init(jogo) {
    JogoRef = jogo;

    els = {
      carregando: $("#carregando"),
      barraProgresso: $("#barra-progresso"),
      carregandoTexto: $("#carregando-texto"),
      inicio: $("#tela-inicio"),
      btnIniciar: $("#btn-iniciar"),
      btnContinuar: $("#btn-continuar"),
      btnRecomecar: $("#btn-recomecar"),
      btnComoJogar: $("#btn-como-jogar"),
      hud: $("#hud"),
      hudProgresso: $("#hud-progresso"),
      hudPips: $("#hud-pips"),
      btnAjuda: $("#btn-ajuda"),
      btnSom: $("#btn-som"),
      btnTelaCheia: $("#btn-tela-cheia"),
      dica: $("#dica"),
      dicaTexto: $("#dica-texto"),
      modal: $("#modal"),
      modalCaixa: $(".modal-caixa"),
      modalNumero: $("#modal-numero"),
      modalTitulo: $("#modal-titulo"),
      modalSubtitulo: $("#modal-subtitulo"),
      modalFechar: $("#modal-fechar"),
      modalAbas: $("#modal-abas"),
      modalConteudo: $("#modal-conteudo"),
      lightbox: $("#lightbox"),
      lightboxImg: $("#lightbox-img"),
      lightboxLegenda: $("#lightbox-legenda"),
      lightboxFechar: $("#lightbox-fechar"),
      ajuda: $("#tela-ajuda"),
      ajudaFechar: $("#ajuda-fechar"),
      ajudaOk: $("#ajuda-ok"),
      final: $("#tela-final"),
      finalTexto: $("#final-texto"),
      finalLista: $("#final-lista"),
      btnJogarNovamente: $("#btn-jogar-novamente"),
      btnMenuInicial: $("#btn-menu-inicial"),
      debug: $("#debug"),
      debugInfo: $("#debug-info"),
      debugFechar: $("#debug-fechar"),
      debugCopiar: $("#debug-copiar"),
      debugLimpar: $("#debug-limpar")
    };

    ligarEventos();
  }

  function ligarEventos() {
    els.btnIniciar.addEventListener("click", function () {
      JogoRef.iniciar(false);
    });

    els.btnContinuar.addEventListener("click", function () {
      JogoRef.iniciar(true);
    });

    els.btnRecomecar.addEventListener("click", function () {
      JogoRef.iniciar(false);
    });

    els.btnComoJogar.addEventListener("click", mostrarAjuda);
    els.btnAjuda.addEventListener("click", mostrarAjuda);

    els.btnSom.addEventListener("click", function () {
      JogoRef.alternarSom();
    });

    els.btnTelaCheia.addEventListener("click", function () {
      JogoRef.alternarTelaCheia();
    });

    els.modalFechar.addEventListener("click", fecharModal);
    els.modal.addEventListener("click", function (event) {
      if (event.target === els.modal) {
        fecharModal();
      }
    });

    els.modalAbas.addEventListener("click", function (event) {
      var botao = event.target.closest("button[data-aba]");
      if (!botao) {
        return;
      }
      renderAba(botao.getAttribute("data-aba"));
    });

    els.modalConteudo.addEventListener("click", function (event) {
      var foto = event.target.closest(".foto");
      if (!foto) {
        return;
      }
      abrirLightbox(foto.getAttribute("data-src"), foto.getAttribute("data-legenda"));
    });

    els.lightboxFechar.addEventListener("click", fecharLightbox);
    els.lightbox.addEventListener("click", function (event) {
      if (event.target === els.lightbox) {
        fecharLightbox();
      }
    });

    els.ajudaFechar.addEventListener("click", fecharAjuda);
    els.ajudaOk.addEventListener("click", fecharAjuda);
    els.ajuda.addEventListener("click", function (event) {
      if (event.target === els.ajuda) {
        fecharAjuda();
      }
    });

    els.btnJogarNovamente.addEventListener("click", function () {
      JogoRef.jogarNovamente();
    });

    els.btnMenuInicial.addEventListener("click", function () {
      JogoRef.menuInicial();
    });

    els.debugFechar.addEventListener("click", function () {
      JogoRef.alternarDebug(false);
    });

    els.debugCopiar.addEventListener("click", function () {
      JogoRef.copiarPosicoes();
    });

    els.debugLimpar.addEventListener("click", function () {
      JogoRef.restaurarPosicoesDebug();
    });

    window.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && fecharTudo()) {
        event.preventDefault();
      }
    });
  }

  function abrirCampo(campo) {
    campoAtual = campo;
    abaAtual = "relatos";
    ultimoFoco = document.activeElement;

    els.modal.style.setProperty("--cor-campo", campo.cor);
    els.modalNumero.textContent = campo.numero;
    els.modalTitulo.textContent = campo.nome;
    els.modalSubtitulo.textContent = campo.subtitulo;

    els.modalAbas.querySelectorAll("button[data-aba]").forEach(function (botao) {
      botao.classList.toggle("ativa", botao.getAttribute("data-aba") === abaAtual);
    });

    renderAba(abaAtual);
    els.modal.hidden = false;

    window.setTimeout(function () {
      els.modalFechar.focus();
    }, 0);
  }

  function fecharModal() {
    if (els.modal.hidden) {
      return;
    }

    els.modal.hidden = true;
    campoAtual = null;

    if (JogoRef) {
      JogoRef.fecharOverlay("campo");
    }

    if (ultimoFoco && typeof ultimoFoco.focus === "function") {
      ultimoFoco.focus();
    }

    if (JogoRef) {
      JogoRef.aoFecharCampo();
    }
  }

  function renderAba(aba) {
    if (!campoAtual) {
      return;
    }

    abaAtual = aba || abaAtual;

    els.modalAbas.querySelectorAll("button[data-aba]").forEach(function (botao) {
      botao.classList.toggle("ativa", botao.getAttribute("data-aba") === abaAtual);
    });

    if (abaAtual === "relatos") {
      els.modalConteudo.innerHTML = htmlRelatos(campoAtual);
    } else if (abaAtual === "fotos") {
      els.modalConteudo.innerHTML = htmlFotos(campoAtual);
    } else if (abaAtual === "localizacao") {
      els.modalConteudo.innerHTML = htmlLocalizacao(campoAtual);
    } else {
      els.modalConteudo.innerHTML = htmlGeologia(campoAtual);
    }

    els.modalConteudo.scrollTop = 0;
  }

  function htmlRelatos(campo) {
    if (!campo.relatos || !campo.relatos.length) {
      return "<p>Nenhum relato registrado para este campo.</p>";
    }

    return (
      '<div class="relatos">' +
      campo.relatos
        .map(function (relato) {
          return (
            '<article class="relato">' +
            '<p class="relato-autor">' + esc(relato.autor) + "</p>" +
            "<p>" + esc(relato.texto) + "</p>" +
            "</article>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function htmlFotos(campo) {
    if (!campo.fotos || !campo.fotos.length) {
      return "<p>Nenhuma foto disponível para este campo.</p>";
    }

    return (
      '<div class="fotos-grade">' +
      campo.fotos
        .map(function (foto) {
          return (
            '<button class="foto" type="button" data-src="' + esc(foto.src) +
            '" data-legenda="' + esc(foto.legenda) +
            '" aria-label="Ampliar foto: ' + esc(foto.legenda) + '">' +
            '<img src="' + esc(foto.src) + '" alt="' + esc(foto.legenda) +
            '" loading="lazy">' +
            '<span class="foto-legenda">' + esc(foto.legenda) + "</span>" +
            "</button>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function htmlLocalizacao(campo) {
    var mundo = window.GEOPARQUE.mundo;
    var pctX = (campo.posicao.x / mundo.largura) * 100;
    var pctY = (campo.posicao.y / mundo.altura) * 100;
    var coordenadas = campo.localizacao.coordenadas || "Não informadas";

    return (
      '<div class="local-info">' +
      '<p><span class="local-rotulo">Município</span> ' + esc(campo.localizacao.municipio) + "</p>" +
      '<p><span class="local-rotulo">Local</span> ' + esc(campo.localizacao.local) + "</p>" +
      '<p><span class="local-rotulo">Coordenadas</span> ' + esc(coordenadas) + "</p>" +
      "<p>" + esc(campo.localizacao.descricao) + "</p>" +
      "</div>" +
      '<div class="mini-mapa">' +
      '<img src="' + esc(window.GEOPARQUE.mapa) + '" alt="Mapa do Geoparque Corumbataí">' +
      '<span class="pino" style="left:' + pctX.toFixed(2) + "%;top:" + pctY.toFixed(2) + '%"></span>' +
      "</div>"
    );
  }

  function htmlGeologia(campo) {
    var geologia = campo.geologia;

    var rochas = (geologia.rochas || [])
      .map(function (item) {
        return '<li class="chip">' + esc(item) + "</li>";
      })
      .join("");

    var fosseis = (geologia.fosseis || [])
      .map(function (item) {
        return '<li class="chip">' + esc(item) + "</li>";
      })
      .join("");

    var linhaDoTempo = (geologia.linhaDoTempo || [])
      .map(function (item) {
        return (
          "<li>" +
          '<span class="idade">' + esc(item.idade) + "</span>" +
          "<p>" + esc(item.texto) + "</p>" +
          "</li>"
        );
      })
      .join("");

    var curiosidades = (geologia.curiosidades || [])
      .map(function (item) {
        return "<li>" + esc(item) + "</li>";
      })
      .join("");

    return (
      '<p class="geo-resumo">' + esc(geologia.resumo) + "</p>" +
      '<div class="geo-grade">' +
      '<div class="geo-bloco"><h3>Formação</h3><p>' + esc(geologia.formacao) + "</p></div>" +
      '<div class="geo-bloco"><h3>Idade</h3><p>' + esc(geologia.idade) + "</p></div>" +
      '<div class="geo-bloco"><h3>Ambiente</h3><p>' + esc(geologia.ambiente) + "</p></div>" +
      '<div class="geo-bloco"><h3>Fósseis</h3><ul class="chips">' + fosseis + "</ul></div>" +
      '<div class="geo-bloco geo-bloco-largo"><h3>Rochas</h3><ul class="chips">' + rochas + "</ul></div>" +
      '<div class="geo-bloco geo-bloco-largo"><h3>Linha do tempo</h3><ul class="linha-tempo">' + linhaDoTempo + "</ul></div>" +
      '<div class="geo-bloco geo-bloco-largo"><h3>Curiosidades</h3><ul class="geo-curiosidades">' + curiosidades + "</ul></div>" +
      "</div>" +
      '<p class="geo-fonte"><strong>Fonte:</strong> ' + esc(geologia.fonte) + "</p>"
    );
  }

  function abrirLightbox(src, legenda) {
    if (!src) {
      return;
    }

    els.lightboxImg.src = src;
    els.lightboxImg.alt = legenda || "Foto do campo";
    els.lightboxLegenda.textContent = legenda || "";
    els.lightbox.hidden = false;

    if (JogoRef) {
      JogoRef.abrirOverlay("lightbox");
    }

    window.setTimeout(function () {
      els.lightboxFechar.focus();
    }, 0);
  }

  function fecharLightbox() {
    if (els.lightbox.hidden) {
      return;
    }

    els.lightbox.hidden = true;
    els.lightboxImg.src = "";
    els.lightboxLegenda.textContent = "";

    if (JogoRef) {
      JogoRef.fecharOverlay("lightbox");
    }
  }

  function mostrarAjuda() {
    if (!els.ajuda.hidden) {
      return;
    }

    els.ajuda.hidden = false;

    if (JogoRef) {
      JogoRef.abrirOverlay("ajuda");
    }

    window.setTimeout(function () {
      els.ajudaFechar.focus();
    }, 0);
  }

  function fecharAjuda() {
    if (els.ajuda.hidden) {
      return;
    }

    els.ajuda.hidden = true;

    if (JogoRef) {
      JogoRef.fecharOverlay("ajuda");
    }
  }

  function mostrarFinal(campos, visitados) {
    var total = campos.length;
    var quantidade = 0;

    els.finalLista.innerHTML = campos
      .map(function (campo) {
        var marcado = visitado(visitados, campo.id);
        if (marcado) {
          quantidade += 1;
        }
        return "<li>" + esc(campo.nome) + (marcado ? "" : " — não visitado") + "</li>";
      })
      .join("");

    els.finalTexto.textContent =
      quantidade >= total
        ? "Você visitou os cinco campos da Eletiva Geoparque Corumbataí."
        : "Você concluiu " + quantidade + " de " + total + " campos.";

    els.final.hidden = false;

    window.setTimeout(function () {
      els.btnJogarNovamente.focus();
    }, 0);
  }

  function esconderFinal() {
    els.final.hidden = true;
  }

  function atualizarProgresso(visitados) {
    var campos = window.GEOPARQUE.campos;
    var quantidade = 0;

    campos.forEach(function (campo) {
      if (visitado(visitados, campo.id)) {
        quantidade += 1;
      }
    });

    els.hudProgresso.textContent = quantidade + "/" + campos.length;

    Array.prototype.forEach.call(els.hudPips.children, function (pip, indice) {
      pip.classList.toggle("visitado", visitado(visitados, campos[indice].id));
    });

    atualizarInicio(visitados, quantidade, campos.length);
  }

  function atualizarInicio(visitados, quantidade, total) {
    if (quantidade == null) {
      quantidade = 0;
      window.GEOPARQUE.campos.forEach(function (campo) {
        if (visitado(visitados, campo.id)) {
          quantidade += 1;
        }
      });
      total = window.GEOPARQUE.campos.length;
    }

    if (quantidade > 0) {
      els.btnContinuar.hidden = false;
      els.btnRecomecar.hidden = false;
      els.btnContinuar.textContent =
        quantidade >= total
          ? "Ver conclusão (" + quantidade + "/" + total + ")"
          : "Continuar expedição (" + quantidade + "/" + total + ")";
    } else {
      els.btnContinuar.hidden = true;
      els.btnRecomecar.hidden = true;
    }
  }

  function mostrarInicio() {
    els.carregando.hidden = true;
    els.inicio.hidden = false;
    els.hud.hidden = true;
    els.dica.hidden = true;
    document.body.classList.remove("jogando");
  }

  function mostrarJogo() {
    els.carregando.hidden = true;
    els.inicio.hidden = true;
    els.final.hidden = true;
    els.ajuda.hidden = true;
    els.modal.hidden = true;
    els.lightbox.hidden = true;
    els.hud.hidden = false;
    els.dica.hidden = true;
    document.body.classList.add("jogando");
  }

  function mostrarMenuInicial() {
    els.final.hidden = true;
    els.ajuda.hidden = true;
    els.modal.hidden = true;
    els.lightbox.hidden = true;
    els.hud.hidden = true;
    els.dica.hidden = true;
    els.inicio.hidden = false;
    document.body.classList.remove("jogando");
  }

  function mostrarDica(texto) {
    els.dicaTexto.textContent = texto;
    els.dica.hidden = false;
  }

  function esconderDica() {
    els.dica.hidden = true;
  }

  function atualizarBarra(fracao, texto) {
    var valor = Math.max(0, Math.min(1, fracao));
    els.barraProgresso.style.width = Math.round(valor * 100) + "%";
    if (texto) {
      els.carregandoTexto.textContent = texto;
    }
  }

  function atualizarDebug(texto) {
    els.debugInfo.textContent = texto;
  }

  function mostrarDebug(visivel) {
    els.debug.hidden = !visivel;
  }

  function atualizarSom(ativo) {
    els.btnSom.classList.toggle("mutado", !ativo);
    els.btnSom.setAttribute("aria-label", ativo ? "Desligar som" : "Ligar som");
    els.btnSom.title = ativo ? "Desligar som" : "Ligar som";
  }

  function fecharTudo() {
    if (!els.lightbox.hidden) {
      fecharLightbox();
      return true;
    }

    if (!els.modal.hidden) {
      fecharModal();
      return true;
    }

    if (!els.ajuda.hidden) {
      fecharAjuda();
      return true;
    }

    if (!els.debug.hidden && JogoRef) {
      JogoRef.alternarDebug(false);
      return true;
    }

    return false;
  }

  window.UI = {
    init: init,
    abrirCampo: abrirCampo,
    fecharModal: fecharModal,
    abrirLightbox: abrirLightbox,
    fecharLightbox: fecharLightbox,
    mostrarAjuda: mostrarAjuda,
    fecharAjuda: fecharAjuda,
    mostrarFinal: mostrarFinal,
    esconderFinal: esconderFinal,
    atualizarProgresso: atualizarProgresso,
    atualizarInicio: atualizarInicio,
    mostrarInicio: mostrarInicio,
    mostrarJogo: mostrarJogo,
    mostrarMenuInicial: mostrarMenuInicial,
    mostrarDica: mostrarDica,
    esconderDica: esconderDica,
    atualizarBarra: atualizarBarra,
    atualizarDebug: atualizarDebug,
    mostrarDebug: mostrarDebug,
    atualizarSom: atualizarSom,
    fecharTudo: fecharTudo
  };
})();
