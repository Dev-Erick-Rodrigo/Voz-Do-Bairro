const formRecuperar = document.querySelector("#recuperarForm");
const emailRecuperacaoInput = document.querySelector("#emailRecuperacao");
const feedbackRecuperarEl = document.querySelector("#recuperarFeedback");

const abrirModalBtn = document.querySelector("#abrirModalRecuperar");
const modalRecuperar = document.querySelector("#modalRecuperar");
const fecharModalBtn = document.querySelector("#fecharModalRecuperar");

const modalForm = document.querySelector("#modalRecuperarForm");
const modalEmailInput = document.querySelector("#modalEmailRecuperacao");
const modalFeedbackEl = document.querySelector("#modalRecuperarFeedback");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFeedback(el, mensagem, tipo = "erro") {
  if (!el) return;
  el.textContent = mensagem;
  el.classList.toggle("sucesso", tipo === "sucesso");
}

function limparEstadoCampo(input, feedbackEl) {
  if (feedbackEl) {
    feedbackEl.textContent = "";
    feedbackEl.classList.remove("sucesso");
  }
  if (input && input.parentElement) {
    input.parentElement.classList.remove("erro");
  }
}

function validarEmail(valor) {
  return EMAIL_REGEX.test(valor.trim());
}

function validarEEnviar(email, inputEl, feedbackEl, formEl) {
  limparEstadoCampo(inputEl, feedbackEl);

  if (!email) {
    if (inputEl && inputEl.parentElement) {
      inputEl.parentElement.classList.add("erro");
    }
    setFeedback(feedbackEl, "Digite o seu e-mail cadastrado.");
    if (inputEl) inputEl.focus();
    return false;
  }

  if (!validarEmail(email)) {
    if (inputEl && inputEl.parentElement) {
      inputEl.parentElement.classList.add("erro");
    }
    setFeedback(feedbackEl, "Informe um endereço de e-mail válido.");
    if (inputEl) inputEl.focus();
    return false;
  }

  setFeedback(
    feedbackEl,
    `Se ${email} estiver cadastrado, enviaremos as instruções de recuperação.`,
    "sucesso"
  );
  if (formEl) formEl.reset();
  return true;
}

function abrirModal(emailInicial = "") {
  if (!modalRecuperar) return;
  limparEstadoCampo(modalEmailInput, modalFeedbackEl);
  modalRecuperar.hidden = false;

  if (modalEmailInput) {
    if (emailInicial) {
      modalEmailInput.value = emailInicial;
    }
    modalEmailInput.focus();
  }
}

function fecharModal() {
  if (!modalRecuperar) return;
  modalRecuperar.hidden = true;
  limparEstadoCampo(modalEmailInput, modalFeedbackEl);
  if (modalForm) modalForm.reset();
  if (abrirModalBtn) abrirModalBtn.focus();
}

// Eventos do formulário principal
if (emailRecuperacaoInput) {
  emailRecuperacaoInput.addEventListener("input", () => {
    limparEstadoCampo(emailRecuperacaoInput, feedbackRecuperarEl);
  });
}

if (formRecuperar) {
  formRecuperar.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailRecuperacaoInput ? emailRecuperacaoInput.value.trim() : "";
    validarEEnviar(email, emailRecuperacaoInput, feedbackRecuperarEl, formRecuperar);
  });
}

// Eventos do modal
if (abrirModalBtn) {
  abrirModalBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const emailAtual = emailRecuperacaoInput ? emailRecuperacaoInput.value.trim() : "";
    abrirModal(emailAtual);
  });
}

if (fecharModalBtn) {
  fecharModalBtn.addEventListener("click", fecharModal);
}

if (modalRecuperar) {
  modalRecuperar.addEventListener("click", (event) => {
    if (event.target === modalRecuperar) {
      fecharModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalRecuperar && !modalRecuperar.hidden) {
    fecharModal();
  }
});

if (modalEmailInput) {
  modalEmailInput.addEventListener("input", () => {
    limparEstadoCampo(modalEmailInput, modalFeedbackEl);
  });
}

if (modalForm) {
  modalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = modalEmailInput ? modalEmailInput.value.trim() : "";
    validarEEnviar(email, modalEmailInput, modalFeedbackEl, modalForm);
  });
}