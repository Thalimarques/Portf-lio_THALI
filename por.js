// Atualiza ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
const music = document.getElementById("bg-music");
const btn = document.getElementById("play-music");

btn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    btn.textContent = "⏸ Pausar Música";
  } else {
    music.pause();
    btn.textContent = "🎵 Ativar Música";
  }
});
// Validação simples do formulário
document.getElementById("formContato").addEventListener("submit", function(e) {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const msg = document.getElementById("mensagem").value.trim();
  const retorno = document.getElementById("msgRetorno");

  if(nome && email && msg) {
    retorno.textContent = "Obrigada pela mensagem, " + nome + "! 💕";
    retorno.style.color = "#2e7d32";
    this.reset();
  } else {
    retorno.textContent = "Por favor, preencha todos os campos.";
    retorno.style.color = "#c62828";
  }
});