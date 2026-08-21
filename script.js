const botaoTema = document.querySelector("#botaoTema");


// Verifica se o usuário já escolheu um tema anteriormente
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "escuro") {
    document.body.classList.add("tema-escuro");
    atualizarBotaoTema();
}


// Troca o tema quando o botão é clicado
botaoTema.addEventListener("click", () => {

    document.body.classList.toggle("tema-escuro");

    const temaEscuroAtivado =
        document.body.classList.contains("tema-escuro");

    if (temaEscuroAtivado) {
        localStorage.setItem("tema", "escuro");
    } else {
        localStorage.setItem("tema", "claro");
    }

    atualizarBotaoTema();
});


// Atualiza o ícone e a descrição do botão
function atualizarBotaoTema() {

    const temaEscuroAtivado =
        document.body.classList.contains("tema-escuro");

    if (temaEscuroAtivado) {

        botaoTema.textContent = "☀️";

        botaoTema.setAttribute(
            "aria-label",
            "Ativar tema claro"
        );

    } else {

        botaoTema.textContent = "🌙";

        botaoTema.setAttribute(
            "aria-label",
            "Ativar tema escuro"
        );
    }
}