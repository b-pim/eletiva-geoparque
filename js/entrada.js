(function () {
  "use strict";

  var estado = {
    up: false,
    down: false,
    left: false,
    right: false
  };

  var acaoPendente = false;
  var debugPendente = false;
  var ajudaPendente = false;

  var teclas = {
    ArrowUp: "up",
    w: "up",
    W: "up",
    ArrowDown: "down",
    s: "down",
    S: "down",
    ArrowLeft: "left",
    a: "left",
    A: "left",
    ArrowRight: "right",
    d: "right",
    D: "right"
  };

  function ehTeclaDeAcao(key) {
    return key === "e" || key === "E" || key === "Enter" || key === " ";
  }

  window.addEventListener("keydown", function (event) {
    var direcao = teclas[event.key];

    if (direcao) {
      estado[direcao] = true;
      event.preventDefault();
      return;
    }

    if (ehTeclaDeAcao(event.key)) {
      if (!event.repeat) {
        acaoPendente = true;
      }
      event.preventDefault();
      return;
    }

    if (!event.repeat && (event.key === "m" || event.key === "M")) {
      debugPendente = true;
    }

    if (!event.repeat && (event.key === "?" || event.key === "/")) {
      ajudaPendente = true;
    }
  });

  window.addEventListener("keyup", function (event) {
    var direcao = teclas[event.key];
    if (direcao) {
      estado[direcao] = false;
      event.preventDefault();
    }
  });

  window.addEventListener("blur", function () {
    reset();
  });

  function reset() {
    estado.up = false;
    estado.down = false;
    estado.left = false;
    estado.right = false;
    acaoPendente = false;
    debugPendente = false;
    ajudaPendente = false;
    document.querySelectorAll(".dpad-btn.ativo, #btn-acao.ativo").forEach(function (botao) {
      botao.classList.remove("ativo");
    });
  }

  function consumirAcao() {
    var valor = acaoPendente;
    acaoPendente = false;
    return valor;
  }

  function consumirDebug() {
    var valor = debugPendente;
    debugPendente = false;
    return valor;
  }

  function consumirAjuda() {
    var valor = ajudaPendente;
    ajudaPendente = false;
    return valor;
  }

  function ligarBotoesToque() {
    document.querySelectorAll("[data-dir]").forEach(function (botao) {
      var direcao = botao.getAttribute("data-dir");

      function ativar(event) {
        event.preventDefault();
        estado[direcao] = true;
        botao.classList.add("ativo");
      }

      function desativar(event) {
        event.preventDefault();
        estado[direcao] = false;
        botao.classList.remove("ativo");
      }

      botao.addEventListener("pointerdown", ativar);
      botao.addEventListener("pointerup", desativar);
      botao.addEventListener("pointerleave", desativar);
      botao.addEventListener("pointercancel", desativar);
      botao.addEventListener("lostpointercapture", desativar);
    });

    var botaoAcao = document.querySelector("[data-acao]");
    if (botaoAcao) {
      botaoAcao.addEventListener("pointerdown", function (event) {
        event.preventDefault();
        acaoPendente = true;
        botaoAcao.classList.add("ativo");
      });

      function soltarAcao(event) {
        event.preventDefault();
        botaoAcao.classList.remove("ativo");
      }

      botaoAcao.addEventListener("pointerup", soltarAcao);
      botaoAcao.addEventListener("pointerleave", soltarAcao);
      botaoAcao.addEventListener("pointercancel", soltarAcao);
      botaoAcao.addEventListener("lostpointercapture", soltarAcao);
    }
  }

  window.Entrada = {
    estado: estado,
    reset: reset,
    consumirAcao: consumirAcao,
    consumirDebug: consumirDebug,
    consumirAjuda: consumirAjuda,
    ligarBotoesToque: ligarBotoesToque
  };
})();
