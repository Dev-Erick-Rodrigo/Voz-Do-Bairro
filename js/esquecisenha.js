const formRecuperar = document.querySelector("#recuperarForm");
const emailRecuperacaoInput = document.querySelector("#emailRecuperacao");
const feedbackRecuperarEl = document.querySelector("#recuperarFeedback");

function mostrarFeedback(mensagem, tipo = "erro") {
  feedbackRecuperarEl.textContent = mensagem;
  feedbackRecuperarEl.classList.toggle("sucesso", tipo === "sucesso");
}

function limparEstado() {
  feedbackRecuperarEl.textContent = "";
  feedbackRecuperarEl.classList.remove("sucesso");
  emailRecuperacaoInput.parentElement.classList.remove("erro");
}

function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
}

emailRecuperacaoInput.addEventListener("input", limparEstado);

formRecuperar.addEventListener("submit", (event) => {
  event.preventDefault();
  limparEstado();

  const email = emailRecuperacaoInput.value.trim();

  if (!email) {
    emailRecuperacaoInput.parentElement.classList.add("erro");
    mostrarFeedback("Digite o seu e-mail cadastrado.");
    emailRecuperacaoInput.focus();
    return;
  }

  if (!validarEmail(email)) {
    emailRecuperacaoInput.parentElement.classList.add("erro");
    mostrarFeedback("Informe um endereço de e-mail válido.");
    emailRecuperacaoInput.focus();
    return;
  }

  mostrarFeedback(
    `Se ${email} estiver cadastrado, enviaremos as instruções de recuperação.`,
    "sucesso"
  );
  formRecuperar.reset();
});