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
const CHAVE_UTILIZADOR = "utilizadorVozDoBairro";
const CHAVE_SESSAO = "sessaoUtilizadorVozDoBairro";
const MIN_SENHA = 8;
const MAX_SENHA = 16;

function mostrarFeedback(mensagem, tipo = "erro") {
  feedbackEl.textContent = mensagem;
  feedbackEl.classList.toggle("sucesso", tipo === "sucesso");
}

function limparFeedback() {
  feedbackEl.textContent = "";
  feedbackEl.classList.remove("sucesso");
  emailInput.parentElement.classList.remove("erro");
  senhaInput.parentElement.classList.remove("erro");
}

function mostrarFeedbackRecuperar(mensagem, tipo = "erro") {
  recuperarFeedbackEl.textContent = mensagem;
  recuperarFeedbackEl.classList.toggle("sucesso", tipo === "sucesso");
}

function limparFeedbackRecuperar() {
  recuperarFeedbackEl.textContent = "";
  recuperarFeedbackEl.classList.remove("sucesso");
  recuperarEmailInput.parentElement.classList.remove("erro");
}

function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
}

function carregarEmailSalvo() {
  const emailSalvo = localStorage.getItem(STORAGE_EMAIL_KEY);
  if (emailSalvo) {
    emailInput.value = emailSalvo;
    lembrarCheckbox.checked = true;
  }
}

function abrirModalRecuperar() {
  limparFeedbackRecuperar();
  recuperarModal.hidden = false;

  const emailDigitado = emailInput.value.trim();
  if (emailDigitado) {
    recuperarEmailInput.value = emailDigitado;
  }

  recuperarEmailInput.focus();
}

function fecharModalRecuperar() {
  recuperarModal.hidden = true;
  limparFeedbackRecuperar();
  recuperarForm.reset();
  esqueciSenhaLink.focus();
}

toggleSenhaIcon.addEventListener("click", () => {
  const estaOculta = senhaInput.type === "password";
  senhaInput.type = estaOculta ? "text" : "password";

  toggleSenhaIcon.classList.toggle("bxs-lock-alt", !estaOculta);
  toggleSenhaIcon.classList.toggle("bxs-lock-open-alt", estaOculta);
});

emailInput.addEventListener("input", limparFeedback);
senhaInput.addEventListener("input", limparFeedback);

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

  if (senha.length > MAX_SENHA) {
    senhaInput.parentElement.classList.add("erro");
    mostrarFeedback(`A senha deve ter no máximo ${MAX_SENHA} caracteres.`);
    senhaInput.focus();
    return;
  }

  const utilizadorSalvoJSON = localStorage.getItem(CHAVE_UTILIZADOR);

  if (!utilizadorSalvoJSON) {
    emailInput.parentElement.classList.add("erro");
    mostrarFeedback("Nenhuma conta encontrada. Por favor, registre-se primeiro.");
    return;
  }

  const utilizadorSalvo = JSON.parse(utilizadorSalvoJSON);

  if (email !== utilizadorSalvo.email || senha !== utilizadorSalvo.senha) {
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

  if (lembrarCheckbox.checked) {
    localStorage.setItem(STORAGE_EMAIL_KEY, email);
  } else {
    localStorage.removeItem(STORAGE_EMAIL_KEY);
  }

  mostrarFeedback(
    `Login válido! Bem-vindo(a), ${utilizadorSalvo.nome}. Redirecionando...`,
    "sucesso"
  );

  setTimeout(() => {
    window.location.href = "./home.html";
  }, 800);
});

esqueciSenhaLink.addEventListener("click", (event) => {
  event.preventDefault();
  abrirModalRecuperar();
});

fecharRecuperarBtn.addEventListener("click", fecharModalRecuperar);

recuperarModal.addEventListener("click", (event) => {
  if (event.target === recuperarModal) {
    fecharModalRecuperar();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !recuperarModal.hidden) {
    fecharModalRecuperar();
  }
});

recuperarEmailInput.addEventListener("input", limparFeedbackRecuperar);

recuperarForm.addEventListener("submit", (event) => {
  event.preventDefault();
  limparFeedbackRecuperar();

  const emailRecuperacao = recuperarEmailInput.value.trim();

  if (!emailRecuperacao) {
    recuperarEmailInput.parentElement.classList.add("erro");
    mostrarFeedbackRecuperar("Digite o e-mail para enviar o link.");
    recuperarEmailInput.focus();
    return;
  }

  if (!validarEmail(emailRecuperacao)) {
    recuperarEmailInput.parentElement.classList.add("erro");
    mostrarFeedbackRecuperar("Informe um e-mail válido.");
    recuperarEmailInput.focus();
    return;
  }

  const utilizadorSalvoJSON = localStorage.getItem(CHAVE_UTILIZADOR);
  const utilizadorSalvo = utilizadorSalvoJSON
    ? JSON.parse(utilizadorSalvoJSON)
    : null;

  if (utilizadorSalvo && utilizadorSalvo.email === emailRecuperacao) {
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

carregarEmailSalvo();