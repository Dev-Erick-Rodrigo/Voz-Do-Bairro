/**
- VOZ DO BAIRRO – Registo de Novas Ocorrências com Pop-ups GSAP Personalizados
 */

(() => {
  "use strict";

  const formOcorrencia = document.getElementById("formOcorrencia");
  const numeroOcorrencia = document.getElementById("numeroOcorrencia");
  const selo = document.querySelector(".rascunho");
  const campoFotos = document.getElementById("fotos");
  const textoFotos = document.querySelector(".semFotos");
  const botaoLocalizacao = document.querySelector(".minhaLocalizacao");
  const CHAVE_RASCUNHO = "vozDoBairroRascunho";

  let imagemBase64Atual = "";

  const camposObrigatorios = [
    { id: "campoTituloOcorrencia", mensagem: "Escreva um título para a ocorrência." },
    { id: "ruaEnumero", mensagem: "Informe a rua e o número." },
    { id: "bairro", mensagem: "Informe o bairro." },
    { id: "descricao", mensagem: "Descreva o que está acontecendo." },
  ];

  inicializarSistemaPopupGSAP();

  function validarFormulario() {
    let primeiroComErro = null;
    camposObrigatorios.forEach(({ id }) => {
      const campo = document.getElementById(id);
      if (campo && campo.value.trim() === "") {
        campo.classList.add("erro");
        if (!primeiroComErro) primeiroComErro = campo;
      } else if (campo) {
        campo.classList.remove("erro");
      }
    });
    if (primeiroComErro) {
      primeiroComErro.focus();
      mostrarPopupVDB("Campos em falta", "Por favor, preencha todos os campos obrigatórios antes de continuar.");
    }
    return primeiroComErro === null;
  }

  function gerarProtocolo() {
    const ano = new Date().getFullYear();
    const numero = Math.floor(10000 + Math.random() * 90000);
    return `VB-${ano}-${numero}`;
  }

  if (campoFotos) {
    campoFotos.addEventListener("change", (e) => {
      const arquivo = e.target.files[0];
      if (!arquivo) return;

      const leitor = new FileReader();
      leitor.onload = function(eventoLeitura) {
        const imagemOriginal = new Image();
        imagemOriginal.src = eventoLeitura.target.result;
        
        imagemOriginal.onload = function() {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          const MAX_WIDTH = 600;
          const MAX_HEIGHT = 600;
          let largura = imagemOriginal.width;
          let altura = imagemOriginal.height;

          if (largura > altura) {
            if (largura > MAX_WIDTH) {
              altura *= MAX_WIDTH / largura;
              largura = MAX_WIDTH;
            }
          } else {
            if (altura > MAX_HEIGHT) {
              largura *= MAX_HEIGHT / altura;
              altura = MAX_HEIGHT;
            }
          }

          canvas.width = largura;
          canvas.height = altura;
          ctx.drawImage(imagemOriginal, 0, 0, largura, altura);

          imagemBase64Atual = canvas.toDataURL("image/jpeg", 0.7);

          textoFotos.textContent = `1 foto otimizada: ${arquivo.name}`;
          textoFotos.classList.add("comFotos");
          mostrarPopupVDB("Foto Carregada", "A sua foto foi otimizada e anexada com sucesso.");
        };
      };
      leitor.readAsDataURL(arquivo);
    });
  }
  if (botaoLocalizacao) {
    botaoLocalizacao.addEventListener("click", () => {
      if (!("geolocation" in navigator)) {
        mostrarPopupVDB("Erro de Localização", "O seu navegador não permite usar a geolocalização.");
        return;
      }
      
      mostrarPopupVDB("A localizar...", "A procurar a sua posição exata por GPS e a consultar a API de endereços.");
      
      navigator.geolocation.getCurrentPosition(
        async (posicao) => {
          const { latitude, longitude } = posicao.coords;
          
          try {
            const resposta = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`);
            const dadosLocal = await resposta.json();
            
            if (dadosLocal && dadosLocal.address) {
              const endereco = dadosLocal.address;
              const ruaFormatada = endereco.road || endereco.pedestrian || endereco.suburb || "Rua não identificada";
              const numeroCasa = endereco.house_number ? `, ${endereco.house_number}` : "";
              const bairroFormatado = endereco.suburb || endereco.neighbourhood || endereco.city_district || "";

              formOcorrencia.ruaEnumero.value = `${ruaFormatada}${numeroCasa}`;
              if (bairroFormatado && formOcorrencia.bairro) {
                formOcorrencia.bairro.value = bairroFormatado;
              }
              mostrarPopupVDB("Localização Encontrada", `Endereço detetado com sucesso:\n${ruaFormatada}${numeroCasa}`);
            } else {
              formOcorrencia.ruaEnumero.value = `Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)}`;
              mostrarPopupVDB("Localização Obtida", "Coordenadas GPS obtidas com sucesso.");
            }
          } catch (erro) {
            console.error("Erro ao buscar endereço:", erro);
            formOcorrencia.ruaEnumero.value = `Lat: ${latitude.toFixed(4)}, Long: ${longitude.toFixed(4)}`;
            mostrarPopupVDB("Localização Obtida", "Localização registada com sucesso.");
          }
        },
        (erro) => {
          console.error(erro);
          mostrarPopupVDB("Permissão Negada", "Não foi possível aceder à sua localização. Verifique as permissões do navegador.");
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  }

  if (formOcorrencia) {
    formOcorrencia.addEventListener("submit", (evento) => {
      evento.preventDefault();
      if (!validarFormulario()) return;

      const protocolo = gerarProtocolo();
      const dadosOcorrencia = new FormData(formOcorrencia);
      
      let emailUtilizadorAtual = "";
      try {
        const sessao = JSON.parse(localStorage.getItem("sessaoUtilizadorVozDoBairro"));
        if (sessao && sessao.email) {
          emailUtilizadorAtual = sessao.email;
        }
      } catch (e) {}

      const novaOcorrenciaCompleta = {
        protocolo: protocolo,
        titulo: dadosOcorrencia.get("campoTituloOcorrencia"),
        categoria: dadosOcorrencia.get("categoria"),
        rua: dadosOcorrencia.get("ruaEnumero"),
        bairro: dadosOcorrencia.get("bairro"),
        descricao: dadosOcorrencia.get("descricao"),
        nivel: dadosOcorrencia.get("nivel"),
        status: "Em andamento",
        data: new Date().toLocaleDateString("pt-BR"),
        emailUtilizador: emailUtilizadorAtual,
        imagem: imagemBase64Atual || "../assets/img/buraco voz do bairro.jpeg"
      };

      const CHAVE_LISTA_OCORRENCIAS = "ocorrenciasVozDoBairro";
      const listaAtual = JSON.parse(localStorage.getItem(CHAVE_LISTA_OCORRENCIAS)) || [];
      listaAtual.push(novaOcorrenciaCompleta);
      localStorage.setItem(CHAVE_LISTA_OCORRENCIAS, JSON.stringify(listaAtual));

      if (numeroOcorrencia) numeroOcorrencia.textContent = protocolo;
      if (selo) {
        selo.textContent = "Enviada";
        selo.classList.add("enviada");
      }
      
      localStorage.removeItem(CHAVE_RASCUNHO);
      formOcorrencia.reset();
  
      mostrarPopupVDB(
        "Ocorrência Registada!",
        `O seu protocolo gerado é: ${protocolo}. Clique abaixo para acompanhar o estado.`,
        () => {
          window.location.href = "./home.html";
        },
        "Ir para a Página Inicial"
      );
    });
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