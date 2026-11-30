document.addEventListener("DOMContentLoaded", () => {
  const CHAVE_SESSAO = "sessaoUtilizadorVozDoBairro";
  const CHAVE_OCORRENCIAS = "ocorrenciasVozDoBairro"; 

  const sessaoJSON = localStorage.getItem(CHAVE_SESSAO);
  const estaLogado = localStorage.getItem("isLoggedIn");

  if (!estaLogado || !sessaoJSON) {
    window.location.href = "./Login.html";
    return;
  }

  const utilizador = JSON.parse(sessaoJSON);
  const nomeEl = document.querySelector("#nomeUtilizador");
  const bairroEl = document.querySelector("#bairroUtilizador");
  const bairroTextoDinamico = document.querySelector("#bairroTextoDinamico");

  if (nomeEl && utilizador.nome) {
    const primeiroNome = utilizador.nome.split(" ")[0];
    nomeEl.textContent = primeiroNome;
  }

  if (bairroEl && utilizador.bairro) {
    bairroEl.textContent = utilizador.bairro;
  }

  if (bairroTextoDinamico && utilizador.bairro) {
    bairroTextoDinamico.textContent = utilizador.bairro;
  }

  const ocorrenciasSalvasJSON = localStorage.getItem(CHAVE_OCORRENCIAS);
  const listaOcorrencias = ocorrenciasSalvasJSON ? JSON.parse(ocorrenciasSalvasJSON) : [];

  const minhasOcorrencias = listaOcorrencias.filter(
    (oc) => oc.emailUtilizador === utilizador.email
  );

  const totalDenuncias = minhasOcorrencias.length;
  const emAndamento = minhasOcorrencias.filter(
    (oc) => oc.status === "Em andamento" || oc.status === "Sendo Resolvidos"
  ).length;

  // Seleciona os elementos visuais dos 3 cards na home.html
  const cardEsquerdaInfo = document.querySelector(".homeHeroLeftInfo"); 
  const cardDireitaInfo = document.querySelector(".homeHeroRightInfo");  

  if (cardEsquerdaInfo) {
    cardEsquerdaInfo.textContent = emAndamento;
  }

  if (cardDireitaInfo) {
    cardDireitaInfo.textContent = totalDenuncias;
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
});