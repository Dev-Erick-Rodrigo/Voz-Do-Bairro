(() => {
  "use strict";

  const OCORRENCIAS_DB_PADRAO = {
    "VB-2025-0001": {
      numero: "#VB-2025-0001",
      etapaAtual: 1,
      statusTexto: "Em análise",
      corPonto: "#e5532d",
      titulo: "Buraco na Rua das Flores",
      localizacao: "Rua das Flores, 123 -\nJardim das Oliveiras",
      categoria: "Vias e calçadas",
      dataCadastro: "22 de abr. de 2025",
      descricao: "Buraco no asfalto localizado na Rua das Flores, próximo ao número 123. O problema tem causado transtornos para os moradores e motoristas da região.",
      mensagemStatus: "A equipe responsável está verificando as informações da ocorrência.",
      avisoTitulo: "Importante",
      avisoTexto: "A equipe responsável está verificando as informações da ocorrência.",
      imagens: ["../assets/img/buraco voz do bairro.jpeg"],
      historico: [
        { estado: "concluido", dataHora: "22 de abr. de 2025 às 14h32", titulo: "Ocorrência cadastrada", descricao: "Sua ocorrência foi registrada no sistema com sucesso." },
        { estado: "atual", dataHora: "23 de abr. de 2025 às 09h17", titulo: "Em análise", descricao: "A equipe responsável está avaliando a demanda." },
        { estado: "futuro", dataHora: "Em breve", titulo: "Programação de equipe", descricao: "Definição da data e da equipe técnica." }
      ]
    }
  };

  function obterBaseOcorrencias() {
    const base = { ...OCORRENCIAS_DB_PADRAO };
    try {
      const salvasJSON = localStorage.getItem("ocorrenciasVozDoBairro");
      if (salvasJSON) {
        const listaSalva = JSON.parse(salvasJSON);
        if (Array.isArray(listaSalva)) {
          listaSalva.forEach((oc) => {
            const num = oc.protocolo || "#VB-2026-0000";
            const imgArray = oc.imagem ? [oc.imagem] : ["../assets/img/buraco voz do bairro.jpeg"];
            const statusTxt = oc.status || "Em andamento";
            
            base[num] = {
              numero: num,
              etapaAtual: 2,
              statusTexto: statusTxt,
              corPonto: statusTxt.toLowerCase().includes("resolvido") ? "#1f7a2e" : "#eab308",
              titulo: oc.titulo || oc.campoTituloOcorrencia || "Ocorrência Registada",
              localizacao: oc.rua || oc.bairro || "Endereço informado",
              categoria: oc.categoria || "Geral",
              dataCadastro: oc.data || "Hoje",
              descricao: oc.descricao || "Sem descrição informada.",
              mensagemStatus: "Sua ocorrência foi registada e está a ser processada pela central.",
              avisoTitulo: "Acompanhamento Ativo",
              avisoTexto: "As atualizações de campo aparecerão aqui em breve.",
              imagens: imgArray,
              historico: [
                { estado: "concluido", dataHora: "Recentemente", titulo: "Ocorrência cadastrada", descricao: "Recebida pela plataforma." },
                { estado: "atual", dataHora: "Em andamento", titulo: statusTxt, descricao: "Aguardando triagem técnica." }
              ]
            };
          });
        }
      }
    } catch (e) {
      console.error("Erro ao carregar ocorrências", e);
    }
    return base;
  }

  let OCORRENCIAS_DB = obterBaseOcorrencias();
  let idAtivo = Object.keys(OCORRENCIAS_DB)[0];

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", () => {
    injetarEstilosElegantes();
    inicializarSistemaPopupGSAP();
    iniciarBarraControles();
    carregarInicial();
    iniciarLightboxElegante();
    iniciarModalContato();
    animarHistoricoEmCascata();
  });

  function iniciarBarraControles() {
    const containerHero = document.querySelector(".apresentacao-conteudo");
    if (!containerHero) return;

    OCORRENCIAS_DB = obterBaseOcorrencias();

    const barra = document.createElement("div");
    barra.className = "vdb-barra-acao";
    barra.style.marginTop = "20px";
    barra.style.display = "flex";
    barra.style.alignItems = "center";
    barra.style.gap = "12px";
    barra.style.flexWrap = "wrap";
    
    let opcoesHTML = "";
    Object.keys(OCORRENCIAS_DB).forEach((key) => {
      const item = OCORRENCIAS_DB[key];
      opcoesHTML += `<option value="${key}">${item.numero} — ${item.titulo}</option>`;
    });

    barra.innerHTML = `
      <label class="vdb-seletor">
        <span>Selecione sua Ocorrência:</span>
        <select aria-label="Escolher ocorrência" id="seletorOcorrenciaAcompanhamento">
          ${opcoesHTML}
        </select>
      </label>
    `;

    containerHero.appendChild(barra);

    const select = barra.querySelector("select");
    if (select) {
      select.value = idAtivo;
      select.addEventListener("change", () => {
        idAtivo = select.value;
        renderizarDados(OCORRENCIAS_DB[idAtivo]);
      });
    }
  }

  function carregarInicial() {
    const params = new URLSearchParams(window.location.search);
    const idUrl = (params.get("id") || "").replace(/^#/, "").toUpperCase();
    if (idUrl && OCORRENCIAS_DB[idUrl]) idAtivo = idUrl;

    const select = document.querySelector("#seletorOcorrenciaAcompanhamento");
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
      tituloEl.textContent = dados.titulo;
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
    }

    renderizarFotos(dados.imagens);
    renderizarHistorico(dados.historico);
  }

  function renderizarFotos(listaImagens) {
    const galeria = document.querySelector(".galeria");
    if (!galeria) return;

    if (!Array.isArray(listaImagens) || listaImagens.length === 0) {
      galeria.innerHTML = `
        <div class="sem-foto">
          <span>▧</span>
          <p>Nenhuma foto<br>foi enviada.</p>
        </div>
      `;
      return;
    }

    galeria.innerHTML = listaImagens.map(src => `
      <a href="${src}" class="foto" aria-label="Abrir foto em tamanho maior" target="_blank">
        <img src="${src}" alt="Foto da ocorrência">
      </a>
    `).join("");

    if (listaImagens.length === 1) {
      galeria.innerHTML += `
        <div class="sem-foto">
          <span>▧</span>
          <p>Nenhuma outra foto<br>foi enviada.</p>
        </div>
      `;
    }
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

  function iniciarLightboxElegante() {
    const galeria = document.querySelector(".galeria");
    if (!galeria) return;
    galeria.addEventListener("click", (e) => {
      const link = e.target.closest("a.foto");
      if (!link) return;
      e.preventDefault();
      window.open(link.href, "_blank");
    });
  }

  function iniciarModalContato() {
    const btn = document.querySelector(".duvidas .botao-contato");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      mostrarPopupVDB(
        "Fale com a Equipe",
        "Para esclarecer dúvidas ou enviar novas informações, envie um e-mail diretamente para:\nvozdobairro@plataforma.com",
        null,
        "Entendido"
      );
    });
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
      .vdb-seletor {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: #ffffff;
        border: 2px solid #3E4C35;
        border-radius: 999px;
        padding: 8px 18px;
        font-size: 0.9rem;
        font-weight: 600;
        color: #3E4C35;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      }
      .vdb-seletor select {
        border: none;
        background: transparent;
        font-family: inherit;
        font-size: 0.9rem;
        font-weight: 700;
        color: #2c3825;
        cursor: pointer;
        outline: none;
      }
      .vdb-evento-animado {
        opacity: 0;
        transform: translateX(-14px);
        transition: opacity 0.45s ease, transform 0.45s ease;
      }
      .vdb-evento-animado.is-shown {
        opacity: 1;
        transform: translateX(0);
      }
    `;
    document.head.appendChild(style);
  }
})();

function inicializarSistemaPopupGSAP() {
  if (typeof window.gsap === "undefined" && !document.getElementById("vdb-gsap-cdn")) {
    const scriptGsap = document.createElement("script");
    scriptGsap.id = "vdb-gsap-cdn";
    scriptGsap.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js";
    document.head.appendChild(scriptGsap);
  }

  if (!document.getElementById("vdb-popup-styles")) {
    const style = document.createElement("style");
    style.id = "vdb-popup-styles";
    style.textContent = `
      .vdb-popup-overlay {
        position: fixed;
        inset: 0;
        background: rgba(17, 29, 17, 0.55);
        backdrop-filter: blur(5px);
        z-index: 99999;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .vdb-popup-card {
        background: #ffffff;
        border: 2px solid #2f4a2c;
        border-radius: 24px;
        padding: 32px 28px;
        max-width: 400px;
        width: 100%;
        text-align: center;
        box-shadow: 0 24px 60px rgba(47, 74, 44, 0.25);
        font-family: "Poppins", Arial, sans-serif;
      }
      .vdb-popup-icone {
        width: 58px;
        height: 58px;
        background: #edfbe9;
        color: #5f9e2a;
        font-size: 1.6rem;
        font-weight: 800;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 16px;
        border: 2px solid #a6f23a;
      }
      .vdb-popup-card h3 {
        color: #2f4a2c;
        font-size: 1.35rem;
        font-weight: 700;
        margin-bottom: 8px;
      }
      .vdb-popup-card p {
        color: #3e4c35;
        font-size: 0.9rem;
        line-height: 1.5;
        margin-bottom: 24px;
        white-space: pre-line;
      }
      .vdb-popup-btn {
        background: #2f4a2c;
        color: #ffffff;
        border: none;
        border-radius: 999px;
        padding: 12px 28px;
        font-family: inherit;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s, transform 0.15s;
        width: 100%;
      }
      .vdb-popup-btn:hover {
        background: #5f9e2a;
        transform: translateY(-1px);
      }
    `;
    document.head.appendChild(style);
  }

  if (!document.getElementById("vdbModalPopUp")) {
    const modalHTML = document.createElement("div");
    modalHTML.id = "vdbModalPopUp";
    modalHTML.className = "vdb-popup-overlay";
    modalHTML.innerHTML = `
      <div class="vdb-popup-card">
        <div class="vdb-popup-icone">✓</div>
        <h3 id="vdbPopupTitulo">Aviso</h3>
        <p id="vdbPopupMensagem"></p>
        <button type="button" id="vdbPopupBotao" class="vdb-popup-btn">OK, Entendido</button>
      </div>
    `;
    document.body.appendChild(modalHTML);
  }
}

function mostrarPopupVDB(titulo, mensagem, aoFecharCallback, textoBotao = "OK, Entendido") {
  const overlay = document.getElementById("vdbModalPopUp");
  if (!overlay) return;

  const card = overlay.querySelector(".vdb-popup-card");
  const icone = overlay.querySelector(".vdb-popup-icone");
  const tituloEl = document.getElementById("vdbPopupTitulo");
  const msgEl = document.getElementById("vdbPopupMensagem");
  const btn = document.getElementById("vdbPopupBotao");

  tituloEl.textContent = titulo;
  msgEl.textContent = mensagem;
  btn.textContent = textoBotao;
  overlay.style.display = "flex";

  const temGsap = typeof window.gsap !== "undefined";

  if (temGsap) {
    window.gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.28, ease: "power2.out" });
    window.gsap.fromTo(
      card,
      { scale: 0.6, y: 28, opacity: 0 },
      { scale: 1, y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
    );
    window.gsap.fromTo(
      icone,
      { scale: 0, rotation: -45 },
      { scale: 1, rotation: 0, duration: 0.55, delay: 0.12, ease: "back.out(2)" }
    );
  }

  const fecharPopup = (executarCallback = true) => {
    btn.removeEventListener("click", aoClicarBotao);
    overlay.removeEventListener("click", aoClicarFora);

    if (temGsap) {
      window.gsap.to(card, { scale: 0.85, opacity: 0, duration: 0.2, ease: "power2.in" });
      window.gsap.to(overlay, {
        opacity: 0,
        duration: 0.2,
        delay: 0.08,
        onComplete: () => {
          overlay.style.display = "none";
          if (executarCallback && typeof aoFecharCallback === "function") {
            aoFecharCallback();
          }
        },
      });
    } else {
      overlay.style.display = "none";
      if (executarCallback && typeof aoFecharCallback === "function") {
        aoFecharCallback();
      }
    }
  };

  const aoClicarBotao = () => fecharPopup(true);
  const aoClicarFora = (e) => {
    if (e.target === overlay) fecharPopup(false);
  };

  btn.addEventListener("click", aoClicarBotao);
  overlay.addEventListener("click", aoClicarFora);
}