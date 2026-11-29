document.addEventListener('DOMContentLoaded', async () => {
  // 1. Garante que os dados iniciais (como a corretora Ana) existam no armazenamento local
  await garantirSeed();

  // 2. Pega o formulário e o parágrafo onde exibimos mensagens de erro na tela
  const form = document.getElementById('form-login-corretor');
  const mensagemErro = document.getElementById('mensagem-erro');

  form.addEventListener('submit', async (evento) => {
    // Impede a página de recarregar e jogar e-mail/senha na barra de endereços
    evento.preventDefault();
    mensagemErro.textContent = '';

    // 3. Lê os valores digitados nos campos do formulário
    const email = form.email.value.trim().toLowerCase();
    const senha = form.senha.value;

    if (!email || !senha) {
      mensagemErro.textContent = 'Preencha e-mail e senha.';
      return;
    }

    // 4. Busca os corretores cadastrados e transforma a senha digitada em hash (igual ao cadastro.js)
    const corretores = RepoCorretores.listar();
    const senhaHash = await hashSenha(senha);

    const corretorEncontrado = corretores.find(
      (c) => c.email.toLowerCase() === email && c.senha === senhaHash
    );

    if (!corretorEncontrado) {
      mensagemErro.textContent = 'E-mail ou senha inválidos.';
      return;
    }

    // 5. Salva a sessão do corretor e abre o painel (dashboard.html)
    definirSessao({
      tipo: 'corretor',
      id: corretorEncontrado.id,
      nome: corretorEncontrado.nome
    });

    window.location.href = 'dashboard.html';
  });
});