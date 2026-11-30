document.addEventListener("DOMContentLoaded", () => {
  const formRegisto = document.querySelector("#formRegisto");

  const nomeInput = document.querySelector("#nomeCompleto");
  const dataNascimentoInput = document.querySelector("#dataNascimento");
  const cpfInput = document.querySelector("#cpfUtilizador");
  const bairroInput = document.querySelector("#bairroUtilizador");
  const emailInput = document.querySelector("#emailUtilizador");
  const telefoneInput = document.querySelector("#telefoneUtilizador");
  const senhaInput = document.querySelector("#senhaUtilizador");
  const confirmaSenhaInput = document.querySelector("#confirmaSenha");
  const termosCheckbox = document.querySelector("#aceiteTermos");

  const CHAVE_UTILIZADOR = "utilizadorVozDoBairro";
  const MIN_SENHA = 8;

  function validarEmail(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
  }

  if (cpfInput) {
    cpfInput.addEventListener("input", (evento) => {
      let valor = evento.target.value.replace(/\D/g, "");
      if (valor.length > 11) valor = valor.slice(0, 11);
      valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
      valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
      valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
      evento.target.value = valor;
    });
  }

  if (telefoneInput) {
    telefoneInput.addEventListener("input", (evento) => {
      let valor = evento.target.value.replace(/\D/g, "");
      if (valor.length > 11) valor = valor.slice(0, 11);
      valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
      valor = valor.replace(/(\d)(\d{4})$/, "$1-$2");
      evento.target.value = valor;
    });
  }

  if (formRegisto) {
    formRegisto.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const nome = nomeInput ? nomeInput.value.trim() : "";
      const dataNascimento = dataNascimentoInput ? dataNascimentoInput.value : "";
      const cpf = cpfInput ? cpfInput.value.trim() : "";
      const bairro = bairroInput ? bairroInput.value.trim() : "Não informado";
      const email = emailInput ? emailInput.value.trim() : "";
      const telefone = telefoneInput ? telefoneInput.value.trim() : "";
      const senha = senhaInput ? senhaInput.value : "";
      const confirmaSenha = confirmaSenhaInput ? confirmaSenhaInput.value : "";

      if (!nome || !email || !senha || !confirmaSenha) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
      }

      if (!validarEmail(email)) {
        alert("Informe um endereço de e-mail válido.");
        emailInput.focus();
        return;
      }

      if (senha.length < MIN_SENHA) {
        alert(`A senha deve ter pelo menos ${MIN_SENHA} caracteres.`);
        senhaInput.focus();
        return;
      }

      if (senha !== confirmaSenha) {
        alert("As senhas não coincidem. Por favor, verifique.");
        confirmaSenhaInput.focus();
        return;
      }

      if (termosCheckbox && !termosCheckbox.checked) {
        alert("Você deve aceitar os Termos de Uso e a Política de Privacidade para continuar.");
        return;
      }

      const dadosUtilizador = {
        nome,
        dataNascimento,
        cpf,
        bairro,
        email,
        telefone,
        senha
      };

      localStorage.setItem(CHAVE_UTILIZADOR, JSON.stringify(dadosUtilizador));

      alert("Conta criada com sucesso! Faça login para continuar.");
      window.location.href = "./Login.html";
    });
  }
});