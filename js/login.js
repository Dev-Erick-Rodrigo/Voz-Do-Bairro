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

// Chaves sincronizadas com o seu script de registro
const CHAVE_LISTA_UTILIZADORES = "listaUtilizadoresVozDoBairro";
const CHAVE_UTILIZADOR_ANTIGA = "utilizadorVozDoBairro";
const CHAVE_UTILIZADOR_LEGADO = "vozDoBairro_utilizadorCadastrado";

const CHAVE_SESSAO = "vozDoBairro_usuarioLogado";          
const MIN_SENHA = 6;
const MAX_SENHA = 8;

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
  if (emailInput && emailInput.parentElement) emailInput.parentElement.classList.remove("erro");
  if (senhaInput && senhaInput.parentElement) senhaInput.parentElement.classList.remove("erro");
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

function abrirModalRecuperar() {
  if (recuperarModal) recuperarModal.hidden = false;
}

function fecharModalRecuperar() {
  if (recuperarModal) recuperarModal.hidden = true;
}

function mostrarFeedbackRecuperar(mensagem, tipo = "erro") {
  if (recuperarFeedbackEl) {
    recuperarFeedbackEl.textContent = mensagem;
    recuperarFeedbackEl.classList.toggle("sucesso", tipo === "sucesso");
  }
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

    const email = emailInput.value.trim();
    const senha = senhaInput.value;

    if (!email) {
      emailInput.parentElement.classList.add("erro");
      mostrarFeedback("Digite seu e-mail para entrar.");
      emailInput.focus();
      return;
    }

    if (!validarEmail(email)) {
      emailInput.parentElement.classList.add("erro");
      mostrarFeedback("Informe um endereço de e-mail válido.");
      emailInput.focus();
      return;
    }

    if (!senha) {
      senhaInput.parentElement.classList.add("erro");
      mostrarFeedback("Digite sua senha.");
      senhaInput.focus();
      return;
    }

    if (senha.length < MIN_SENHA) {
      senhaInput.parentElement.classList.add("erro");
      mostrarFeedback(`A senha deve ter pelo menos ${MIN_SENHA} caracteres.`);
      senhaInput.focus();
      return;
    }

    // 1. Tenta encontrar o usuário na lista de cadastros (do registro atual)
    let utilizadorSalvo = null;
    const listaUtilizadoresJSON = localStorage.getItem(CHAVE_LISTA_UTILIZADORES);
    
    if (listaUtilizadoresJSON) {
      const listaUtilizadores = JSON.parse(listaUtilizadoresJSON);
      utilizadorSalvo = listaUtilizadores.find((u) => u.email === email);
    }

    // 2. Se não achar na lista, procura nas chaves antigas/individuais para compatibilidade
    if (!utilizadorSalvo) {
      const jsonUnico = localStorage.getItem(CHAVE_UTILIZADOR_ANTIGA) || localStorage.getItem(CHAVE_UTILIZADOR_LEGADO);
      if (jsonUnico) {
        const usuarioUnico = JSON.parse(jsonUnico);
        if (usuarioUnico.email === email) {
          utilizadorSalvo = usuarioUnico;
        }
      }
    }

    // 3. Valida se encontrou o usuário e se a senha confere
    if (!utilizadorSalvo) {
      emailInput.parentElement.classList.add("erro");
      mostrarFeedback("Nenhuma conta encontrada com este e-mail. Por favor, registre-se primeiro.");
      return;
    }

    if (senha !== utilizadorSalvo.senha) {
      emailInput.parentElement.classList.add("erro");
      senhaInput.parentElement.classList.add("erro");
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

    mostrarFeedback(`Login válido! Bem-vindo(a), ${utilizadorSalvo.nome}. Redirecionando...`, "sucesso");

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
  recuperarEmailInput.addEventListener("input", () => {
    if (recuperarFeedbackEl) {
      recuperarFeedbackEl.textContent = "";
      recuperarFeedbackEl.classList.remove("sucesso");
    }
    if (recuperarEmailInput.parentElement) {
      recuperarEmailInput.parentElement.classList.remove("erro");
    }
  });
}

if (recuperarForm) {
  recuperarForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailRecuperacao = recuperarEmailInput.value.trim();

    if (recuperarEmailInput.parentElement) {
      recuperarEmailInput.parentElement.classList.remove("erro");
    }

    if (!emailRecuperacao) {
      if (recuperarEmailInput.parentElement) recuperarEmailInput.parentElement.classList.add("erro");
      mostrarFeedbackRecuperar("Digite o e-mail para enviar o link.");
      recuperarEmailInput.focus();
      return;
    }

    if (!validarEmail(emailRecuperacao)) {
      if (recuperarEmailInput.parentElement) recuperarEmailInput.parentElement.classList.add("erro");
      mostrarFeedbackRecuperar("Informe um e-mail válido.");
      recuperarEmailInput.focus();
      return;
    }

    // Busca na lista ou chaves legadas para o modal de recuperação
    let utilizadorSalvo = null;
    const listaJSON = localStorage.getItem(CHAVE_LISTA_UTILIZADORES);
    if (listaJSON) {
      const lista = JSON.parse(listaJSON);
      utilizadorSalvo = lista.find((u) => u.email === emailRecuperacao);
    }

    if (!utilizadorSalvo) {
      const unicoJSON = localStorage.getItem(CHAVE_UTILIZADOR_ANTIGA) || localStorage.getItem(CHAVE_UTILIZADOR_LEGADO);
      if (unicoJSON) {
        const unico = JSON.parse(unicoJSON);
        if (unico.email === emailRecuperacao) utilizadorSalvo = unico;
      }
    }

    if (utilizadorSalvo) {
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