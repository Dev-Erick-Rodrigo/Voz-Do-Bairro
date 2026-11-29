const form = document.querySelector("#loginForm");
const emailInput = document.querySelector("#email");
const senhaInput = document.querySelector("#senha");
const lembrarCheckbox = document.querySelector("#lembrarSenha");
const toggleSenhaIcon = document.querySelector("#toggleSenha");
const feedbackEl = document.querySelector("#loginFeedback");

const STORAGE_EMAIL_KEY = "vozDoBairro_emailSalvo";
const SESSION_LOGADO_KEY = "vozDoBairro_usuarioLogado";
const MIN_SENHA = 6;
const MAX_SENHA = 8;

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

  if (lembrarCheckbox.checked) {
    localStorage.setItem(STORAGE_EMAIL_KEY, email);
  } else {
    localStorage.removeItem(STORAGE_EMAIL_KEY);
  }

  sessionStorage.setItem(SESSION_LOGADO_KEY, email);

  mostrarFeedback("Login válido! Redirecionando...", "sucesso");

  setTimeout(() => {
    window.location.href = "./home.html";
  }, 800);
});

carregarEmailSalvo();