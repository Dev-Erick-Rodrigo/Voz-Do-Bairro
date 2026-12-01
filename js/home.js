document.addEventListener("DOMContentLoaded", () => {
  const CHAVE_SESSAO = "sessaoUtilizadorVozDoBairro";

  const sessaoJSON = localStorage.getItem(CHAVE_SESSAO);
  const estaLogado = localStorage.getItem("isLoggedIn");

  if (!estaLogado || !sessaoJSON) {
    window.location.href = "./Login.html";
    return;
  }

  inicializarSistemaPopupGSAP();

  const utilizador = JSON.parse(sessaoJSON);
  const nomeEl = document.querySelector("#nomeUtilizador");
  if (nomeEl && utilizador.nome) {
    const primeiroNome = utilizador.nome.split(" ")[0];
    nomeEl.textContent = primeiroNome;
  }

  const bairroTextoDinamico = document.querySelector("#bairroTextoDinamico");
  const bairroCardEl = document.querySelector("#bairroUtilizador");

  if (utilizador.bairro && utilizador.bairro !== "Não informado") {
    if (bairroTextoDinamico) {
      bairroTextoDinamico.textContent = utilizador.bairro;
    }
    if (bairroCardEl) {
      bairroCardEl.textContent = utilizador.bairro;
    }
  }

  const ocorrenciasSalvasJSON =
    localStorage.getItem("ocorrenciasVozDoBairro") ||
    localStorage.getItem("vozDoBairroRascunho");
  let listaOcorrencias = [];

  if (ocorrenciasSalvasJSON) {
    try {
      const parsed = JSON.parse(ocorrenciasSalvasJSON);
      listaOcorrencias = Array.isArray(parsed) ? parsed : [parsed];
    } catch (e) {
      listaOcorrencias = [];
    }
  }

  const minhasOcorrencias = listaOcorrencias.filter(
    (oc) => !oc.emailUtilizador || oc.emailUtilizador === utilizador.email
  );

  const totalDenuncias = minhasOcorrencias.length;
  const emAndamentoCount = minhasOcorrencias.filter(
    (oc) => {
      const st = (oc.status || "em andamento").toLowerCase();
      return st.includes("andamento") || st.includes("sendo") || st.includes("enviada") || st.includes("pendente");
    }
  ).length;

  const cardEsquerdaInfo = document.querySelector(".homeHeroLeftInfo");
  const cardDireitaInfo = document.querySelector(".homeHeroRightInfo");

  if (cardEsquerdaInfo) cardEsquerdaInfo.textContent = emAndamentoCount;
  if (cardDireitaInfo) cardDireitaInfo.textContent = totalDenuncias;

  const contentorOcorrencias = document.querySelector(".homeRequestBox");

  function renderizarOcorrencias(filtro = "todos") {
    if (!contentorOcorrencias) return;

    if (minhasOcorrencias.length === 0) {
      contentorOcorrencias.innerHTML = `<p style="text-align: center; color: #666; padding: 20px;">Ainda não existem ocorrências registadas.</p>`;
      return;
    }

    let ocorrenciasFiltradas = minhasOcorrencias;

    if (filtro === "sendo-resolvidos") {
      ocorrenciasFiltradas = minhasOcorrencias.filter((oc) => {
        const status = (oc.status || "em andamento").toLowerCase();
        return (
          status.includes("andamento") ||
          status.includes("sendo") ||
          status.includes("pendente") ||
          status.includes("enviada")
        );
      });
    } else if (filtro === "resolvidos") {
      ocorrenciasFiltradas = minhasOcorrencias.filter((oc) => {
        const status = (oc.status || "").toLowerCase();
        return (
          status.includes("concluído") ||
          status.includes("concluido") ||
          status.includes("resolvido") ||
          status.includes("solucionado")
        );
      });
    }

    if (ocorrenciasFiltradas.length === 0) {
      contentorOcorrencias.innerHTML = `<p style="text-align: center; color: #666; padding: 20px;">Nenhuma ocorrência encontrada para este filtro.</p>`;
      return;
    }

    contentorOcorrencias.innerHTML = "";

    ocorrenciasFiltradas.forEach((oc) => {
      const cartao = document.createElement("div");
      cartao.className = "homeRequestCard";
      cartao.style.cursor = "pointer";

      const imagemSrc = oc.imagem || "../assets/img/buraco voz do bairro.jpeg";
      const protocolo = oc.protocolo || "#VB-2026-0000";
      const titulo = oc.titulo || oc.campoTituloOcorrencia || "Ocorrência Registada";
      const statusTexto = oc.status || "Em andamento";
      
      const stLower = statusTexto.toLowerCase();
      const isResolvido = stLower.includes("resolvido") || stLower.includes("concluído") || stLower.includes("concluido");

      const corFundoStatus = isResolvido ? "#dcf6d3" : "#fef3c7";
      const corTextoStatus = isResolvido ? "#1f7a2e" : "#b45309";

      cartao.innerHTML = `
        <img src="${imagemSrc}" alt="Foto da Ocorrência" class="homeRequestImg">
        <div class="homeRequestContent">
            <div class="homeRequestCardTop">
                <span class="homeRequestStatus" style="background-color: ${corFundoStatus}; color: ${corTextoStatus};">
                    ${statusTexto} 
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </span>
                <span class="homeRequestProtocolNum">${protocolo}</span>
            </div>
            <h3>${titulo}</h3>
            <p class="homeRequestDesc">${oc.descricao || "Sem descrição informada."}</p>
            <hr class="homeRequestDivider">
            <div class="homeRequestLocation">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3E4C35" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <span>${oc.rua || oc.bairro || utilizador.bairro}</span>
            </div>
        </div>
      `;

      cartao.addEventListener("click", () => {
        mostrarPopupVDB(
          `Protocolo ${protocolo}`,
          `Estado atual: "${statusTexto}". Deseja abrir a página de acompanhamento detalhado desta ocorrência?`,
          () => {
            window.location.href = `./acompanhamento.html?id=${encodeURIComponent(protocolo)}`;
          },
          "Acompanhar Ocorrência"
        );
      });

      contentorOcorrencias.appendChild(cartao);
    });
  }

  renderizarOcorrencias("todos");

  const botoesFiltro = document.querySelectorAll("button, .btn-filtro, [data-filtro], .homeRequestsFilter");

  botoesFiltro.forEach((botao) => {
    const textoBotao = botao.textContent.trim().toLowerCase();
    if (textoBotao.includes("todos") || textoBotao.includes("sendo") || textoBotao.includes("resolvidos")) {
      botao.addEventListener("click", (e) => {
        e.preventDefault();
        botoesFiltro.forEach((b) => b.classList.remove("ativo", "active"));
        botao.classList.add("ativo", "active");

        let filtro = "todos";
        if (textoBotao.includes("sendo")) {
          filtro = "sendo-resolvidos";
        } else if (textoBotao.includes("resolvidos")) {
          filtro = "resolvidos";
        }

        renderizarOcorrencias(filtro);
      });
    }
  });

  const botaoSair = document.querySelector("#botaoSair");
  if (botaoSair) {
    botaoSair.addEventListener("click", (evento) => {
      evento.preventDefault();
      mostrarPopupVDB(
        "Até breve!",
        "A sua sessão foi encerrada com segurança.",
        () => {
          localStorage.removeItem(CHAVE_SESSAO);
          localStorage.removeItem("isLoggedIn");
          window.location.href = "./Login.html";
        },
        "Ir para o Login"
      );
    });
  }
});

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