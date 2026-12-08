/*
 * Voz do Bairro — página de acompanhamento
 * Depende de ocorrencias-store.js (carregue-o antes).
 */
(function () {
    'use strict';

    var Dados = window.VDBOcorrencias;
    if (!Dados) return;

    var $ = function (id) { return document.getElementById(id); };

    var DESCRICAO_STATUS = {
        'Registrada': 'Sua ocorrência foi recebida e aguarda a análise da equipe responsável. Novas atualizações serão exibidas nesta página.',
        'Em análise': 'A equipe responsável está verificando as informações da ocorrência. Novas atualizações serão exibidas nesta página.',
        'Em andamento': 'A equipe responsável já está atuando na ocorrência. Novas atualizações serão exibidas nesta página.',
        'Resolvida': 'A ocorrência foi resolvida. Obrigado por contribuir com o seu bairro.',
        'Concluída': 'A ocorrência foi concluída. Obrigado por contribuir com o seu bairro.'
    };
    var STATUS_FINAIS = ['Resolvida', 'Concluída', 'Recusada', 'Arquivada'];

    function criar(tag, classe, texto) {
        var el = document.createElement(tag);
        if (classe) el.className = classe;
        if (texto != null) el.textContent = texto;
        return el;
    }

    function limpar(el) {
        while (el.firstChild) el.removeChild(el.firstChild);
    }

    /* ---------- seletor na faixa de apresentação ---------- */

    function montarSeletor(lista, idAtual) {
        var seletor = $('seletorOcorrencia');
        limpar(seletor);
        lista.forEach(function (oc) {
            var op = criar('option', null, '#' + oc.id + ' — ' + oc.titulo);
            op.value = oc.id;
            if (oc.id === idAtual) op.selected = true;
            seletor.appendChild(op);
        });
    }

    /* ---------- partes da ocorrência ---------- */

    function montarGaleria(oc) {
        var galeria = $('ocGaleria');
        limpar(galeria);

        oc.fotos.forEach(function (src, i) {
            var link = criar('a', 'foto');
            link.href = src;
            link.setAttribute('aria-label', 'Abrir foto em tamanho maior');
            var img = criar('img');
            img.src = src;
            img.alt = 'Foto ' + (i + 1) + ' da ocorrência: ' + oc.titulo;
            img.loading = 'lazy';
            link.appendChild(img);
            galeria.appendChild(link);
        });

        if (oc.fotos.length < 2) {
            var vazio = criar('div', 'sem-foto');
            vazio.appendChild(criar('span', null, '▧'));
            vazio.appendChild(criar('p', null, oc.fotos.length
                ? 'Nenhuma outra foto foi enviada.'
                : 'Nenhuma foto foi enviada.'));
            galeria.appendChild(vazio);
        }
    }

    function montarLinhaDoTempo(oc) {
        var linha = $('ocTimeline');
        limpar(linha);

        var eventos = oc.historico;
        eventos.forEach(function (ev, i) {
            var ultimo = i === eventos.length - 1;
            var bloco = criar('div', 'evento ' + (ultimo ? 'atual' : 'concluido'));
            bloco.appendChild(criar('span', 'marcador'));
            var corpo = criar('div');
            corpo.appendChild(criar('p', null, Dados.dataHora(ev.data)));
            corpo.appendChild(criar('strong', null, ev.titulo));
            if (ev.texto) corpo.appendChild(criar('p', null, ev.texto));
            bloco.appendChild(corpo);
            linha.appendChild(bloco);
        });

        if (STATUS_FINAIS.indexOf(Dados.statusDe(oc)) === -1) {
            var futuro = criar('div', 'evento futuro');
            futuro.appendChild(criar('span', 'marcador'));
            var corpoFuturo = criar('div');
            corpoFuturo.appendChild(criar('strong', null, 'Próxima atualização'));
            corpoFuturo.appendChild(criar('p', null,
                'Novas informações serão exibidas aqui quando estiverem disponíveis.'));
            futuro.appendChild(corpoFuturo);
            linha.appendChild(futuro);
        }
    }

    function montarEtiqueta(status) {
        var etiqueta = $('ocStatusTag');
        limpar(etiqueta);
        etiqueta.appendChild(criar('span', 'ponto', '●'));
        etiqueta.appendChild(document.createTextNode(' ' + status));
    }

    /* ---------- troca de ocorrência ---------- */

    function render(oc) {
        var status = Dados.statusDe(oc);
        var ultimo = oc.historico[oc.historico.length - 1];
        var texto = DESCRICAO_STATUS[status] || (ultimo && ultimo.texto) || '';

        $('ocNumero').textContent = '#' + oc.id;
        $('ocTitulo').textContent = oc.titulo;
        $('ocLocal').textContent = oc.endereco || 'Endereço não informado';
        $('ocCategoria').textContent = oc.categoria;
        $('ocData').textContent = Dados.dataCurta(oc.criadaEm);
        $('ocDescricao').textContent = oc.descricao || 'Sem descrição.';

        montarEtiqueta(status);
        $('ocStatusNome').textContent = status;
        $('ocStatusTexto').textContent = texto;
        $('ocAviso').textContent = texto;

        montarGaleria(oc);
        montarLinhaDoTempo(oc);
    }

    function trocar(id) {
        var oc = Dados.obter(id);
        if (!oc) return;
        Dados.definirAtual(id);
        $('seletorOcorrencia').value = id;
        try {
            history.replaceState(null, '', '?id=' + encodeURIComponent(id));
        } catch (e) { /* abrindo direto do disco (file://) */ }
        render(oc);
    }

    /* ---------- início ---------- */

    function iniciar() {
        var lista = Dados.listar();
        var vazio = $('semOcorrencias');
        var detalhe = $('ocorrenciaCompleta');

        if (!lista.length) {
            vazio.hidden = false;
            detalhe.hidden = true;
            $('seletorWrap').hidden = true;
            return;
        }

        var pedido = new URLSearchParams(window.location.search).get('id');
        var id = [pedido, Dados.obterAtual(), lista[0].id].filter(function (candidato) {
            return candidato && Dados.obter(candidato);
        })[0];

        montarSeletor(lista, id);
        $('seletorOcorrencia').addEventListener('change', function () {
            trocar(this.value);
        });
        trocar(id);
    }

    iniciar();

    /* se outra aba registrar uma ocorrência, a lista atualiza */
    window.addEventListener('storage', function (e) {
        if (e.key === 'vdb:ocorrencias') {
            var atual = $('seletorOcorrencia').value;
            montarSeletor(Dados.listar(), atual);
        }
    });
})();


/*
 * Voz do Bairro — página de acompanhamento
 * Depende de ocorrencias-store.js (carregue-o antes).
 */
(function () {
    'use strict';

    var Dados = window.VDBOcorrencias;
    if (!Dados) return;

    var $ = function (id) { return document.getElementById(id); };

    var DESCRICAO_STATUS = {
        'Registrada': 'Sua ocorrência foi recebida e aguarda a análise da equipe responsável. Novas atualizações serão exibidas nesta página.',
        'Em análise': 'A equipe responsável está verificando as informações da ocorrência. Novas atualizações serão exibidas nesta página.',
        'Em andamento': 'A equipe responsável já está atuando na ocorrência. Novas atualizações serão exibidas nesta página.',
        'Resolvida': 'A ocorrência foi resolvida. Obrigado por contribuir com o seu bairro.',
        'Concluída': 'A ocorrência foi concluída. Obrigado por contribuir com o seu bairro.'
    };
    var STATUS_FINAIS = ['Resolvida', 'Concluída', 'Recusada', 'Arquivada'];

    function criar(tag, classe, texto) {
        var el = document.createElement(tag);
        if (classe) el.className = classe;
        if (texto != null) el.textContent = texto;
        return el;
    }

    function limpar(el) {
        while (el.firstChild) el.removeChild(el.firstChild);
    }

    /* ---------- seletor na faixa de apresentação ---------- */

    function montarSeletor(lista, idAtual) {
        var seletor = $('seletorOcorrencia');
        limpar(seletor);
        lista.forEach(function (oc) {
            var op = criar('option', null, '#' + oc.id + ' — ' + oc.titulo);
            op.value = oc.id;
            if (oc.id === idAtual) op.selected = true;
            seletor.appendChild(op);
        });
    }

    /* ---------- partes da ocorrência ---------- */

    function montarGaleria(oc) {
        var galeria = $('ocGaleria');
        limpar(galeria);

        oc.fotos.forEach(function (src, i) {
            var link = criar('a', 'foto');
            link.href = src;
            link.setAttribute('aria-label', 'Abrir foto em tamanho maior');
            var img = criar('img');
            img.src = src;
            img.alt = 'Foto ' + (i + 1) + ' da ocorrência: ' + oc.titulo;
            img.loading = 'lazy';
            link.appendChild(img);
            galeria.appendChild(link);
        });

        if (oc.fotos.length < 2) {
            var vazio = criar('div', 'sem-foto');
            vazio.appendChild(criar('span', null, '▧'));
            vazio.appendChild(criar('p', null, oc.fotos.length
                ? 'Nenhuma outra foto foi enviada.'
                : 'Nenhuma foto foi enviada.'));
            galeria.appendChild(vazio);
        }
    }

    function montarLinhaDoTempo(oc) {
        var linha = $('ocTimeline');
        limpar(linha);

        var eventos = oc.historico;
        eventos.forEach(function (ev, i) {
            var ultimo = i === eventos.length - 1;
            var bloco = criar('div', 'evento ' + (ultimo ? 'atual' : 'concluido'));
            bloco.appendChild(criar('span', 'marcador'));
            var corpo = criar('div');
            corpo.appendChild(criar('p', null, Dados.dataHora(ev.data)));
            corpo.appendChild(criar('strong', null, ev.titulo));
            if (ev.texto) corpo.appendChild(criar('p', null, ev.texto));
            bloco.appendChild(corpo);
            linha.appendChild(bloco);
        });

        if (STATUS_FINAIS.indexOf(Dados.statusDe(oc)) === -1) {
            var futuro = criar('div', 'evento futuro');
            futuro.appendChild(criar('span', 'marcador'));
            var corpoFuturo = criar('div');
            corpoFuturo.appendChild(criar('strong', null, 'Próxima atualização'));
            corpoFuturo.appendChild(criar('p', null,
                'Novas informações serão exibidas aqui quando estiverem disponíveis.'));
            futuro.appendChild(corpoFuturo);
            linha.appendChild(futuro);
        }
    }

    function montarEtiqueta(status) {
        var etiqueta = $('ocStatusTag');
        limpar(etiqueta);
        etiqueta.appendChild(criar('span', 'ponto', '●'));
        etiqueta.appendChild(document.createTextNode(' ' + status));
    }

    /* ---------- troca de ocorrência ---------- */

    function render(oc) {
        var status = Dados.statusDe(oc);
        var ultimo = oc.historico[oc.historico.length - 1];
        var texto = DESCRICAO_STATUS[status] || (ultimo && ultimo.texto) || '';

        $('ocNumero').textContent = '#' + oc.id;
        $('ocTitulo').textContent = oc.titulo;
        $('ocLocal').textContent = oc.endereco || 'Endereço não informado';
        $('ocCategoria').textContent = oc.categoria;
        $('ocData').textContent = Dados.dataCurta(oc.criadaEm);
        $('ocDescricao').textContent = oc.descricao || 'Sem descrição.';

        montarEtiqueta(status);
        $('ocStatusNome').textContent = status;
        $('ocStatusTexto').textContent = texto;
        $('ocAviso').textContent = texto;

        montarGaleria(oc);
        montarLinhaDoTempo(oc);
    }

    function trocar(id) {
        var oc = Dados.obter(id);
        if (!oc) return;
        Dados.definirAtual(id);
        $('seletorOcorrencia').value = id;
        try {
            history.replaceState(null, '', '?id=' + encodeURIComponent(id));
        } catch (e) { /* abrindo direto do disco (file://) */ }
        render(oc);
    }

    /* ---------- início ---------- */

    function iniciar() {
        var lista = Dados.listar();
        var vazio = $('semOcorrencias');
        var detalhe = $('ocorrenciaCompleta');

        if (!lista.length) {
            vazio.hidden = false;
            detalhe.hidden = true;
            $('seletorWrap').hidden = true;
            return;
        }

        var pedido = new URLSearchParams(window.location.search).get('id');
        var id = [pedido, Dados.obterAtual(), lista[0].id].filter(function (candidato) {
            return candidato && Dados.obter(candidato);
        })[0];

        montarSeletor(lista, id);
        $('seletorOcorrencia').addEventListener('change', function () {
            trocar(this.value);
        });
        trocar(id);
    }

    iniciar();

    /* se outra aba registrar uma ocorrência, a lista atualiza */
    window.addEventListener('storage', function (e) {
        if (e.key === 'vdb:ocorrencias') {
            var atual = $('seletorOcorrencia').value;
            montarSeletor(Dados.listar(), atual);
        }
    });
})();

/*
 * Voz do Bairro — foto ampliada dentro da página
 * Usa delegação de eventos: funciona também com fotos que o JS troca
 * quando a pessoa muda de ocorrência.
 */
(function () {
    'use strict';

    var caixa = document.createElement('div');
    caixa.className = 'lightbox';
    caixa.hidden = true;
    caixa.setAttribute('role', 'dialog');
    caixa.setAttribute('aria-modal', 'true');
    caixa.setAttribute('aria-label', 'Foto ampliada');

    var imagem = document.createElement('img');
    imagem.className = 'lightbox-img';
    imagem.alt = '';

    var fechar = document.createElement('button');
    fechar.type = 'button';
    fechar.className = 'lightbox-fechar';
    fechar.setAttribute('aria-label', 'Fechar foto');
    fechar.innerHTML = '&times;';

    caixa.appendChild(imagem);
    caixa.appendChild(fechar);
    document.body.appendChild(caixa);

    var origem = null;

    function abrir(link) {
        var miniatura = link.querySelector('img');
        imagem.src = link.getAttribute('href');
        imagem.alt = miniatura ? miniatura.alt : '';
        origem = link;
        caixa.hidden = false;
        document.body.style.overflow = 'hidden';
        fechar.focus();
    }

    function encerrar() {
        caixa.hidden = true;
        imagem.removeAttribute('src');
        document.body.style.overflow = '';
        if (origem) origem.focus();
    }

    document.addEventListener('click', function (e) {
        var link = e.target.closest ? e.target.closest('.galeria a.foto') : null;
        if (link) {
            e.preventDefault();
            abrir(link);
        }
    });

    fechar.addEventListener('click', encerrar);
    caixa.addEventListener('click', function (e) {
        if (e.target === caixa) encerrar();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !caixa.hidden) encerrar();
    });
})();

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fotos = await VDBOcorrencias.lerFotos(inputFotos.files); // já reduz o tamanho
  const oc = VDBOcorrencias.criar({ titulo, endereco, categoria, descricao, fotos });
  if (!oc) return alert('Sem espaço para salvar. Tente com menos fotos.');
  VDBOcorrencias.irParaAcompanhar(oc.id);
});