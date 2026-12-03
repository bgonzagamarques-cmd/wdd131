const produtos = [
  { id: "prod-01", nome: "Lancheira Térmica Infantil" },
  { id: "prod-02", nome: "Garrafa Antivazamento 500ml" },
  { id: "prod-03", nome: "Kit Potes Divisórios" },
  { id: "prod-04", nome: "Talheres Portáteis com Estojo" }
];

document.addEventListener("DOMContentLoaded", () => {
  const selectProduto = document.getElementById("produto");

  produtos.forEach((item) => {
    const opcao = document.createElement("option");
    opcao.value = item.id;
    opcao.textContent = item.nome;
    selectProduto.appendChild(opcao);
  });

  const anoAtual = document.getElementById("ano-atual");
  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }
});