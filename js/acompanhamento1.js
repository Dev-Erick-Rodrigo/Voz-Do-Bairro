(function () {
    const OCORRENCIAS_PADRAO = [
        {
            codigo: "#VB-2025-0001",
            titulo: "Buraco na Rua das Flores",
            status: "Em análise",
            localizacao: "Rua das Flores, 123 -\nJardim das Oliveiras",
            categoria: "Vias e calçadas",
            dataCadastro: "22 de abr. de 2025",
            descricao:
                "Buraco no asfalto localizado na Rua das Flores, próximo ao número 123. O problema tem causado transtornos para os moradores e motoristas da região.",
            resumoStatus:
                "A equipe responsável está verificando as informações da ocorrência. Novas atualizações serão exibidas nesta página.",
            avisoImportante:
                "Acompanhe por aqui cada etapa do atendimento. Quando houver vistoria ou conclusão, o histórico é atualizado automaticamente.",
            fotos: [
                {
                    src: "../assets/img/buraco voz do bairro.jpeg",
                    alt: "Buraco no asfalto da Rua das Flores",
                    legenda: "Registro fotográfico enviado no cadastro"
                }
            ],
            historico: [
                {
                    estado: "concluido",
                    data: "22 de abr. de 2025 às 14h32",
                    titulo: "Ocorrência cadastrada",
                    descricao: "Sua ocorrência foi registrada no sistema com sucesso."
                },
                {
                    estado: "atual",
                    data: "23 de abr. de 2025 às 09h17",
                    titulo: "Em análise",
                    descricao: "A equipe responsável está avaliando a demanda."
                },
                {
                    estado: "futuro",
                    data: "",
                    titulo: "Próxima atualização",
                    descricao: "Novas informações serão exibidas aqui quando estiverem disponíveis."
                }
            ]
        },
        {
            codigo: "#VB-2025-0002",
            titulo: "Iluminação apagada na Praça Central",
            status: "Em andamento",
            localizacao: "Praça Central, s/n -\nCentro",
            categoria: "Iluminação pública",
            dataCadastro: "25 de abr. de 2025",
            descricao:
                "Três postes próximos ao ponto de ônibus estão sem iluminação no período noturno, reduzindo a visibilidade de quem circula pela praça.",
            resumoStatus:
                "A equipe técnica já foi acionada e está realizando a substituição das lâmpadas e reatores.",
            avisoImportante:
                "O atendimento está em execução no local. Assim que o teste noturno for concluído, o status mudará para Resolvida.",
            fotos: [
                {
                    src: "../assets/img/buraco voz do bairro.jpeg",
                    alt: "Foto da ocorrência na Praça Central",
                    legenda: "Foto anexada pela comunidade para acompanhamento"
                }
            ],
            historico: [
                {
                    estado: "concluido",
                    data: "25 de abr. de 2025 às 19h10",
                    titulo: "Ocorrência cadastrada",
                    descricao: "Relato recebido com localização confirmada."
                },
                {
                    estado: "concluido",
                    data: "26 de abr. de 2025 às 10h05",
                    titulo: "Em análise",
                    descricao: "Demanda validada pela coordenação do bairro."
                },
                {
                    estado: "atual",
                    data: "27 de abr. de 2025 às 08h40",
                    titulo: "Em andamento",
                    descricao: "Equipe de manutenção em campo."
                }
            ]
        },
        {
            codigo: "#VB-2025-0003",
            titulo: "Limpeza de boca de lobo na Rua Ipê",
            status: "Resolvida",
            localizacao: "Rua Ipê, 480 -\nVila Verde",
            categoria: "Drenagem e limpeza",
            dataCadastro: "18 de abr. de 2025",
            descricao:
                "Acúmulo de folhas e resíduos na boca de lobo próximo à esquina prejudicava o escoamento da água em dias de chuva.",
            resumoStatus:
                "Serviço concluído com desobstrução e limpeza da área. A ocorrência foi marcada como resolvida.",
            avisoImportante:
                "Caso o problema volte a ocorrer após chuvas fortes, você pode abrir um novo registro em Nova Ocorrência.",
            fotos: [],
            historico: [
                {
                    estado: "concluido",
                    data: "18 de abr. de 2025 às 11h20",
                    titulo: "Ocorrência cadastrada",
                    descricao: "Solicitação registrada no sistema."
                },
                {
                    estado: "concluido",
                    data: "19 de abr. de 2025 às 15h00",
                    titulo: "Em andamento",
                    descricao: "Equipe de limpeza designada para o trecho."
                },
                {
                    estado: "concluido",
                    data: "20 de abr. de 2025 às 16h45",
                    titulo: "Resolvida",
                    descricao: "Boca de lobo limpa e vistoriada com sucesso."
                }
            ]
        }
    ];

    function carregarOcorrencias() {
        const chavesPossiveis = [
            "ocorrenciasVozDoBairro",
            "vdb_ocorrencias",
            "ocorrencias"
        ];

        for (const chave of chavesPossiveis) {
            try {
                const raw = localStorage.getItem(chave);
                if (!raw) continue;
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed.map((item, idx) => ({
                        codigo: item.codigo || item.numero || `#VB-2025-00${idx + 10}`,
                        titulo: item.titulo || item.assunto || "Ocorrência registrada",
                        status: item.status || "Em análise",
                        localizacao: item.localizacao || item.endereco || "Endereço não informado",
                        categoria: item.categoria || "Geral",
                        dataCadastro: item.dataCadastro || item.data || "Data não informada",
                        descricao: item.descricao || "Sem descrição adicional.",
                        resumoStatus:
                            item.resumoStatus ||
                            "A equipe responsável está acompanhando os dados registrados desta ocorrência.",
                        avisoImportante:
                            item.avisoImportante ||
                            "Todas as atualizações oficiais aparecem na linha do tempo abaixo.",
                        fotos: Array.isArray(item.fotos)
                            ? item.fotos.map((f) =>
                                  typeof f === "string"
                                      ? { src: f, alt: item.titulo || "Foto", legenda: "Foto anexada" }
                                      : f
                              )
                            : item.foto
                            ? [{ src: item.foto, alt: item.titulo || "Foto", legenda: "Foto anexada" }]
                            : [],
                        historico: Array.isArray(item.historico) && item.historico.length > 0
                            ? item.historico
                            : [
                                  {
                                      estado: "concluido",
                                      data: item.dataCadastro || "Registro recente",
                                      titulo: "Ocorrência cadastrada",
                                      descricao: "Sua ocorrência foi registrada no sistema."
                                  },
                                  {
                                      estado: "atual",
                                      data: "Atualização atual",
                                      titulo: item.status || "Em análise",
                                      descricao: "Acompanhamento ativo pela plataforma."
                                  }
                              ]
                    }));
                }
            } catch (_) {
                // Ignora JSON inválido e usa padrão
            }
        }

        return OCORRENCIAS_PADRAO;
    }

    const todasOcorrencias = carregarOcorrencias();

    // Elementos principais
    const selectOcorrencia = document.getElementById("vdbSelectOcorrencia");
    const cardOcorrencia = document.getElementById("vdbCardOcorrencia");
    const copiarBtn = document.getElementById("vdbCopiarCodigo");
    const toastEl = document.getElementById("vdbToast");

    const codigoEl = document.getElementById("vdbCodigoOcorrencia");
    const badgeStatusEl = document.getElementById("vdbBadgeStatus");
    const textoStatusEl = document.getElementById("vdbTextoStatus");
    const tituloEl = document.getElementById("vdbTituloOcorrencia");
    const localizacaoEl = document.getElementById("vdbLocalizacaoOcorrencia");
    const categoriaEl = document.getElementById("vdbCategoriaOcorrencia");
    const dataEl = document.getElementById("vdbDataOcorrencia");
    const descricaoEl = document.getElementById("vdbDescricaoOcorrencia");
    const galeriaEl = document.getElementById("vdbGaleriaFotos");
    const linhaTempoEl = document.getElementById("vdbLinhaTempo");
    const statusDestaqueTextoEl = document.getElementById("vdbStatusDestaqueTexto");
    const resumoStatusEl = document.getElementById("vdbResumoStatus");
    const avisoImportanteEl = document.getElementById("vdbAvisoImportante");

    // Visualizador interno de foto
    const lightboxOverlay = document.getElementById("vdbLightboxFoto");
    const lightboxImg = document.getElementById("vdbImagemLightbox");
    const lightboxTitulo = document.getElementById("vdbTituloLightbox");
    const lightboxLegenda = document.getElementById("vdbLegendaFoto");
    const lightboxContador = document.getElementById("vdbContadorFoto");
    const lightboxFecharBtn = document.getElementById("vdbFecharLightbox");
    const lightboxZoomBtn = document.getElementById("vdbZoomFoto");
    const fotoAnteriorBtn = document.getElementById("vdbFotoAnterior");
    const fotoProximaBtn = document.getElementById("vdbFotoProxima");

    let ocorrenciaAtual = todasOcorrencias[0];
    let fotosAtuais = [];
    let indiceFotoAtual = 0;
    let zoomAtivo = false;
    let toastTimer = null;

    function mostrarToast(mensagem) {
        if (!toastEl) return;
        toastEl.textContent = mensagem;
        toastEl.classList.add("is-visivel");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.remove("is-visivel");
        }, 2200);
    }

    function aplicarClasseStatus(status) {
        if (!badgeStatusEl) return;
        badgeStatusEl.classList.remove("is-andamento", "is-resolvida");
        const normalizado = (status || "").toLowerCase();
        if (normalizado.includes("andamento")) {
            badgeStatusEl.classList.add("is-andamento");
        } else if (normalizado.includes("resolv")) {
            badgeStatusEl.classList.add("is-resolvida");
        }
    }

    // Visualizador interno de foto (reutilizado sempre que a ocorrência muda)
    function atualizarZoom(estado) {
        zoomAtivo = Boolean(estado);
        if (lightboxImg) {
            lightboxImg.classList.toggle("is-zoom", zoomAtivo);
        }
        if (lightboxZoomBtn) {
            lightboxZoomBtn.textContent = zoomAtivo ? "1.6x" : "1x";
            lightboxZoomBtn.classList.toggle("is-ativo", zoomAtivo);
        }
    }

    function renderizarFotoNoModal() {
        if (!lightboxImg || fotosAtuais.length === 0) return;
        const atual = fotosAtuais[indiceFotoAtual];
        atualizarZoom(false);

        lightboxImg.src = atual.src;
        lightboxImg.alt = atual.alt || ocorrenciaAtual.titulo || "Foto da ocorrência";

        if (lightboxTitulo) {
            lightboxTitulo.textContent = `${ocorrenciaAtual.codigo} • ${ocorrenciaAtual.titulo}`;
        }
        if (lightboxLegenda) {
            lightboxLegenda.textContent = atual.legenda || "Toque na foto para aplicar zoom.";
        }
        if (lightboxContador) {
            lightboxContador.textContent = `${indiceFotoAtual + 1} / ${fotosAtuais.length}`;
        }

        const varias = fotosAtuais.length > 1;
        if (fotoAnteriorBtn) fotoAnteriorBtn.classList.toggle("is-visivel", varias);
        if (fotoProximaBtn) fotoProximaBtn.classList.toggle("is-visivel", varias);
    }

    function abrirVisualizador(indice) {
        if (!lightboxOverlay || fotosAtuais.length === 0) return;
        indiceFotoAtual = Math.max(0, Math.min(indice, fotosAtuais.length - 1));
        renderizarFotoNoModal();

        lightboxOverlay.classList.add("is-aberto");
        lightboxOverlay.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function fecharVisualizador() {
        if (!lightboxOverlay) return;
        lightboxOverlay.classList.remove("is-aberto");
        lightboxOverlay.setAttribute("aria-hidden", "true");
        atualizarZoom(false);
        if (lightboxImg) lightboxImg.src = "";
        document.body.style.overflow = "";
    }

    // Renderiza as fotos da ocorrência selecionada e vincula o clique de abrir na página
    function renderizarFotos(fotos) {
        if (!galeriaEl) return;
        fecharVisualizador();
        galeriaEl.innerHTML = "";
        fotosAtuais = Array.isArray(fotos) ? fotos.filter((f) => f && f.src) : [];

        if (fotosAtuais.length === 0) {
            galeriaEl.innerHTML = `
                <div class="sem-foto">
                    <span>▧</span>
                    <p>Nenhuma foto<br>foi enviada.</p>
                </div>
            `;
            return;
        }

        fotosAtuais.forEach((foto, index) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "foto";
            btn.setAttribute("aria-label", `Abrir foto ${index + 1} dentro da página`);

            const img = document.createElement("img");
            img.src = foto.src;
            img.alt = foto.alt || ocorrenciaAtual.titulo || "Foto da ocorrência";

            btn.appendChild(img);
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                abrirVisualizador(index);
            });

            galeriaEl.appendChild(btn);
        });

        if (fotosAtuais.length === 1) {
            const semOutra = document.createElement("div");
            semOutra.className = "sem-foto";
            semOutra.innerHTML = `<span>▧</span><p>Nenhuma outra foto<br>foi enviada.</p>`;
            galeriaEl.appendChild(semOutra);
        }
    }

    function renderizarHistorico(historico) {
        if (!linhaTempoEl) return;
        linhaTempoEl.innerHTML = "";

        (historico || []).forEach((item) => {
            const evento = document.createElement("div");
            evento.className = `evento ${item.estado || "futuro"}`;

            const marcador = document.createElement("span");
            marcador.className = "marcador";

            const textoBox = document.createElement("div");
            if (item.data) {
                const pData = document.createElement("p");
                pData.textContent = item.data;
                textoBox.appendChild(pData);
            }

            const strongTitulo = document.createElement("strong");
            strongTitulo.textContent = item.titulo || "Atualização";
            textoBox.appendChild(strongTitulo);

            const pDesc = document.createElement("p");
            pDesc.textContent = item.descricao || "";
            textoBox.appendChild(pDesc);

            evento.appendChild(marcador);
            evento.appendChild(textoBox);
            linhaTempoEl.appendChild(evento);
        });
    }

    function selecionarOcorrencia(ocorrencia) {
        if (!ocorrencia) return;
        ocorrenciaAtual = ocorrencia;

        if (cardOcorrencia) {
            cardOcorrencia.classList.remove("is-trocando");
            void cardOcorrencia.offsetWidth;
            cardOcorrencia.classList.add("is-trocando");
        }

        if (codigoEl) codigoEl.textContent = ocorrencia.codigo;
        if (textoStatusEl) textoStatusEl.textContent = ocorrencia.status;
        aplicarClasseStatus(ocorrencia.status);

        if (tituloEl) tituloEl.textContent = ocorrencia.titulo;
        if (localizacaoEl) {
            localizacaoEl.innerHTML = (ocorrencia.localizacao || "").replace(/\n/g, "<br>");
        }
        if (categoriaEl) categoriaEl.textContent = ocorrencia.categoria;
        if (dataEl) dataEl.textContent = ocorrencia.dataCadastro;
        if (descricaoEl) descricaoEl.textContent = ocorrencia.descricao;

        if (statusDestaqueTextoEl) statusDestaqueTextoEl.textContent = ocorrencia.status;
        if (resumoStatusEl) resumoStatusEl.textContent = ocorrencia.resumoStatus;
        if (avisoImportanteEl) avisoImportanteEl.textContent = ocorrencia.avisoImportante;

        renderizarFotos(ocorrencia.fotos);
        renderizarHistorico(ocorrencia.historico);
    }

    function preencherSelecao(lista, aoTrocar) {
        if (!selectOcorrencia) return;
        selectOcorrencia.innerHTML = "";

        lista.forEach((item) => {
            const opt = document.createElement("option");
            opt.value = item.codigo;
            opt.textContent = `${item.codigo} • ${item.titulo}`;
            selectOcorrencia.appendChild(opt);
        });

        selectOcorrencia.addEventListener("change", () => {
            const selecionada = lista.find((i) => i.codigo === selectOcorrencia.value);
            if (selecionada && typeof aoTrocar === "function") {
                aoTrocar(selecionada);
            }
        });
    }

    if (copiarBtn) {
        copiarBtn.addEventListener("click", async () => {
            const codigo = codigoEl?.textContent?.trim();
            if (!codigo) return;
            try {
                await navigator.clipboard.writeText(codigo);
                mostrarToast(`Código ${codigo} copiado!`);
            } catch (_) {
                mostrarToast(`Código: ${codigo}`);
            }
        });
    }

    if (lightboxFecharBtn) {
        lightboxFecharBtn.addEventListener("click", fecharVisualizador);
    }

    if (lightboxZoomBtn) {
        lightboxZoomBtn.addEventListener("click", () => atualizarZoom(!zoomAtivo));
    }

    if (lightboxImg) {
        lightboxImg.addEventListener("click", () => atualizarZoom(!zoomAtivo));
    }

    if (fotoAnteriorBtn) {
        fotoAnteriorBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (fotosAtuais.length <= 1) return;
            indiceFotoAtual = (indiceFotoAtual - 1 + fotosAtuais.length) % fotosAtuais.length;
            renderizarFotoNoModal();
        });
    }

    if (fotoProximaBtn) {
        fotoProximaBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            if (fotosAtuais.length <= 1) return;
            indiceFotoAtual = (indiceFotoAtual + 1) % fotosAtuais.length;
            renderizarFotoNoModal();
        });
    }

    if (lightboxOverlay) {
        lightboxOverlay.addEventListener("click", (e) => {
            if (e.target === lightboxOverlay) fecharVisualizador();
        });
    }

    document.addEventListener("keydown", (e) => {
        if (!lightboxOverlay || !lightboxOverlay.classList.contains("is-aberto")) return;
        if (e.key === "Escape") fecharVisualizador();
        if (e.key === "ArrowLeft" && fotosAtuais.length > 1) {
            indiceFotoAtual = (indiceFotoAtual - 1 + fotosAtuais.length) % fotosAtuais.length;
            renderizarFotoNoModal();
        }
        if (e.key === "ArrowRight" && fotosAtuais.length > 1) {
            indiceFotoAtual = (indiceFotoAtual + 1) % fotosAtuais.length;
            renderizarFotoNoModal();
        }
    });

    preencherSelecao(todasOcorrencias, selecionarOcorrencia);
    selecionarOcorrencia(ocorrenciaAtual);
})();