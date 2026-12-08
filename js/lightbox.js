/* Abre a foto da ocorrência dentro da própria página (sem sair do site). */
(function () {
    if (window.__vdbLightbox) return; // evita carregar duas vezes
    window.__vdbLightbox = true;

    var box = document.createElement('div');
    box.className = 'lightbox';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Foto da ocorrência');
    box.innerHTML =
        '<button type="button" class="lightbox-fechar" aria-label="Fechar foto">&times;</button>' +
        '<img class="lightbox-img" alt="">';
    document.body.appendChild(box);

    var img = box.querySelector('.lightbox-img');
    var btn = box.querySelector('.lightbox-fechar');
    var origem = null;

    function abrir(mini, link) {
        origem = link || mini;
        // usa a foto que está na tela AGORA (acompanha a troca de ocorrência feita pelo JS do site)
        img.src = mini.currentSrc || mini.src;
        img.alt = mini.alt || '';
        box.hidden = false;
        document.body.style.overflow = 'hidden';
        btn.focus();
    }

    function fechar() {
        box.hidden = true;
        img.removeAttribute('src');
        document.body.style.overflow = '';
        if (origem) origem.focus();
    }

    // delegação: funciona também para fotos criadas/trocadas depois pelo JS
    document.addEventListener('click', function (e) {
        var el = e.target.closest('.galeria img, .galeria a.foto');
        if (!el) return;
        var mini = el.tagName === 'IMG' ? el : el.querySelector('img');
        if (!mini) return;
        var link = el.closest('a');
        if (link) e.preventDefault();
        abrir(mini, link);
    });

    box.addEventListener('click', function (e) {
        if (e.target !== img) fechar();
    });

    document.addEventListener('keydown', function (e) {
        if (box.hidden) return;
        if (e.key === 'Escape') fechar();
        if (e.key === 'Tab') { e.preventDefault(); btn.focus(); }
    });
})();