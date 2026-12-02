document.addEventListener("DOMContentLoaded", () => {
  const formRegisto = document.querySelector("#formRegisto");

  const nomeInput = document.querySelector("#nomeCompleto");
  const dataNascimentoInput = document.querySelector("#dataNascimento");
  const cepInput = document.querySelector("#cepUtilizador");
  const cpfInput = document.querySelector("#cpfUtilizador");
  const bairroInput = document.querySelector("#bairroUtilizador");
  const emailInput = document.querySelector("#emailUtilizador");
  const telefoneInput = document.querySelector("#telefoneUtilizador");
  const senhaInput = document.querySelector("#senhaUtilizador");
  const confirmaSenhaInput = document.querySelector("#confirmaSenha");
  const termosCheckbox = document.querySelector("#aceiteTermos");

  const CHAVE_LISTA_UTILIZADORES = "listaUtilizadoresVozDoBairro";
  const CHAVE_UTILIZADOR_ANTIGA = "utilizadorVozDoBairro";
  const MIN_SENHA = 8;

  function validarEmail(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
  }

  // Máscara de Data de Nascimento otimizada
  if (dataNascimentoInput) {
    dataNascimentoInput.addEventListener("input", (evento) => {
      let valor = evento.target.value.replace(/\D/g, "");
      if (valor.length > 8) valor = valor.slice(0, 8);
      
      if (valor.length > 4) {
        valor = valor.replace(/^(\d{2})(\d{2})(\d{0,4})/, "$1/$2/$3");
      } else if (valor.length > 2) {
        valor = valor.replace(/^(\d{2})(\d{0,2})/, "$1/$2");
      }
      
      evento.target.value = valor;
    });
  }

  if (cepInput && bairroInput) {
    bairroInput.readOnly = true;

    cepInput.addEventListener("input", (evento) => {
      let valor = evento.target.value.replace(/\D/g, "");
      if (valor.length > 8) valor = valor.slice(0, 8);
      valor = valor.replace(/(\d{5})(\d)/, "$1-$2");
      evento.target.value = valor;
    });

    cepInput.addEventListener("blur", () => {
      const cepLimpo = cepInput.value.replace(/\D/g, "");

      if (cepLimpo.length !== 8) {
        return;
      }

      fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
        .then((resposta) => resposta.json())
        .then((dados) => {
          if (dados.erro) {
            alert("CEP não encontrado. Verifique o número digitado.");
            bairroInput.value = "";
            return;
          }

          bairroInput.value = dados.bairro || "Não informado";
        })
        .catch(() => {
          console.error("Erro ao buscar o CEP.");
        });
    });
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
      const cep = cepInput ? cepInput.value.trim() : "";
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
        cep,
        cpf,
        bairro,
        email,
        telefone,
        senha
      };

      const listaExistenteJSON = localStorage.getItem(CHAVE_LISTA_UTILIZADORES);
      const listaUtilizadores = listaExistenteJSON ? JSON.parse(listaExistenteJSON) : [];

      const emailJaExiste = listaUtilizadores.some((u) => u.email === email);
      if (emailJaExiste) {
        alert("Este e-mail já está associado a uma conta existente.");
        emailInput.focus();
        return;
      }

      listaUtilizadores.push(dadosUtilizador);
      localStorage.setItem(CHAVE_LISTA_UTILIZADORES, JSON.stringify(listaUtilizadores));
      localStorage.setItem(CHAVE_UTILIZADOR_ANTIGA, JSON.stringify(dadosUtilizador));

      const modalSucesso = document.getElementById("modalSucesso");
      const botaoIrLogin = document.getElementById("botaoIrLogin");

      if (modalSucesso) {
        document.body.classList.add("modal-ativo");
        modalSucesso.hidden = false;

        if (botaoIrLogin) {
          botaoIrLogin.addEventListener("click", () => {
            window.location.href = "./Login.html";
          });
        }
      } else {
        alert("Conta criada com sucesso! Faça login para continuar.");
        window.location.href = "./Login.html";
      }
    });
  }
});