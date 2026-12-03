document.addEventListener("DOMContentLoaded", () => {
  const chaveContador = "totalAvaliacoesWdd131";
  const totalAnterior = Number(localStorage.getItem(chaveContador)) || 0;
  const novoTotal = totalAnterior + 1;

  localStorage.setItem(chaveContador, String(novoTotal));

  const elementoContador = document.getElementById("total-avaliacoes");
  if (elementoContador) {
    elementoContador.textContent = novoTotal;
  }

  const anoAtual = document.getElementById("ano-atual");
  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }
});