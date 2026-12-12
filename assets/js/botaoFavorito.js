function alternarCoracaoFavorito(botaoElement, imovelId) {
  const favoritado = botaoElement.classList.toggle('favoritado');
  botaoElement.innerText = favoritado ? '❤️ Favoritado' : '🤍 Favoritar';
  return favoritado;
}

function iniciarFavoritos() {
  const grade = document.getElementById('grade-imoveis');
  if (!grade) return;

  const sessao = typeof obterSessao === 'function' ? obterSessao() : null;
  const chave = 'imobmatch_favoritos_' + (sessao ? sessao.id : 'visitante');
  const ler = () => JSON.parse(localStorage.getItem(chave) || '[]');
  const salvar = (lista) => localStorage.setItem(chave, JSON.stringify(lista));

  function aplicarBotoes() {
    const favs = ler();
    grade.querySelectorAll('.cartao-imovel').forEach((cartao) => {
      const id = String(cartao.getAttribute('data-id'));
      const corpo = cartao.querySelector('.cartao-imovel__corpo');
      if (!corpo) return;

      let btn = cartao.querySelector('.btn-fav-extra');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-fav-extra';
        btn.style.cssText = 'margin-top:8px;border-radius:999px;padding:4px 12px;font-size:0.82rem;font-weight:600;cursor:pointer;border:1px solid #cbd5e1;';
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const ativo = alternarCoracaoFavorito(btn, id);
          const atuais = ler();
          salvar(ativo ? [...new Set([...atuais, id])] : atuais.filter((x) => x !== id));
          btn.style.background = ativo ? '#ffe4e6' : '#f1f5f9';
          btn.style.color = ativo ? '#e11d48' : '#475569';
          if (typeof mostrarToast === 'function') {
            mostrarToast(ativo ? 'Imóvel adicionado aos favoritos!' : 'Removido dos favoritos.');
          }
        });
        corpo.appendChild(btn);
      }

      const ativo = favs.includes(id);
      btn.classList.toggle('favoritado', ativo);
      btn.innerText = ativo ? '❤️ Favoritado' : '🤍 Favoritar';
      btn.style.background = ativo ? '#ffe4e6' : '#f1f5f9';
      btn.style.color = ativo ? '#e11d48' : '#475569';
    });
  }

  new MutationObserver(aplicarBotoes).observe(grade, { childList: true });
  setInterval(aplicarBotoes, 500);
  aplicarBotoes();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', iniciarFavoritos);
} else {
  iniciarFavoritos();
}
