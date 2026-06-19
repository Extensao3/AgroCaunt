/* ============================================================
   AgroCount — Tutorial guiado (passo a passo)
   Feito para usuários com pouco contato com tecnologia.
   - Aparece sozinho na PRIMEIRA vez que a pessoa entra no painel.
   - Mostra uma "luz" em cada parte importante da tela e explica
     com texto grande e simples.
   - Pode ser visto de novo a qualquer hora pelo botão de ajuda (?).
   Não precisa de internet nem de bibliotecas externas.
   ============================================================ */
(function () {
    "use strict";

    // Passos do tutorial. Cada passo aponta para uma parte da tela.
    // "alvo" pode ser uma lista: usamos o primeiro que estiver visível
    // (o menu de lado no computador OU o menu de baixo no celular).
    var passos = [
        {
            alvo: null, // tela inteira (boas-vindas)
            icone: "fa-hand-sparkles",
            titulo: "Bem-vindo ao AgroCount!",
            texto: "Vou te mostrar como usar em menos de 1 minuto. É bem fácil. Toque em “Próximo” para começar."
        },
        {
            alvo: "[data-tour='anotar']",
            icone: "fa-circle-plus",
            titulo: "Anote suas contas aqui",
            texto: "Sempre que VENDER (ganhar dinheiro) ou GASTAR, toque neste botão verde para anotar."
        },
        {
            alvo: "[data-tour='resumo']",
            icone: "fa-coins",
            titulo: "Veja como está o seu dinheiro",
            texto: "Verde é o que ENTROU. Vermelho é o que SAIU. E o amarelo mostra quanto SOBROU para você."
        },
        {
            alvo: "[data-tour='grafico']",
            icone: "fa-chart-column",
            titulo: "Acompanhe mês a mês",
            texto: "Este desenho mostra, em barras, como foi cada mês. Quanto mais alta a barra, mais dinheiro."
        },
        {
            alvo: "[data-tour='lista']",
            icone: "fa-list",
            titulo: "Suas últimas contas",
            texto: "Aqui aparecem as últimas coisas que você anotou. Toque em “Ver todas” para ver a lista completa."
        },
        {
            alvo: ["[data-tour='menu-lado']", "[data-tour='menu-baixo']"],
            icone: "fa-compass",
            titulo: "Para andar pelo programa",
            texto: "Use este menu para ir para outras telas: Início, Contas, Relatórios e Sair."
        },
        {
            alvo: null,
            icone: "fa-circle-check",
            titulo: "Pronto! Agora é com você",
            texto: "Sempre que precisar rever este passo a passo, toque no botão de ajuda “?” no canto da tela.",
            final: true
        }
    ];

    var indice = 0;
    var spot, pop;
    var CHAVE = "agrocount_tutorial_visto";

    // ---- elementos da interface do tutorial ----
    function criarElementos() {
        spot = document.createElement("div");
        spot.className = "tour-spot";

        pop = document.createElement("div");
        pop.className = "tour-pop";
        pop.setAttribute("role", "dialog");
        pop.setAttribute("aria-live", "polite");

        document.body.appendChild(spot);
        document.body.appendChild(pop);
    }

    function primeiroVisivel(alvo) {
        if (!alvo) return null;
        var lista = Array.isArray(alvo) ? alvo : [alvo];
        for (var i = 0; i < lista.length; i++) {
            var el = document.querySelector(lista[i]);
            if (el && el.getClientRects().length > 0) return el;
        }
        return null;
    }

    function mostrarPasso(i) {
        indice = i;
        var passo = passos[i];
        var el = primeiroVisivel(passo.alvo);

        // Monta o cartão de texto
        var ehInicio = i === 0;
        var ehFinal = !!passo.final;
        var botaoVoltar = ehInicio ? "" :
            '<button type="button" class="tour-btn tour-voltar">Voltar</button>';
        var textoProximo = ehFinal ? '<i class="fas fa-circle-check"></i> Comece a usar'
            : (ehInicio ? 'Próximo <i class="fas fa-arrow-right"></i>'
                        : 'Próximo <i class="fas fa-arrow-right"></i>');

        pop.innerHTML =
            '<div class="tour-pop-icon"><i class="fas ' + passo.icone + '"></i></div>' +
            '<div class="tour-step-count">Passo ' + (i + 1) + ' de ' + passos.length + '</div>' +
            '<h3 class="tour-titulo">' + passo.titulo + '</h3>' +
            '<p class="tour-texto">' + passo.texto + '</p>' +
            '<div class="tour-dots">' + bolinhas(i) + '</div>' +
            '<div class="tour-acoes">' +
                botaoVoltar +
                '<button type="button" class="tour-btn tour-proximo">' + textoProximo + '</button>' +
            '</div>' +
            (ehFinal ? '' : '<button type="button" class="tour-pular">Pular tutorial</button>');

        // Liga os botões
        var bProx = pop.querySelector(".tour-proximo");
        if (bProx) bProx.onclick = proximo;
        var bVolt = pop.querySelector(".tour-voltar");
        if (bVolt) bVolt.onclick = function () { mostrarPasso(indice - 1); };
        var bPular = pop.querySelector(".tour-pular");
        if (bPular) bPular.onclick = encerrar;

        posicionar(el);
    }

    function bolinhas(ativo) {
        var s = "";
        for (var i = 0; i < passos.length; i++) {
            s += '<span class="tour-dot' + (i === ativo ? " on" : "") + '"></span>';
        }
        return s;
    }

    function posicionar(el) {
        var margem = 10;
        if (el) {
            el.scrollIntoView({ block: "center", behavior: "smooth" });
            // espera o scroll suave terminar antes de medir
            setTimeout(function () { colocarLuz(el); }, 260);
        } else {
            // passo central (sem alvo): escurece tudo, cartão no meio
            spot.style.width = "0px";
            spot.style.height = "0px";
            spot.style.top = "50%";
            spot.style.left = "50%";
            pop.classList.add("center");
            pop.style.top = "";
            pop.style.left = "";
        }
        pop.classList.add("show");
    }

    function colocarLuz(el) {
        var r = el.getBoundingClientRect();
        var pad = 8;
        spot.style.width = (r.width + pad * 2) + "px";
        spot.style.height = (r.height + pad * 2) + "px";
        spot.style.top = (r.top - pad + window.scrollY) + "px";
        spot.style.left = (r.left - pad + window.scrollX) + "px";

        // posiciona o cartão perto do elemento
        var telaPequena = window.innerWidth <= 700;
        pop.classList.remove("center");

        if (telaPequena) {
            // no celular o cartão fica fixo embaixo (mais previsível)
            pop.classList.add("center");
            return;
        }

        var popH = pop.offsetHeight || 240;
        var popW = pop.offsetWidth || 340;
        var espacoAbaixo = window.innerHeight - r.bottom;
        var top, left;

        if (espacoAbaixo > popH + 30) {
            top = r.bottom + 16 + window.scrollY;
        } else {
            top = r.top - popH - 16 + window.scrollY;
        }
        left = r.left + r.width / 2 - popW / 2 + window.scrollX;
        // não deixar sair da tela
        left = Math.max(12, Math.min(left, window.innerWidth - popW - 12));
        top = Math.max(12 + window.scrollY, top);

        pop.style.top = top + "px";
        pop.style.left = left + "px";
    }

    function proximo() {
        if (indice < passos.length - 1) {
            mostrarPasso(indice + 1);
        } else {
            encerrar();
        }
    }

    function encerrar() {
        try { localStorage.setItem(CHAVE, "1"); } catch (e) {}
        spot.classList.remove("ativo");
        pop.classList.remove("show");
        document.body.classList.remove("tour-aberto");
        setTimeout(function () {
            if (spot && spot.parentNode) spot.parentNode.removeChild(spot);
            if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
            spot = pop = null;
        }, 250);
    }

    function iniciar() {
        if (pop) return; // já está aberto
        criarElementos();
        document.body.classList.add("tour-aberto");
        requestAnimationFrame(function () {
            spot.classList.add("ativo");
            mostrarPasso(0);
        });
    }

    // Reposiciona se a tela mudar de tamanho durante o tutorial
    window.addEventListener("resize", function () {
        if (pop) {
            var el = primeiroVisivel(passos[indice].alvo);
            if (el) colocarLuz(el);
        }
    });

    // Botão de ajuda flutuante (sempre disponível para rever o tutorial)
    function criarBotaoAjuda() {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tour-ajuda";
        b.title = "Ver o tutorial de novo";
        b.setAttribute("aria-label", "Ver o tutorial de novo");
        b.innerHTML = '<i class="fas fa-circle-question"></i><span>Ajuda</span>';
        b.onclick = iniciar;
        document.body.appendChild(b);
    }

    // ---- início ----
    document.addEventListener("DOMContentLoaded", function () {
        criarBotaoAjuda();
        var jaViu;
        try { jaViu = localStorage.getItem(CHAVE); } catch (e) { jaViu = null; }
        if (!jaViu) {
            // pequena espera para a tela carregar antes de começar
            setTimeout(iniciar, 500);
        }
    });
})();
