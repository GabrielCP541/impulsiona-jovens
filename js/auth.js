
document.addEventListener("DOMContentLoaded", () => {

    // MOSTRAR E ESCONDER SENHA
    document.querySelectorAll(".toggle-password").forEach(button => {

        button.addEventListener("click", () => {

            const input = document.getElementById(button.dataset.target);
            const icon = button.querySelector("i");

            if (input.type === "password") {
                input.type = "text";
                icon.classList.replace("fa-eye", "fa-eye-slash");
            } else {
                input.type = "password";
                icon.classList.replace("fa-eye-slash", "fa-eye");
            }

        });

    });

    // LOGIN DEMONSTRATIVO
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", event => {

            event.preventDefault();

            const email = document.getElementById("email").value.trim();
            const senha = document.getElementById("senha").value;
            const message = document.getElementById("loginMessage");

            if (!email || !senha) {
                message.textContent = "Preencha todos os campos.";
                message.className = "auth-message error";
                return;
            }

            message.textContent = "Interface funcionando! A autenticação precisa ser conectada a um sistema de usuários.";
            message.className = "auth-message success";

        });

    }

    // CADASTRO DEMONSTRATIVO
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", event => {

            event.preventDefault();

            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const senha = document.getElementById("senha").value;
            const confirmarSenha = document.getElementById("confirmarSenha").value;
            const termos = document.getElementById("termos").checked;
            const message = document.getElementById("registerMessage");

            if (!nome || !email || !senha || !confirmarSenha) {
                message.textContent = "Preencha todos os campos obrigatórios.";
                message.className = "auth-message error";
                return;
            }

            if (senha.length < 8) {
                message.textContent = "Sua senha precisa ter pelo menos 8 caracteres.";
                message.className = "auth-message error";
                return;
            }

            if (senha !== confirmarSenha) {
                message.textContent = "As senhas não são iguais.";
                message.className = "auth-message error";
                return;
            }

            if (!termos) {
                message.textContent = "Você precisa aceitar os termos de uso.";
                message.className = "auth-message error";
                return;
            }

            message.textContent = "Cadastro validado! Agora falta conectar o formulário a um banco de dados.";
            message.className = "auth-message success";

        });

    }

    // RECUPERAÇÃO DE SENHA (DEMONSTRATIVA)
    const forgotPassword = document.getElementById("forgotPassword");

    if (forgotPassword) {
        forgotPassword.addEventListener("click", event => {
            event.preventDefault();
            alert("A recuperação de senha estará disponível quando o sistema de autenticação for conectado.");
        });
    }

});
