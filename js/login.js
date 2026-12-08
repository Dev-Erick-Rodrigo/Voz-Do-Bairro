const form = document.querySelector("#loginForm");
const emailInput = document.querySelector("#email");
const senhaInput = document.querySelector("#senha");
const lembrarCheckbox = document.querySelector("#lembrarSenha");
const toggleSenhaIcon = document.querySelector("#toggleSenha");
const feedbackEl = document.querySelector("#loginFeedback");

const esqueciSenhaLink = document.querySelector("#esqueciSenhaLink");
const recuperarModal = document.querySelector("#recuperarModal");
const fecharRecuperarBtn = document.querySelector("#fecharRecuperarBtn");
const recuperarForm = document.querySelector("#recuperarForm");
const recuperarEmailInput = document.querySelector("#recuperarEmailInput");
const recuperarFeedbackEl = document.querySelector("#recuperarFeedback");

const STORAGE_EMAIL_KEY = "vozDoBairro_emailSalvo";
const CHAVE_LISTA_UTILIZADORES = "listaUtilizadoresVozDoBairro";
const CHAVE_UTILIZADOR_ANTIGA = "utilizadorVozDoBairro";
const CHAVE_UTILIZADOR_LEGADO = "vozDoBairro_utilizadorCadastrado";
const CHAVE_SESSAO = "vozDoBairro_usuarioLogado";

const MIN_SENHA = 6;
const MAX_SENHA = 16;

function mostrarFeedback(mensagem, tipo = "erro") {
  if (feedbackEl) {
    feedbackEl.textContent = mensagem;
    feedbackEl.classList.toggle("sucesso", tipo === "sucesso");
  }
}

function limparFeedback() {
  if (feedbackEl) {
    feedbackEl.textContent = "";
    feedbackEl.classList.remove("sucesso");
  }
  if (emailInput && emailInput.parentElement) {
    emailInput.parentElement.classList.remove("erro");
  }
  if (senhaInput && senhaInput.parentElement) {
    senhaInput.parentElement.classList.remove("erro");
  }
}

function mostrarFeedbackRecuperar(mensagem, tipo = "erro") {
  if (recuperarFeedbackEl) {
    recuperarFeedbackEl.textContent = mensagem;
    recuperarFeedbackEl.classList.toggle("sucesso", tipo === "sucesso");
  }
}

function limparFeedbackRecuperar() {
  if (recuperarFeedbackEl) {
    recuperarFeedbackEl.textContent = "";
    recuperarFeedbackEl.classList.remove("sucesso");
  }
  if (recuperarEmailInput && recuperarEmailInput.parentElement) {
    recuperarEmailInput.parentElement.classList.remove("erro");
  }
}

function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
}

function carregarEmailSalvo() {
  const emailSalvo = localStorage.getItem(STORAGE_EMAIL_KEY);
  if (emailSalvo && emailInput) {
    emailInput.value = emailSalvo;
    if (lembrarCheckbox) lembrarCheckbox.checked = true;
  }
}

function buscarUtilizadorPorEmail(email) {
  const emailNormalizado = email.trim().toLowerCase();

  const listaUtilizadoresJSON = localStorage.getItem(CHAVE_LISTA_UTILIZADORES);
  if (listaUtilizadoresJSON) {
    try {
      const listaUtilizadores = JSON.parse(listaUtilizadoresJSON);
      if (Array.isArray(listaUtilizadores)) {
        const encontrado = listaUtilizadores.find(
          (u) =>
            u &&
            typeof u.email === "string" &&
            u.email.trim().toLowerCase() === emailNormalizado
        );
        if (encontrado) return encontrado;
      }
    } catch (erro) {
      console.error("Erro ao ler lista de utilizadores:", erro);
    }
  }

  const jsonUnico =
    localStorage.getItem(CHAVE_UTILIZADOR_ANTIGA) ||
    localStorage.getItem(CHAVE_UTILIZADOR_LEGADO);

  if (jsonUnico) {
    try {
      const usuarioUnico = JSON.parse(jsonUnico);
      if (
        usuarioUnico &&
        typeof usuarioUnico.email === "string" &&
        usuarioUnico.email.trim().toLowerCase() === emailNormalizado
      ) {
        return usuarioUnico;
      }
    } catch (erro) {
      console.error("Erro ao ler utilizador salvo:", erro);
    }
  }

  return null;
}

function abrirModalRecuperar() {
  limparFeedbackRecuperar();
  if (!recuperarModal) return;

  recuperarModal.hidden = false;

  if (recuperarEmailInput) {
    const emailDigitado = emailInput ? emailInput.value.trim() : "";
    if (emailDigitado) {
      recuperarEmailInput.value = emailDigitado;
    }
    recuperarEmailInput.focus();
  }
}

function fecharModalRecuperar() {
  if (!recuperarModal) return;

  recuperarModal.hidden = true;
  limparFeedbackRecuperar();
  if (recuperarForm) recuperarForm.reset();
  if (esqueciSenhaLink) esqueciSenhaLink.focus();
}

if (toggleSenhaIcon && senhaInput) {
  toggleSenhaIcon.addEventListener("click", () => {
    const estaOculta = senhaInput.type === "password";
    senhaInput.type = estaOculta ? "text" : "password";

    toggleSenhaIcon.classList.toggle("bxs-lock-alt", !estaOculta);
    toggleSenhaIcon.classList.toggle("bxs-lock-open-alt", estaOculta);
  });
}

if (emailInput) emailInput.addEventListener("input", limparFeedback);
if (senhaInput) senhaInput.addEventListener("input", limparFeedback);

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    limparFeedback();

    const email = emailInput ? emailInput.value.trim() : "";
    const senha = senhaInput ? senhaInput.value : "";

    if (!email) {
      if (emailInput && emailInput.parentElement) {
        emailInput.parentElement.classList.add("erro");
      }
      mostrarFeedback("Digite seu e-mail para entrar.");
      if (emailInput) emailInput.focus();
      return;
    }

    if (!validarEmail(email)) {
      if (emailInput && emailInput.parentElement) {
        emailInput.parentElement.classList.add("erro");
      }
      mostrarFeedback("Informe um endereço de e-mail válido.");
      if (emailInput) emailInput.focus();
      return;
    }

    if (!senha) {
      if (senhaInput && senhaInput.parentElement) {
        senhaInput.parentElement.classList.add("erro");
      }
      mostrarFeedback("Digite sua senha.");
      if (senhaInput) senhaInput.focus();
      return;
    }

    if (senha.length < MIN_SENHA) {
      if (senhaInput && senhaInput.parentElement) {
        senhaInput.parentElement.classList.add("erro");
      }
      mostrarFeedback(`A senha deve ter pelo menos ${MIN_SENHA} caracteres.`);
      if (senhaInput) senhaInput.focus();
      return;
    }

    if (senha.length > MAX_SENHA) {
      if (senhaInput && senhaInput.parentElement) {
        senhaInput.parentElement.classList.add("erro");
      }
      mostrarFeedback(`A senha deve ter no máximo ${MAX_SENHA} caracteres.`);
      if (senhaInput) senhaInput.focus();
      return;
    }

    const utilizadorSalvo = buscarUtilizadorPorEmail(email);

    if (!utilizadorSalvo) {
      if (emailInput && emailInput.parentElement) {
        emailInput.parentElement.classList.add("erro");
      }
      mostrarFeedback("Nenhuma conta encontrada com este e-mail. Por favor, registre-se primeiro.");
      return;
    }

    if (senha !== utilizadorSalvo.senha) {
      if (emailInput && emailInput.parentElement) {
        emailInput.parentElement.classList.add("erro");
      }
      if (senhaInput && senhaInput.parentElement) {
        senhaInput.parentElement.classList.add("erro");
      }
      mostrarFeedback("E-mail ou senha incorretos.");
      return;
    }

    const dadosSessaoAtiva = {
      nome: utilizadorSalvo.nome || "",
      dataNascimento: utilizadorSalvo.dataNascimento || "",
      cpf: utilizadorSalvo.cpf || "",
      bairro: utilizadorSalvo.bairro || "",
      email: utilizadorSalvo.email || "",
      telefone: utilizadorSalvo.telefone || ""
    };

    localStorage.setItem(CHAVE_SESSAO, JSON.stringify(dadosSessaoAtiva));
    localStorage.setItem("isLoggedIn", "true");

    if (lembrarCheckbox && lembrarCheckbox.checked) {
      localStorage.setItem(STORAGE_EMAIL_KEY, email);
    } else {
      localStorage.removeItem(STORAGE_EMAIL_KEY);
    }

    mostrarFeedback(
      `Login válido! Bem-vindo(a), ${utilizadorSalvo.nome || "usuário"}. Redirecionando...`,
      "sucesso"
    );

    setTimeout(() => {
      window.location.href = "./home.html";
    }, 800);
  });
}

if (esqueciSenhaLink) {
  esqueciSenhaLink.addEventListener("click", (event) => {
    event.preventDefault();
    abrirModalRecuperar();
  });
}

if (fecharRecuperarBtn) {
  fecharRecuperarBtn.addEventListener("click", fecharModalRecuperar);
}

if (recuperarModal) {
  recuperarModal.addEventListener("click", (event) => {
    if (event.target === recuperarModal) {
      fecharModalRecuperar();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && recuperarModal && !recuperarModal.hidden) {
    fecharModalRecuperar();
  }
});

if (recuperarEmailInput) {
  recuperarEmailInput.addEventListener("input", limparFeedbackRecuperar);
}

if (recuperarForm) {
  recuperarForm.addEventListener("submit", (event) => {
    event.preventDefault();
    limparFeedbackRecuperar();

    const emailRecuperacao = recuperarEmailInput ? recuperarEmailInput.value.trim() : "";

    if (!emailRecuperacao) {
      if (recuperarEmailInput && recuperarEmailInput.parentElement) {
        recuperarEmailInput.parentElement.classList.add("erro");
      }
      mostrarFeedbackRecuperar("Digite o e-mail para enviar o link.");
      if (recuperarEmailInput) recuperarEmailInput.focus();
      return;
    }

    if (!validarEmail(emailRecuperacao)) {
      if (recuperarEmailInput && recuperarEmailInput.parentElement) {
        recuperarEmailInput.parentElement.classList.add("erro");
      }
      mostrarFeedbackRecuperar("Informe um e-mail válido.");
      if (recuperarEmailInput) recuperarEmailInput.focus();
      return;
    }

    const utilizadorSalvo = buscarUtilizadorPorEmail(emailRecuperacao);

    if (utilizadorSalvo && typeof utilizadorSalvo.senha === "string") {
      mostrarFeedbackRecuperar(
        `Instruções enviadas! Lembrete: a sua senha cadastrada possui ${utilizadorSalvo.senha.length} caracteres.`,
        "sucesso"
      );
    } else {
      mostrarFeedbackRecuperar(
        `Se ${emailRecuperacao} estiver cadastrado, enviaremos as instruções.`,
        "sucesso"
      );
    }

    setTimeout(() => {
      fecharModalRecuperar();
    }, 2200);
  });
}

carregarEmailSalvo();