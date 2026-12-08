(function () {
    const STORAGE_KEY = "vdb_acessibilidade";
    let estado = {
        fonte: 100,
        contraste: false,
        cinza: false,
        links: false
    };

    try {
        const salvo = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (salvo) estado = { ...estado, ...salvo };
    } catch (e) {}

    const SIMBOLOS_ACESSIBILIDADE = [
        {
            nome: "Deficiência Física",
            svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M10.5 7.5h3l.6 4.5h3.9v2h-5.6l-.5-3.2-2.2 2.4 2.7 3.8-1.6 1.2-3.4-4.7 2.1-2.3.9-4.9z"/><path d="M10.5 19.5a4.5 4.5 0 1 1 4.3-5.7l1.8.5a6.3 6.3 0 1 1-6.1-4.8v1.8a4.5 4.5 0 0 0 0 8.2z"/></svg>`
        },
        {
            nome: "Deficiência Auditiva",
            svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4a7 7 0 0 1 0 14v-2a5 5 0 0 0 0-10V4zm0 4a3 3 0 0 1 0 6v-2a1 1 0 0 0 0-2V8z"/><path d="M9.5 7.5a3.5 3.5 0 0 1 3.5 3.5c0 1.4-.6 2.3-1.4 3.2-.7.8-1.1 1.5-1.1 2.8a2.5 2.5 0 0 0 5 0h2a4.5 4.5 0 0 1-9 0c0-1.9.7-3 1.5-3.9.7-.8 1.1-1.5 1.1-2.1A1.5 1.5 0 0 0 9.5 9.5V7.5z"/></svg>`
        },
        {
            nome: "Deficiência Visual",
            svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="4.5" r="2"/><path d="M8.5 7.5h3l2 4.5 3.5 1.5-.8 1.8-4-1.7-1.4-2.8-1.5 4.5 2.8 4.5-1.7 1.1-3-4.8 1.6-5.2-1.5-3.4z"/><path d="M11.5 11.5 20.5 21" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`
        },
        {
            nome: "Baixa Visão",
            svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5C6.5 5 2.2 8.4 1 12c1.2 3.6 5.5 7 11 7s9.8-3.4 11-7c-1.2-3.6-5.5-7-11-7zm0 11.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/><circle cx="12" cy="12" r="2.2"/><path d="M4 4l16 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`
        },
        {
            nome: "Intérprete de Libras",
            svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12V7.5a1.5 1.5 0 0 1 3 0V11h1V6.5a1.5 1.5 0 0 1 3 0V11h1V8a1.5 1.5 0 0 1 3 0v5.5a5.5 5.5 0 0 1-11 0V12z"/><path d="M18 9.5c1.8.8 3 2.4 3 4.2 0 1.3-.5 2.5-1.4 3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>`
        },
        {
            nome: "Closed Caption (CC)",
            svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 10a2.2 2.2 0 1 0 0 4c.9 0 1.6-.4 2-1M17.5 10a2.2 2.2 0 1 0 0 4c.9 0 1.6-.4 2-1" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>`
        },
        {
            nome: "Audiodescrição (AD)",
            svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l3.2-10h2.2L11.6 17H9.5l-.6-2H5.7l-.6 2H3zm3.2-3.8h2.2L7.3 9.6 6.2 13.2zM13 17V7h3.2c2.5 0 4.3 1.9 4.3 5s-1.8 5-4.3 5H13zm2.1-1.9h1c1.4 0 2.3-1.1 2.3-3.1s-.9-3.1-2.3-3.1h-1v6.2z"/></svg>`
        },
        {
            nome: "Deficiência Intelectual",
            svg: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 0 0-7 7c0 2.2 1 4.2 2.6 5.5L8 20h7l.5-3.2A7 7 0 0 0 12 3zm-1 10.5c-1.4 0-2.5-1.1-2.5-2.5S9.6 8.5 11 8.5s2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5zm4.5-1a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>`
        }
    ];

    let indiceSimbolo = 0;

    function salvarEstado() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
        } catch (e) {}
    }

    function obterSrcLogo() {
        const logoExistente = document.querySelector(
            "img.homeHeaderImg, img.footerLogoImg, img.logo-imagem"
        );
        return logoExistente ? logoExistente.getAttribute("src") : "";
    }

    function aplicarEstado() {
        const html = document.documentElement;
        html.style.fontSize = estado.fonte + "%";
        html.classList.toggle("vdb-a11y-contraste", estado.contraste);
        html.classList.toggle("vdb-a11y-cinza", estado.cinza);
        html.classList.toggle("vdb-a11y-links", estado.links);

        const btnContraste = document.getElementById("vdbA11yContraste");
        const btnCinza = document.getElementById("vdbA11yCinza");
        const btnLinks = document.getElementById("vdbA11yLinks");

        if (btnContraste) btnContraste.classList.toggle("ativo", estado.contraste);
        if (btnCinza) btnCinza.classList.toggle("ativo", estado.cinza);
        if (btnLinks) btnLinks.classList.toggle("ativo", estado.links);
    }

    function atualizarSimbolo(simboloEl, legendaEl) {
        const atual = SIMBOLOS_ACESSIBILIDADE[indiceSimbolo];
        if (simboloEl) simboloEl.classList.add("vdb-a11y-troca-anim");

        setTimeout(() => {
            if (simboloEl) {
                simboloEl.innerHTML = atual.svg;
                simboloEl.setAttribute("title", atual.nome);
                simboloEl.classList.remove("vdb-a11y-troca-anim");
            }
            if (legendaEl) {
                legendaEl.textContent = atual.nome;
            }
        }, 120);
    }

    function proximoSimbolo(simboloEl, legendaEl) {
        indiceSimbolo = (indiceSimbolo + 1) % SIMBOLOS_ACESSIBILIDADE.length;
        atualizarSimbolo(simboloEl, legendaEl);
    }

    function criarWidget() {
        if (document.querySelector(".vdb-a11y-widget")) return;

        const srcLogo = obterSrcLogo();
        const primeiroSimbolo = SIMBOLOS_ACESSIBILIDADE[0];

        const miniLogoHtml = srcLogo
            ? `<span class="vdb-a11y-mini-logo" aria-hidden="true"><img src="${srcLogo}" alt=""></span>`
            : "";

        const topoLogoHtml = srcLogo
            ? `<img src="${srcLogo}" alt="" class="vdb-a11y-topo-logo" aria-hidden="true">`
            : "";

        const container = document.createElement("div");
        container.className = "vdb-a11y-widget";
        container.setAttribute("aria-label", "Ferramentas de Acessibilidade");

        container.innerHTML = `
            <div class="vdb-a11y-painel" id="vdbA11yPainel" role="dialog" aria-label="Opções de acessibilidade">
                <div class="vdb-a11y-topo">
                    <div class="vdb-a11y-topo-marca">
                        ${topoLogoHtml}
                        <div>
                            <h3>Acessibilidade</h3>
                            <small id="vdbA11yLegendaSimbolo" style="font-size:11px;color:#1e40af;display:block;line-height:1.2;">${primeiroSimbolo.nome}</small>
                        </div>
                    </div>
                    <button type="button" class="vdb-a11y-fechar" id="vdbA11yFechar" aria-label="Fechar menu de acessibilidade">&times;</button>
                </div>

                <div class="vdb-a11y-grupo-fonte">
                    <button type="button" class="vdb-a11y-btn" id="vdbA11yDiminuir" aria-label="Diminuir texto">A-</button>
                    <button type="button" class="vdb-a11y-btn" id="vdbA11yNormal" aria-label="Tamanho padrão do texto">A</button>
                    <button type="button" class="vdb-a11y-btn" id="vdbA11yAumentar" aria-label="Aumentar texto">A+</button>
                </div>

                <button type="button" class="vdb-a11y-btn" id="vdbA11yContraste">
                    <span>◐</span> Alto Contraste
                </button>

                <button type="button" class="vdb-a11y-btn" id="vdbA11yCinza">
                    <span>◑</span> Escala de Cinza
                </button>

                <button type="button" class="vdb-a11y-btn" id="vdbA11yLinks">
                    <span>🔗</span> Sublinhar Links
                </button>

                <button type="button" class="vdb-a11y-btn" id="vdbA11yLer">
                    <span>🔊</span> <span id="vdbA11yLerTexto">Ouvir Página</span>
                </button>

                <button type="button" class="vdb-a11y-btn vdb-a11y-reset" id="vdbA11yReset">
                    Restaurar Padrão
                </button>
            </div>

            <button type="button" class="vdb-a11y-toggle" id="vdbA11yToggle" aria-expanded="false" aria-controls="vdbA11yPainel" aria-label="Abrir menu de acessibilidade" title="Acessibilidade">
                <span class="vdb-a11y-simbolo-principal" id="vdbA11ySimboloPrincipal" title="${primeiroSimbolo.nome}">
                    ${primeiroSimbolo.svg}
                </span>
                ${miniLogoHtml}
            </button>
        `;

        document.body.appendChild(container);

        const toggle = document.getElementById("vdbA11yToggle");
        const painel = document.getElementById("vdbA11yPainel");
        const fechar = document.getElementById("vdbA11yFechar");
        const simboloEl = document.getElementById("vdbA11ySimboloPrincipal");
        const legendaEl = document.getElementById("vdbA11yLegendaSimbolo");

        toggle.addEventListener("click", () => {
            proximoSimbolo(simboloEl, legendaEl);
            const aberto = painel.classList.toggle("is-aberto");
            toggle.setAttribute("aria-expanded", String(aberto));
        });

        const reduzMovimento = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reduzMovimento) {
            setInterval(() => {
                proximoSimbolo(simboloEl, legendaEl);
            }, 2600);
        }

        fechar.addEventListener("click", () => {
            painel.classList.remove("is-aberto");
            toggle.setAttribute("aria-expanded", "false");
        });

        document.getElementById("vdbA11yAumentar").addEventListener("click", () => {
            if (estado.fonte < 130) {
                estado.fonte += 10;
                aplicarEstado();
                salvarEstado();
            }
        });

        document.getElementById("vdbA11yDiminuir").addEventListener("click", () => {
            if (estado.fonte > 80) {
                estado.fonte -= 10;
                aplicarEstado();
                salvarEstado();
            }
        });

        document.getElementById("vdbA11yNormal").addEventListener("click", () => {
            estado.fonte = 100;
            aplicarEstado();
            salvarEstado();
        });

        document.getElementById("vdbA11yContraste").addEventListener("click", () => {
            estado.contraste = !estado.contraste;
            aplicarEstado();
            salvarEstado();
        });

        document.getElementById("vdbA11yCinza").addEventListener("click", () => {
            estado.cinza = !estado.cinza;
            aplicarEstado();
            salvarEstado();
        });

        document.getElementById("vdbA11yLinks").addEventListener("click", () => {
            estado.links = !estado.links;
            aplicarEstado();
            salvarEstado();
        });

        const btnLer = document.getElementById("vdbA11yLer");
        const lerTexto = document.getElementById("vdbA11yLerTexto");

        btnLer.addEventListener("click", () => {
            if (!("speechSynthesis" in window)) {
                alert("Seu navegador não suporta leitura em voz alta.");
                return;
            }

            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
                btnLer.classList.remove("ativo");
                lerTexto.textContent = "Ouvir Página";
                return;
            }

            const selecao = window.getSelection().toString().trim();
            const areaPrincipal = document.querySelector("main") || document.body;
            const texto = selecao || areaPrincipal.innerText;

            const fala = new SpeechSynthesisUtterance(texto);
            fala.lang = "pt-BR";
            fala.rate = 1;

            fala.onend = () => {
                btnLer.classList.remove("ativo");
                lerTexto.textContent = "Ouvir Página";
            };

            btnLer.classList.add("ativo");
            lerTexto.textContent = "Parar Leitura";
            window.speechSynthesis.speak(fala);
        });

        document.getElementById("vdbA11yReset").addEventListener("click", () => {
            estado = { fonte: 100, contraste: false, cinza: false, links: false };
            if ("speechSynthesis" in window) window.speechSynthesis.cancel();
            btnLer.classList.remove("ativo");
            lerTexto.textContent = "Ouvir Página";
            aplicarEstado();
            salvarEstado();
        });

        aplicarEstado();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", criarWidget);
    } else {
        criarWidget();
    }
})();