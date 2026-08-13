// ======================================
// MODO ESCURO
// ======================================

const botaoTema = document.getElementById("botaoTema");

botaoTema.addEventListener("click", function () {

    document.body.classList.toggle("modo-escuro");

    if (document.body.classList.contains("modo-escuro")) {

        botaoTema.textContent = "☀️";

    } else {

        botaoTema.textContent = "🌙";

    }

});


// ======================================
// FORMULÁRIO
// ======================================

const formulario =
    document.getElementById("formularioContato");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nome =
        document.getElementById("nome").value;

    alert(
        "Obrigado pela mensagem, " +
        nome +
        "!"
    );

    formulario.reset();

});


// ======================================
// GALERIA
// ======================================

const imagens =
    document.querySelectorAll(".galeria img");

imagens.forEach(function (imagem) {

    imagem.addEventListener("click", function () {

        alert(
            "Você clicou na imagem: " +
            imagem.alt
        );

    });

});