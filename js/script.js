
function validarSenha() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmar").value;

    if (!nome || !email || !senha || !confirmar) {
        alert("Preencha todos os campos!");
        return false;
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        alert("Digite um e-mail válido!");
        return false;
    }

    if (senha !== confirmar) {
        alert("As senhas não são iguais!");
        return false;
    }

    alert("Cadastro realizado com sucesso!");
    return true;
}

function validarLogin() {
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    if (!email || !senha) {
        alert("Preencha o e-mail e a senha!");
        return false;
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        alert("Digite um e-mail válido!");
        return false;
    }

    alert("Login preenchido com sucesso!");
    return false;
}

function filtrarProdutos(categoria) {
    const produtos = document.querySelectorAll(".produto");

    produtos.forEach(function(produto) {
        if (categoria === "todos" || produto.dataset.categoria === categoria) {
            produto.style.display = "block";
        } else {
            produto.style.display = "none";
        }
    });
}
