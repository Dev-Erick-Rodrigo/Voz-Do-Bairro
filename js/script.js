document.addEventListener("DOMContentLoaded", () => {
  const btnHamburguer = document.querySelector(".vdb-hamburguer-btn");
  const menuLateral = document.querySelector(".vdb-menu-lateral");
  const overlay = document.querySelector(".vdb-menu-overlay");
  const btnFechar = document.querySelector(".vdb-fechar-menu");
  const botaoSairMobile = document.querySelector("#botaoSairMobile");

  function abrirMenu() {
    if (menuLateral && overlay) {
      menuLateral.classList.add("is-ativo");
      overlay.classList.add("is-ativo");
    }
  }

  function fecharMenu() {
    if (menuLateral && overlay) {
      menuLateral.classList.remove("is-ativo");
      overlay.classList.remove("is-ativo");
    }
  }

  if (btnHamburguer) btnHamburguer.addEventListener("click", abrirMenu);
  if (btnFechar) btnFechar.addEventListener("click", fecharMenu);
  if (overlay) overlay.addEventListener("click", fecharMenu);
  
  if (botaoSairMobile) {
    botaoSairMobile.addEventListener("click", (e) => {
      e.preventDefault();
      if (typeof mostrarPopupVDB === "function") {
        mostrarPopupVDB(
          "Até breve!",
          "A sua sessão foi encerrada com segurança.",
          () => {
            localStorage.removeItem("sessaoUtilizadorVozDoBairro");
            localStorage.removeItem("isLoggedIn");
            window.location.href = "./Login.html";
          },
          "Ir para o Login"
        );
      } else {
        localStorage.removeItem("sessaoUtilizadorVozDoBairro");
        localStorage.removeItem("isLoggedIn");
        window.location.href = "./Login.html";
      }
    });
  }
});

function confirmarSaidaDaConta(aoConfirmarCallback) {
  const overlay = document.getElementById("vdbModalConfirmacao");
  if (!overlay) {
    if (typeof aoConfirmarCallback === "function") aoConfirmarCallback();
    return;
  }

  const card = overlay.querySelector(".vdb-popup-card");
  const icone = overlay.querySelector(".vdb-popup-icone");
  const btnCancelar = document.getElementById("vdbBtnCancelar");
  const btnConfirmar = document.getElementById("vdbBtnConfirmarSair");

  overlay.style.display = "flex";

  const temGsap = typeof window.gsap !== "undefined";

  if (temGsap) {
    window.gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" });
    window.gsap.fromTo(
      card,
      { scale: 0.6, y: 25, opacity: 0 },
      { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }
    );
    window.gsap.fromTo(
      icone,
      { scale: 0, rotation: -45 },
      { scale: 1, rotation: 0, duration: 0.5, delay: 0.1, ease: "back.out(2)" }
    );
  }

  const fecharModal = (executarAcao) => {
    btnCancelar.removeEventListener("click", aoClicarCancelar);
    btnConfirmar.removeEventListener("click", aoClicarConfirmar);
    overlay.removeEventListener("click", aoClicarFora);

    if (temGsap) {
      window.gsap.to(card, { scale: 0.85, opacity: 0, duration: 0.18, ease: "power2.in" });
      window.gsap.to(overlay, {
        opacity: 0,
        duration: 0.18,
        delay: 0.05,
        onComplete: () => {
          overlay.style.display = "none";
          if (executarAcao && typeof aoConfirmarCallback === "function") {
            aoConfirmarCallback();
          }
        },
      });
    } else {
      overlay.style.display = "none";
      if (executarAcao && typeof aoConfirmarCallback === "function") {
        aoConfirmarCallback();
      }
    }
  };

  const aoClicarCancelar = () => fecharModal(false);
  const aoClicarConfirmar = () => fecharModal(true);
  const aoClicarFora = (e) => {
    if (e.target === overlay) fecharModal(false);
  };

  btnCancelar.addEventListener("click", aoClicarCancelar);
  btnConfirmar.addEventListener("click", aoClicarConfirmar);
  overlay.addEventListener("click", aoClicarFora);
}

const botaoSair = document.querySelector("#botaoSair");
  if (botaoSair) {
    botaoSair.addEventListener("click", (evento) => {
      evento.preventDefault();
      
      localStorage.removeItem(CHAVE_SESSAO);
      localStorage.removeItem("isLoggedIn");
      
      window.location.href = "./Login.html";
    });
  }