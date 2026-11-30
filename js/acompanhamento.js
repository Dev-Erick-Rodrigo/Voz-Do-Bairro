/**
 * VOZ DO BAIRRO – Acompanhe sua ocorrência
 * Letras pulando com elegância, lightbox suave e histórico vivo.
 */

(() => {
  "use strict";

  const OCORRENCIAS_DB = {
    "VB-2025-0001": {
      numero: "#VB-2025-0001",
      etapaAtual: 1,
      statusTexto: "Em análise",
      corPonto: "#e5532d",
      titulo: "Buraco na Rua das Flores",
      localizacao: "Rua das Flores, 123 -\nJardim das Oliveiras",
      categoria: "Vias e calçadas",
      dataCadastro: "22 de abr. de 2025",
      descricao:
        "Buraco no asfalto localizado na Rua das Flores, próximo ao número 123. O problema tem causado transtornos para os moradores e motoristas da região.",
      mensagemStatus:
        "A equipe responsável está verificando as informações da ocorrência. Novas atualizações serão exibidas nesta página.",
      avisoTitulo: "Importante",
      avisoTexto:
        "A equipe responsável está verificando as informações da ocorrência. Novas atualizações serão exibidas nesta página.",
      historico: [
        {
          estado: "concluido",
          dataHora: "22 de abr. de 2025 às 14h32",
          titulo: "Ocorrência cadastrada",
          descricao: "Sua ocorrência foi registrada no sistema com sucesso.",
        },
        {
          estado: "concluido",
          dataHora: "22 de abr. de 2025 às 16h05",
          titulo: "Protocolo validado e triado",
          descricao: "Endereço e fotos conferidos pela central de atendimento.",
        },
        {
          estado: "atual",
          dataHora: "23 de abr. de 2025 às 09h17",
          titulo: "Em análise",
          descricao: "A equipe responsável está avaliando a demanda.",
        },
        {
          estado: "futuro",
          dataHora: "Em breve",
          titulo: "Programação de equipe",
          descricao:
            "Definição da data e da equipe técnica para intervenção no trecho.",
        },
        {
          estado: "futuro",
          dataHora: "",
          titulo: "Próxima atualização",
          descricao:
            "Novas informações serão exibidas aqui quando estiverem disponíveis.",
        },
      ],
    },
    "VB-2025-0002": {
      numero: "#VB-2025-0002",
      etapaAtual: 2,
      statusTexto: "Equipe em campo",
      corPonto: "#eab308",
      titulo: "Poste sem iluminação na Praça Central",
      localizacao: "Praça das Acácias, s/n -\nVila Nova",
      categoria: "Iluminação pública",
      dataCadastro: "24 de abr. de 2025",
      descricao:
        "Dois postes próximos à quadra estão apagados há três noites, deixando o trecho escuro para pedestres que voltam do trabalho.",
      mensagemStatus:
        "Uma equipe técnica de manutenção elétrica já foi deslocada para realizar o reparo no local.",
      avisoTitulo: "Previsão de atendimento",
      avisoTexto:
        "O prazo estimado para conclusão do serviço após o deslocamento da equipe é de até 24 horas.",
      historico: [
        {
          estado: "concluido",
          dataHora: "24 de abr. de 2025 às 19h10",
          titulo: "Ocorrência cadastrada",
          descricao: "Sua ocorrência foi registrada no sistema com sucesso.",
        },
        {
          estado: "concluido",
          dataHora: "25 de abr. de 2025 às 08h40",
          titulo: "Em análise",
          descricao: "Demanda validada e encaminhada ao setor elétrico.",
        },
        {
          estado: "atual",
          dataHora: "25 de abr. de 2025 às 14h15",
          titulo: "Equipe em campo",
          descricao: "Técnicos a caminho do endereço informado.",
        },
        {
          estado: "futuro",
          dataHora: "",
          titulo: "Conclusão e vistoria",
          descricao: "Teste de iluminação noturna e encerramento do chamado.",
        },
      ],
    },
    "VB-2025-0003": {
      numero: "#VB-2025-0003",
      etapaAtual: 3,
      statusTexto: "Concluída",
      corPonto: "#22c55e",
      titulo: "Descarte irregular de entulho na calçada",
      localizacao: "Av. Brasil, 890 -\nCentro",
      categoria: "Limpeza urbana",
      dataCadastro: "18 de abr. de 2025",
      descricao:
        "Acúmulo de restos de poda e entulho bloqueando a passagem de cadeirantes e carrinhos de bebê na calçada.",
      mensagemStatus:
        "O serviço de limpeza foi finalizado e a calçada está totalmente liberada para os moradores.",
      avisoTitulo: "Ocorrência finalizada",
      avisoTexto:
        "Obrigado por colaborar com o cuidado do nosso bairro! Você pode avaliar o atendimento na aba Avalie-nos.",
      historico: [
        {
          estado: "concluido",
          dataHora: "18 de abr. de 2025 às 10h05",
          titulo: "Ocorrência cadastrada",
          descricao: "Registro recebido pela plataforma Voz do Bairro.",
        },
        {
          estado: "concluido",
          dataHora: "19 de abr. de 2025 às 09h00",
          titulo: "Em análise",
          descricao: "Equipe de limpeza urbana acionada.",
        },
        {
          estado: "concluido",
          dataHora: "20 de abr. de 2025 às 11h30",
          titulo: "Coleta e remoção realizadas",
          descricao: "Entulho recolhido e área varrida.",
        },
        {
          estado: "concluido",
          dataHora: "20 de abr. de 2025 às 16h20",
          titulo: "Concluída",
          descricao: "Serviço finalizado e validado pela equipe.",
        },
      ],
    },
  };

  let idAtivo = "VB-2025-0001";

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    injetarEstilosElegantes();
    iniciarLetrasPulando();
    iniciarMenuMobile();
    iniciarBarraControles();
    carregarInicial();
    iniciarLightboxElegante();
    iniciarModalContato();
    animarHistoricoEmCascata();
  });

  /* ==========================================================
     1. LETRAS PULANDO COM ELEGÂNCIA (HOVER + CLIQUE)
     ========================================================== */
  function iniciarLetrasPulando() {
    if (prefersReducedMotion()) return;

    const alvos = [
      document.querySelector(".apresentacao h1"),
      document.querySelector(".ocorrencia > h2"),
    ].filter(Boolean);

    alvos.forEach((elemento) => {
      aplicarLetrasEmElemento(elemento);
    });
  }

  function aplicarLetrasEmElemento(elemento) {
    if (!elemento || elemento.dataset.letrasProntas === "true") return;

    const textoOriginal = elemento.textContent.trim();
    if (!textoOriginal) return;

    elemento.dataset.letrasProntas = "true";
    elemento.setAttribute("aria-label", textoOriginal);
    elemento.innerHTML = "";

    const palavras = textoOriginal.split(/\s+/);
    let indiceGlobal = 0;

    palavras.forEach((palavra, pIdx) => {
      const spanPalavra = document.createElement("span");
      spanPalavra.className = "vdb-palavra";
      spanPalavra.setAttribute("aria-hidden", "true");

      [...palavra].forEach((letra) => {
        const spanLetra = document.createElement("span");
        spanLetra.className = "vdb-letra";
        spanLetra.textContent = letra;

        const delayHover = Math.min(indiceGlobal * 22, 260);
        spanLetra.style.setProperty("--delay-hover", `${delayHover}ms`);

        spanLetra.addEventListener("mouseenter", () => {
          triggerPulinhos(spanLetra, 1);
        });

        spanPalavra.appendChild(spanLetra);
        indiceGlobal += 1;
      });

      elemento.appendChild(spanPalavra);

      if (pIdx < palavras.length - 1) {
        const espaco = document.createTextNode(" ");
        elemento.appendChild(espaco);
      }
    });

    // Ao passar o mouse na frase inteira, faz uma onda sutil
    elemento.addEventListener("mouseenter", () => {
      const letras = [...elemento.querySelectorAll(".vdb-letra")];
      letras.forEach((letra, idx) => {
        setTimeout(() => {
          triggerPulinhos(letra, 1);
        }, Math.min(idx * 24, 360));
      });
    });

    // Ao clicar, faz uma onda mais alegre e elegante de pulinhos
    elemento.addEventListener("click", () => {
      const letras = [...elemento.querySelectorAll(".vdb-letra")];
      letras.forEach((letra, idx) => {
        setTimeout(() => {
          triggerPulinhos(letra, 2);
        }, Math.min(idx * 28, 450));
      });
    });
  }

  function triggerPulinhos(spanLetra, intensidade = 1) {
    if (!spanLetra || prefersReducedMotion()) return;
    const classe = intensidade >= 2 ? "is-jumping-click" : "is-jumping-hover";
    spanLetra.classList.remove("is-jumping-hover", "is-jumping-click");
    void spanLetra.offsetWidth;
    spanLetra.classList.add(classe);

    clearTimeout(spanLetra._jumpTimer);
    spanLetra._jumpTimer = setTimeout(() => {
      spanLetra.classList.remove("is-jumping-hover", "is-jumping-click");
    }, intensidade >= 2 ? 780 : 520);
  }

  /* ==========================================================
     2. MENU MOBILE (<= 720px)
     ========================================================== */
  function iniciarMenuMobile() {
    const topo = document.querySelector(".topo");
    const menu = document.querySelector(".menu");
    if (!topo || !menu) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "vdb-menu-toggle";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Abrir menu");
    btn.innerHTML = `<span></span><span></span><span></span>`;

    const logo = topo.querySelector(".logo");
    if (logo) logo.insertAdjacentElement("afterend", btn);
    else topo.prepend(btn);

    const setAberto = (estado) => {
      const abrir = typeof estado === "boolean" ? estado : !menu.classList.contains("vdb-aberto");
      menu.classList.toggle("vdb-aberto", abrir);
      btn.classList.toggle("is-active", abrir);
      btn.setAttribute("aria-expanded", String(abrir));
    };

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setAberto();
    });

    menu.querySelectorAll("a").forEach((link) => {
      if (link.classList.contains("ativo")) link.setAttribute("aria-current", "page");
      link.addEventListener("click", () => setAberto(false));
    });

    document.addEventListener("click", (e) => {
      if (!topo.contains(e.target)) setAberto(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setAberto(false);
    });

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 720) setAberto(false);
      },
      { passive: true }
    );
  }

  /* ==========================================================
     3. CONTROLES VIVOS & HISTÓRICO COM MAIS MOVIMENTO
     ========================================================== */
  function iniciarBarraControles() {
    const container = document.querySelector(".apresentacao-conteudo");
    if (!container) return;

    const barra = document.createElement("div");
    barra.className = "vdb-barra-acao";
    barra.innerHTML = `
      <label class="vdb-seletor">
        <span>Ocorrência:</span>
        <select aria-label="Escolher ocorrência">
          <option value="VB-2025-0001">#VB-2025-0001 — Buraco na Rua das Flores</option>
          <option value="VB-2025-0002">#VB-2025-0002 — Poste sem iluminação</option>
          <option value="VB-2025-0003">#VB-2025-0003 — Entulho na calçada</option>
        </select>
      </label>
      <button type="button" class="vdb-btn-acao" data-avancar-historico>
         Nova atualização no histórico
      </button>
    `;
    container.appendChild(barra);

    const select = barra.querySelector("select");
    select.addEventListener("change", () => {
      idAtivo = select.value;
      renderizarDados(OCORRENCIAS_DB[idAtivo]);
    });

    barra.querySelector("[data-avancar-historico]").addEventListener("click", () => {
      adicionarAtualizacaoAoHistorico(OCORRENCIAS_DB[idAtivo]);
    });
  }

  function carregarInicial() {
    const params = new URLSearchParams(window.location.search);
    const idUrl = (params.get("id") || "").replace(/^#/, "").toUpperCase();
    if (idUrl && OCORRENCIAS_DB[idUrl]) idAtivo = idUrl;

    const select = document.querySelector(".vdb-seletor select");
    if (select) select.value = idAtivo;

    renderizarDados(OCORRENCIAS_DB[idAtivo]);
  }

  function renderizarDados(dados) {
    if (!dados) return;

    const numEl = document.querySelector(".cabecalho-ocorrencia div p");
    if (numEl) numEl.textContent = dados.numero;

    const tagEl = document.querySelector(".cabecalho-ocorrencia .etiqueta-status");
    if (tagEl) {
      tagEl.innerHTML = `<span class="ponto" style="color:${dados.corPonto}">●</span> ${escapeHtml(
        dados.statusTexto
      )}`;
    }

    const tituloEl = document.querySelector(".ocorrencia > h2");
    if (tituloEl) {
      tituloEl.dataset.letrasProntas = "false";
      tituloEl.textContent = dados.titulo;
      aplicarLetrasEmElemento(tituloEl);
    }

    const infos = document.querySelectorAll(".ocorrencia > .informacao p");
    if (infos[0]) infos[0].innerHTML = escapeHtml(dados.localizacao).replace(/\n/g, "<br>");
    if (infos[1]) infos[1].textContent = dados.categoria;
    if (infos[2]) infos[2].textContent = dados.dataCadastro;

    const descEl = document.querySelector(".ocorrencia > .descricao p");
    if (descEl) descEl.textContent = dados.descricao;

    const statusCard = document.querySelector(".status-card");
    if (statusCard) {
      const destaque = statusCard.querySelector(".status-destaque strong");
      if (destaque) destaque.textContent = dados.statusTexto;

      const msg = statusCard.querySelector(":scope > p");
      if (msg) msg.textContent = dados.mensagemStatus;

      const avisoH3 = statusCard.querySelector(".aviso h3");
      if (avisoH3) {
        avisoH3.innerHTML = `<span class="icone-info">i</span> ${escapeHtml(dados.avisoTitulo)}`;
      }
      const avisoP = statusCard.querySelector(".aviso p");
      if (avisoP) avisoP.textContent = dados.avisoTexto;
    }

    renderizarHistorico(dados.historico);
  }

  function renderizarHistorico(lista) {
    const linhaTempo = document.querySelector(".linha-tempo");
    if (!linhaTempo || !Array.isArray(lista)) return;

    linhaTempo.innerHTML = lista
      .map(
        (ev, index) => `
        <div class="evento ${ev.estado || "futuro"} vdb-evento-animado" style="--idx:${index}">
          <span class="marcador"></span>
          <div>
            ${ev.dataHora ? `<p>${escapeHtml(ev.dataHora)}</p>` : ""}
            <strong>${escapeHtml(ev.titulo)}</strong>
            <p>${escapeHtml(ev.descricao)}</p>
          </div>
        </div>
      `
      )
      .join("");

    animarHistoricoEmCascata();
  }

  function adicionarAtualizacaoAoHistorico(dados) {
    if (!dados) return;

    const passosExtras = [
      {
        status: "Vistoria iniciada",
        cor: "#ea580c",
        titulo: "Vistoria técnica em andamento",
        descricao: "Profissional designado avaliou as condições da via e registrou medidas.",
      },
      {
        status: "Equipe em campo",
        cor: "#eab308",
        titulo: "Equipe em campo",
        descricao: "Materiais e equipe mobilizados no bairro para execução do serviço.",
      },
      {
        status: "Em finalização",
        cor: "#16a34a",
        titulo: "Acabamento e conferência",
        descricao: "Etapa final de ajuste e limpeza do entorno antes do encerramento.",
      },
      {
        status: "Concluída",
        cor: "#22c55e",
        titulo: "Ocorrência concluída",
        descricao: "Serviço concluído e disponível para acompanhamento da comunidade.",
      },
    ];

    const atualIndex = (dados.etapaAtual || 1) - 1;
    const escolhido = passosExtras[atualIndex % passosExtras.length];
    dados.etapaAtual = (dados.etapaAtual % passosExtras.length) + 1;
    dados.statusTexto = escolhido.status;
    dados.corPonto = escolhido.cor;
    dados.mensagemStatus = escolhido.descricao;

    const novoEvento = {
      estado: "atual",
      dataHora: agoraFormatado(),
      titulo: escolhido.titulo,
      descricao: escolhido.descricao,
    };

    dados.historico = dados.historico.map((item) =>
      item.estado === "atual" ? { ...item, estado: "concluido" } : item
    );

    const idxFuturo = dados.historico.findIndex((item) => item.estado === "futuro");
    if (idxFuturo >= 0) {
      dados.historico.splice(idxFuturo, 0, novoEvento);
    } else {
      dados.historico.push(novoEvento);
    }

    renderizarDados(dados);
    mostrarToast(`Nova atualização: ${escolhido.titulo}`);
  }

  function animarHistoricoEmCascata() {
    const eventos = document.querySelectorAll(".linha-tempo .evento");
    if (!eventos.length) return;

    if (prefersReducedMotion()) {
      eventos.forEach((ev) => ev.classList.add("is-shown"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-shown");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    eventos.forEach((ev, i) => {
      ev.classList.remove("is-shown");
      ev.style.transitionDelay = `${Math.min(i * 90, 450)}ms`;
      observer.observe(ev);
      if (i < 3) {
        requestAnimationFrame(() => ev.classList.add("is-shown"));
      }
    });
  }

  /* ==========================================================
     4. LIGHTBOX ELEGANTE PARA A IMAGEM DA GALERIA
     ========================================================== */
  function iniciarLightboxElegante() {
    const galeria = document.querySelector(".galeria");
    if (!galeria) return;

    const lightbox = document.createElement("div");
    lightbox.className = "vdb-lightbox-elegante";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Imagem ampliada da ocorrência");
    lightbox.hidden = true;

    lightbox.innerHTML = `
      <div class="vdb-lb-fundo" data-lb-fechar></div>
      <div class="vdb-lb-painel">
        <button type="button" class="vdb-lb-fechar" data-lb-fechar aria-label="Fechar imagem">&times;</button>
        <div class="vdb-lb-moldura">
          <img src="" alt="" />
        </div>
        <div class="vdb-lb-rodape">
          <span class="vdb-lb-legenda"></span>
          <span class="vdb-lb-dica">Clique na imagem para alternar zoom</span>
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);

    const painel = lightbox.querySelector(".vdb-lb-painel");
    const moldura = lightbox.querySelector(".vdb-lb-moldura");
    const img = lightbox.querySelector("img");
    const legenda = lightbox.querySelector(".vdb-lb-legenda");
    let disparador = null;

    const abrir = (src, alt, gatilho) => {
      disparador = gatilho || document.activeElement;
      moldura.classList.remove("is-zoomed");
      img.src = src;
      img.alt = alt || "Foto da ocorrência";
      legenda.textContent = alt || "Foto anexada na ocorrência";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          lightbox.classList.add("is-open");
        });
      });
    };

    const fechar = () => {
      if (lightbox.hidden) return;
      lightbox.classList.remove("is-open");
      moldura.classList.remove("is-zoomed");
      document.body.style.overflow = "";

      const tempo = prefersReducedMotion() ? 0 : 320;
      setTimeout(() => {
        lightbox.hidden = true;
        img.src = "";
        if (disparador && typeof disparador.focus === "function") disparador.focus();
      }, tempo);
    };

    img.addEventListener("click", (e) => {
      e.stopPropagation();
      moldura.classList.toggle("is-zoomed");
    });

    painel.addEventListener("click", (e) => {
      if (e.target === painel) fechar();
    });

    lightbox.querySelectorAll("[data-lb-fechar]").forEach((el) => {
      el.addEventListener("click", fechar);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) fechar();
    });

    galeria.addEventListener("click", (e) => {
      const link = e.target.closest("a.foto");
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;

      e.preventDefault();
      const fotoImg = link.querySelector("img");
      abrir(link.getAttribute("href") || fotoImg?.src, fotoImg?.alt, link);
    });
  }

  /* ==========================================================
     5. MODAL EM .botao-contato
     ========================================================== */
  function iniciarModalContato() {
    const btn = document.querySelector(".duvidas .botao-contato");
    if (!btn) return;

    const modal = document.createElement("div");
    modal.className = "vdb-modal-contato";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.hidden = true;
    modal.innerHTML = `
      <div class="vdb-lb-fundo" data-modal-fechar></div>
      <div class="vdb-modal-box">
        <button type="button" class="vdb-lb-fechar" data-modal-fechar aria-label="Fechar janela">&times;</button>
        <h3>Falar com a equipe</h3>
        <p class="vdb-modal-sub"></p>
        <form>
          <label>
            Seu nome ou e-mail
            <input type="text" required placeholder="Ex.: maria@bairro.com" />
          </label>
          <label>
            Sua mensagem
            <textarea rows="4" required placeholder="Como podemos ajudar nesta ocorrência?"></textarea>
          </label>
          <div class="vdb-modal-botoes">
            <button type="submit">Enviar mensagem</button>
            <a href="mailto:vozdobairro@plataforma.com" data-mail>Abrir e-mail</a>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const sub = modal.querySelector(".vdb-modal-sub");
    const mail = modal.querySelector("[data-mail]");
    const form = modal.querySelector("form");

    const abrir = () => {
      const num =
        document.querySelector(".cabecalho-ocorrencia div p")?.textContent?.trim() || "#VB-2025-0001";
      const tit = document.querySelector(".ocorrencia > h2")?.textContent?.trim() || "";
      sub.textContent = `Referente a ${num} — ${tit}`;
      mail.href = `mailto:vozdobairro@plataforma.com?subject=${encodeURIComponent(
        `Ocorrência ${num}`
      )}`;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => modal.classList.add("is-open"));
      form.querySelector("input")?.focus();
    };

    const fechar = () => {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
      setTimeout(() => {
        modal.hidden = true;
      }, prefersReducedMotion() ? 0 : 250);
    };

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      abrir();
    });

    modal.querySelectorAll("[data-modal-fechar]").forEach((el) => {
      el.addEventListener("click", fechar);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) fechar();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      fechar();
      form.reset();
      mostrarToast("Mensagem enviada à equipe Voz do Bairro!");
    });
  }

  /* ==========================================================
     6. UTILITÁRIOS E ESTILOS
     ========================================================== */
  function mostrarToast(texto) {
    let wrap = document.querySelector(".vdb-toasts");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "vdb-toasts";
      document.body.appendChild(wrap);
    }

    const item = document.createElement("div");
    item.className = "vdb-toast-item";
    item.textContent = texto;
    wrap.appendChild(item);

    requestAnimationFrame(() => item.classList.add("is-visible"));
    setTimeout(() => {
      item.classList.remove("is-visible");
      setTimeout(() => item.remove(), 280);
    }, 3000);
  }

  function agoraFormatado() {
    const d = new Date();
    const meses = [
      "jan.", "fev.", "mar.", "abr.", "mai.", "jun.",
      "jul.", "ago.", "set.", "out.", "nov.", "dez.",
    ];
    return `${String(d.getDate()).padStart(2, "0")} de ${meses[d.getMonth()]} de ${d.getFullYear()} às ${String(
      d.getHours()
    ).padStart(2, "0")}h${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function injetarEstilosElegantes() {
    if (document.getElementById("vdb-estilos-elegantes")) return;
    const style = document.createElement("style");
    style.id = "vdb-estilos-elegantes";
    style.textContent = `
       Letras pulando de forma elegante */
      presentacao h1,
      .ocorrencia > h2 {
        cursor: pointer;
        user-select: none;
      }

      .vdb-palavra {
        display: inline-block;
        white-space: nowrap;
      }

      .vdb-letra {
        display: inline-block;
        transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.25s ease;
        will-change: transform;
      }

      @keyframes vdbPulinhoSuave {
        0% { transform: translateY(0) scale(1); }
        38% { transform: translateY(-7px) scale(1.06); color: var(--verde-medio); }
        70% { transform: translateY(2px) scale(0.98); }
        100% { transform: translateY(0) scale(1); }
      }

      @keyframes vdbPulinhoClique {
        0% { transform: translateY(0) scale(1); }
        22% { transform: translateY(-12px) scale(1.1); color: var(--verde-medio); }
        45% { transform: translateY(1px) scale(0.97); }
        68% { transform: translateY(-6px) scale(1.04); color: var(--verde-medio); }
        100% { transform: translateY(0) scale(1); }
      }

      .vdb-letra.is-jumping-hover {
        animation: vdbPulinhoSuave 0.48s cubic-bezier(0.34, 1.56, 0.64, 1) both;
      }

      .vdb-letra.is-jumping-click {
        animation: vdbPulinhoClique 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) both;
      }

      /* Histórico com mais movimento */
      .vdb-evento-animado {
        opacity: 0;
        transform: translateX(-14px);
        transition: opacity 0.45s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease;
        border-radius: 12px;
        padding-right: 10px;
      }

      .vdb-evento-animado.is-shown {
        opacity: 1;
        transform: translateX(0);
      }

      .vdb-evento-animado:hover {
        background-color: rgba(166, 242, 58, 0.16);
      }

      .vdb-evento-animado.atual .marcador {
        box-shadow: 0 0 0 0 rgba(166, 242, 58, 0.7);
        animation: vdbAnelAtivo 2s infinite;
      }

      @keyframes vdbAnelAtivo {
        0% { box-shadow: 0 0 0 0 rgba(166, 242, 58, 0.75); }
        70% { box-shadow: 0 0 0 8px rgba(166, 242, 58, 0); }
        100% { box-shadow: 0 0 0 0 rgba(166, 242, 58, 0); }
      }

      /* Barra interativa na apresentação */
      .vdb-barra-acao {
        margin-top: 20px;
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
      }

      .vdb-seletor {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: var(--branco);
        border: 1px solid var(--borda);
        border-radius: 999px;
        padding: 6px 14px;
        font-size: 0.78rem;
        font-weight: 600;
        color: var(--verde-escuro);
      }

      .vdb-seletor select {
        border: none;
        background: transparent;
        font-family: inherit;
        font-size: 0.78rem;
        font-weight: 600;
        color: var(--preto);
        cursor: pointer;
        outline: none;
      }

      .vdb-btn-acao {
        background: var(--verde-escuro);
        color: var(--branco);
        border: none;
        border-radius: 999px;
        padding: 8px 18px;
        font-family: inherit;
        font-size: 0.78rem;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s, transform 0.2s;
      }

      .vdb-btn-acao:hover {
        background: var(--verde-medio);
        transform: translateY(-1px);
      }

      /* Menu mobile <= 720px */
      .vdb-menu-toggle {
        display: none;
        flex-direction: column;
        justify-content: center;
        gap: 5px;
        width: 40px;
        height: 40px;
        padding: 8px;
        background: var(--verde-claro);
        border: 1.5px solid var(--borda);
        border-radius: 10px;
        cursor: pointer;
      }

      .vdb-menu-toggle span {
        display: block;
        width: 100%;
        height: 2px;
        background: var(--verde-escuro);
        transition: transform 0.25s ease, opacity 0.2s ease;
      }

      .vdb-menu-toggle.is-active span:nth-child(1) {
        transform: translateY(7px) rotate(45deg);
      }
      .vdb-menu-toggle.is-active span:nth-child(2) {
        opacity: 0;
      }
      .vdb-menu-toggle.is-active span:nth-child(3) {
        transform: translateY(-7px) rotate(-45deg);
      }

      @media (max-width: 720px) {
        .topo {
          flex-direction: row !important;
          flex-wrap: wrap;
          align-items: center !important;
        }
        .vdb-menu-toggle {
          display: flex;
        }
        .menu {
          display: none !important;
          width: 100%;
          flex-direction: column;
          align-items: flex-start;
          padding-top: 12px;
        }
        .menu.vdb-aberto {
          display: flex !important;
        }
      }

      /* Lightbox elegante */
      .vdb-lightbox-elegante,
      .vdb-modal-contato {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .vdb-lightbox-elegante[hidden],
      .vdb-modal-contato[hidden] {
        display: none;
      }

      .vdb-lightbox-elegante.is-open,
      .vdb-modal-contato.is-open {
        opacity: 1;
      }

      .vdb-lb-fundo {
        position: fixed;
        inset: 0;
        background: rgba(17, 29, 17, 0.72);
        backdrop-filter: blur(6px);
      }

      .vdb-lb-painel,
      .vdb-modal-box {
        position: relative;
        z-index: 1;
        background: var(--verde-claro);
        border: 2px solid var(--borda);
        border-radius: 20px;
        padding: 20px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
        transform: translateY(14px) scale(0.95);
        transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .vdb-lightbox-elegante.is-open .vdb-lb-painel,
      .vdb-modal-contato.is-open .vdb-modal-box {
        transform: translateY(0) scale(1);
      }

      .vdb-lb-painel {
        max-width: min(92vw, 820px);
        width: auto;
      }

      .vdb-lb-moldura {
        overflow: hidden;
        border-radius: 14px;
        max-height: 72vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--branco);
      }

      .vdb-lb-moldura img {
        max-width: 100%;
        max-height: 72vh;
        object-fit: contain;
        cursor: zoom-in;
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .vdb-lb-moldura.is-zoomed img {
        transform: scale(1.45);
        cursor: zoom-out;
      }

      .vdb-lb-rodape {
        margin-top: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        font-size: 0.8rem;
        color: var(--verde-escuro);
      }

      .vdb-lb-legenda {
        font-weight: 600;
      }

      .vdb-lb-dica {
        font-size: 0.72rem;
        opacity: 0.8;
      }

      .vdb-lb-fechar {
        position: absolute;
        top: 10px;
        right: 12px;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 2px solid var(--borda);
        background: var(--branco);
        color: var(--preto);
        font-size: 1.25rem;
        line-height: 1;
        cursor: pointer;
        z-index: 2;
        transition: transform 0.2s ease, background-color 0.2s ease;
      }

      .vdb-lb-fechar:hover {
        background: var(--verde-tag);
        transform: rotate(90deg);
      }

      .vdb-modal-box {
        width: 100%;
        max-width: 440px;
        padding: 24px;
      }

      .vdb-modal-box h3 {
        color: var(--verde-escuro);
        margin-bottom: 4px;
      }

      .vdb-modal-sub {
        font-size: 0.78rem;
        color: var(--verde-escuro);
        margin-bottom: 14px;
      }

      .vdb-modal-box form {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .vdb-modal-box label {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--verde-escuro);
      }

      .vdb-modal-box input,
      .vdb-modal-box textarea {
        padding: 10px 12px;
        border-radius: 10px;
        border: 1.5px solid var(--borda);
        background: var(--branco);
        font-family: inherit;
        font-size: 0.85rem;
      }

      .vdb-modal-botoes {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 4px;
      }

      .vdb-modal-botoes button {
        background: var(--verde-escuro);
        color: var(--branco);
        border: none;
        border-radius: 999px;
        padding: 10px 20px;
        font-family: inherit;
        font-size: 0.82rem;
        font-weight: 600;
        cursor: pointer;
      }

      .vdb-modal-botoes a {
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--verde-escuro);
        text-decoration: underline;
      }

      /* Toasts */
      .vdb-toasts {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .vdb-toast-item {
        background: var(--verde-escuro);
        color: var(--branco);
        border: 2px solid var(--lima);
        border-radius: 999px;
        padding: 10px 18px;
        font-size: 0.8rem;
        font-weight: 500;
        opacity: 0;
        transform: translateY(10px);
        transition: opacity 0.25s ease, transform 0.25s ease;
      }

      .vdb-toast-item.is-visible {
        opacity: 1;
        transform: translateY(0);
      }
    `;
    document.head.appendChild(style);
  }
})();