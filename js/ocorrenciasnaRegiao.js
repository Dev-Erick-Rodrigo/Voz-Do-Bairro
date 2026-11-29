document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.cardOcorrencia'));
  const inputPesquisa = document.getElementById('pesquisaRegiao');
  const toast = document.getElementById('toastMensagem');
  let timerToast = null;

  function mostrarMensagem(texto) {
    toast.textContent = texto;
    toast.classList.add('visivel');
    clearTimeout(timerToast);
    timerToast = setTimeout(() => {
      toast.classList.remove('visivel');
    }, 3000);
  }

  document.querySelectorAll('.btnApoiar').forEach((btn) => {
    btn.addEventListener('click', () => {
      const spanCont = btn.querySelector('.contLikes');
      let total = parseInt(spanCont.textContent, 10) || 0;

      if (btn.classList.contains('apoiado')) {
        btn.classList.remove('apoiado');
        spanCont.textContent = total - 1;
        mostrarMensagem('Apoio removido da ocorrência.');
      } else {
        btn.classList.add('apoiado');
        spanCont.textContent = total + 1;
        mostrarMensagem('Você apoiou esta ocorrência!');
      }
    });
  });

  const comentariosPorCard = {
    1: [
      { autor: 'Mariana S.', texto: 'O lixo está acumulado desde ontem na calçada.' },
      { autor: 'Carlos E.', texto: 'Já abri protocolo na prefeitura também.' },
    ],
    2: [{ autor: 'Fernanda L.', texto: 'Muito perigoso para carros e motos à noite.' }],
    3: [{ autor: 'João P.', texto: 'A rua fica totalmente escura nesse trecho.' }],
    4: [
      { autor: 'Beatriz M.', texto: 'A água está escorrendo pela sarjeta inteira.' },
      { autor: 'Rafael T.', texto: 'Equipe técnica passou por aqui hoje cedo.' },
    ],
    5: [{ autor: 'Lucas R.', texto: 'Lixeiras novas instaladas essa semana!' }],
    6: [],
    7: [{ autor: 'Paula G.', texto: 'A via já foi totalmente liberada.' }],
    8: [{ autor: 'André V.', texto: 'Semáforo voltou a funcionar normalmente.' }],
  };

  const modal = document.getElementById('modalComentarios');
  const modalTitulo = document.getElementById('modalTituloOcorrencia');
  const listaComentariosModal = document.getElementById('listaComentariosModal');
  const formNovoComentario = document.getElementById('formNovoComentario');
  const inputNovoComentario = document.getElementById('inputNovoComentario');
  let cardAtualId = null;

  function renderizarComentarios(id) {
    const lista = comentariosPorCard[id] || [];
    listaComentariosModal.innerHTML = '';

    if (lista.length === 0) {
      listaComentariosModal.innerHTML =
        '<p class="comentarioItem">Nenhum comentário ainda. Seja o primeiro a comentar!</p>';
      return;
    }

    lista.forEach((item) => {
      const div = document.createElement('div');
      div.className = 'comentarioItem';
      div.innerHTML = `<strong>${item.autor}</strong><span>${item.texto}</span>`;
      listaComentariosModal.appendChild(div);
    });
  }

  document.querySelectorAll('.btnComentar').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.cardOcorrencia');
      cardAtualId = card.dataset.id;
      const titulo = card.querySelector('h3').textContent;
      modalTitulo.textContent = `Comentários - ${titulo}`;
      renderizarComentarios(cardAtualId);
      modal.classList.add('aberto');
      inputNovoComentario.focus();
    });
  });

  formNovoComentario.addEventListener('submit', (e) => {
    e.preventDefault();
    const texto = inputNovoComentario.value.trim();
    if (!texto || !cardAtualId) return;

    if (!comentariosPorCard[cardAtualId]) {
      comentariosPorCard[cardAtualId] = [];
    }

    comentariosPorCard[cardAtualId].push({
      autor: 'Morador(a) do Bairro',
      texto: texto,
    });

    const card = document.querySelector(`.cardOcorrencia[data-id="${cardAtualId}"]`);
    const contSpan = card.querySelector('.contComentarios');
    contSpan.textContent = comentariosPorCard[cardAtualId].length;

    inputNovoComentario.value = '';
    renderizarComentarios(cardAtualId);
    mostrarMensagem('Comentário publicado com sucesso!');
  });

  document.getElementById('fecharModalComentarios').addEventListener('click', () => {
    modal.classList.remove('aberto');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('aberto');
    }
  });

  document.querySelectorAll('.btnCompartilhar').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.cardOcorrencia');
      const titulo = card.querySelector('h3').textContent;
      const endereco = card.querySelector('.cardEndereco').textContent;
      const textoCopiado = `Voz do Bairro: ${titulo} - ${endereco}`;

      if (navigator.clipboard) {
        navigator.clipboard.writeText(textoCopiado);
      }

      mostrarMensagem('Link da ocorrência copiado para compartilhar!');
    });
  });

  let categoriaAtiva = 'todos';
  let statusAtivo = null;

  function aplicarFiltros() {
    const termo = inputPesquisa.value.toLowerCase().trim();

    cards.forEach((card) => {
      const cat = card.dataset.categoria;
      const st = card.dataset.status;
      const textoCard = card.textContent.toLowerCase();

      const bateCategoria = categoriaAtiva === 'todos' || cat === categoriaAtiva;
      const bateStatus = !statusAtivo || st === statusAtivo;
      const bateBusca = !termo || textoCard.includes(termo);

      card.style.display = bateCategoria && bateStatus && bateBusca ? 'flex' : 'none';
    });
  }

  document.querySelectorAll('#filtroCategorias .filtroBtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document
        .querySelectorAll('#filtroCategorias .filtroBtn')
        .forEach((b) => b.classList.remove('selecionado'));
      btn.classList.add('selecionado');
      categoriaAtiva = btn.dataset.categoria;
      aplicarFiltros();
    });
  });

  document.querySelectorAll('#filtroStatus .filtroStatusBtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const st = btn.dataset.status;

      if (statusAtivo === st) {
        statusAtivo = null;
        btn.classList.remove('selecionado');
      } else {
        document
          .querySelectorAll('#filtroStatus .filtroStatusBtn')
          .forEach((b) => b.classList.remove('selecionado'));
        statusAtivo = st;
        btn.classList.add('selecionado');
      }

      aplicarFiltros();
    });
  });

  inputPesquisa.addEventListener('input', aplicarFiltros);
});