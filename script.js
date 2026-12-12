const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById('senha');
const toggleSenhaBtn = document.getElementById('toggleSenha');
const mensagem = document.getElementById('mensagem');

// Alternar visibilidade da senha
toggleSenhaBtn.addEventListener('click', () => {
    const tipoAtual = senhaInput.getAttribute('type');
    if (tipoAtual === 'password') {
        senhaInput.setAttribute('type', 'text');
        toggleSenhaBtn.textContent = '🙈';
    } else {
        senhaInput.setAttribute('type', 'password');
        toggleSenhaBtn.textContent = '👁️';
    }
});

// Validação no envio do formulário
loginForm.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Evita o recarregamento da página

    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();

    // Credenciais de teste (em um sistema real, isso seria validado no back-end)
    const emailCorreto = 'admin@teste.com';
    const senhaCorreta = '123456';

    if (email === emailCorreto && senha === senhaCorreta) {
        mensagem.style.color = '#16a34a';
        mensagem.textContent = 'Login realizado com sucesso! Redirecionando...';
        
        // Simula redirecionamento após 1.5 segundo
        setTimeout(() => {
            alert('Bem-vindo ao painel!');
            // window.location.href = 'dashboard.html';
        }, 1500);
    } else {
        mensagem.style.color = '#dc2626';
        mensagem.textContent = 'E-mail ou senha incorretos.';
    }
});