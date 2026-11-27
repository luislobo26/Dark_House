
/* =================================
   MENU RESPONSIVO
================================= */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {

    const aberto = mainNav.classList.toggle("open");

    menuToggle.textContent = aberto ? "×" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(aberto)
    );

});

mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        mainNav.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =================================
   ANO AUTOMÁTICO
================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =================================
   AMPLIAÇÃO DAS IMAGENS
================================= */

const imagens = document.querySelectorAll(
    ".comparison-pair figure"
);

const overlay = document.getElementById("imageOverlay");

let imagemAberta = null;


/* Abrir imagem */

function abrirImagem(figure) {

    if (imagemAberta === figure) {
        fecharImagem();
        return;
    }

    fecharImagem();

    imagemAberta = figure;

    figure.classList.add("expanded");

    overlay.classList.add("active");

    document.body.classList.add("no-scroll");

}


/* Fechar imagem */

function fecharImagem() {

    if (imagemAberta) {

        imagemAberta.classList.remove("expanded");

        imagemAberta = null;

    }

    overlay.classList.remove("active");

    document.body.classList.remove("no-scroll");

}


/* Clique e teclado */

imagens.forEach(figure => {

    figure.setAttribute("tabindex", "0");

    figure.setAttribute("role", "button");

    figure.addEventListener("click", event => {

        event.preventDefault();

        abrirImagem(figure);

    });

    figure.addEventListener("keydown", event => {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            abrirImagem(figure);

        }

    });

});


/* Fechar clicando no fundo */

overlay.addEventListener("click", fecharImagem);


/* Fechar com ESC */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        fecharImagem();

    }

});


/* =================================
   FORMULÁRIO DE CONTATO
================================= */

// Coloque aqui o e-mail oficial da empresa.

const EMAIL_EMPRESA = "";

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const dados = new FormData(contactForm);

    const nome = dados.get("nome");

    const email = dados.get("email");

    const assunto = dados.get("assunto");

    const mensagem = dados.get("mensagem");


    if (!EMAIL_EMPRESA) {

        formMessage.textContent =
            "Configure o e-mail da empresa no arquivo script.js para receber solicitações.";

        return;

    }


    const corpo =

        `Nome: ${nome}\n` +

        `E-mail: ${email}\n` +

        `Interesse: ${assunto}\n\n` +

        `Projeto:\n${mensagem}`;


    const linkEmail =

        `mailto:${EMAIL_EMPRESA}` +

        `?subject=${encodeURIComponent("Orçamento - Dark House")}` +

        `&body=${encodeURIComponent(corpo)}`;


    window.location.href = linkEmail;

});
