const templos = [
  {
    nomeDoTemplo: "Aba Nigeria",
    localizacao: "Aba, Nigéria",
    consagracao: "2005, 7 de agosto",
    area: 11500,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Manti Utah",
    localizacao: "Manti, Utah, Estados Unidos",
    consagracao: "1888, 21 de maio",
    area: 74792,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Payson Utah",
    localizacao: "Payson, Utah, Estados Unidos",
    consagracao: "2015, 7 de junho",
    area: 96630,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x250/payson-utah-temple-celestial-room-1458545.jpg"
  },
  {
    nomeDoTemplo: "Lima Peru",
    localizacao: "Lima, Peru",
    consagracao: "1986, 10 de janeiro",
    area: 9600,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    nomeDoTemplo: "Cidade do México, México",
    localizacao: "Cidade do México, México",
    consagracao: "1983, 2 de dezembro",
    area: 116642,
    urlDaImagem: "imagens/sao-paulo.jpg"
  },
  {
    nomeDoTemplo: "Salvador Brasil",
    localizacao: "Salvador, Bahia, Brasil",
    consagracao: "2024, 20 de outubro",
    area: 29963,
    urlDaImagem: "imagens/salvador.jpg"
  },
  {
    nomeDoTemplo: "Rio de Janeiro Brasil",
    localizacao: "Rio de Janeiro, Rio de Janeiro, Brasil",
    consagracao: "2022, 5 de junho",
    area: 29966,
    urlDaImagem: "imagens/rio.jpg"
  },
  {
    nomeDoTemplo: "Brasília Brasil",
    localizacao: "Brasília, Distrito Federal, Brasil",
    consagracao: "2023, 17 de setembro",
    area: 25000,
    urlDaImagem: "imagens/brasilia.jpg"
  },
  {
    nomeDoTemplo: "Bern Suíça",
    localizacao: "Münchenbuchsee, Berna, Suíça",
    consagracao: "1955, 11 de setembro",
    area: 35568,
    urlDaImagem:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/bern-switzerland/400x250/bern-switzerland-temple-lds-784288-wallpaper.jpg"
  }
];

const gradeTemplos = document.querySelector("#grade-templos");
const tituloSecao = document.querySelector("#titulo-secao");

function obterAnoConsagracao(textoConsagracao) {
  const encontrado = textoConsagracao.match(/\d{4}/);
  return encontrado ? Number(encontrado[0]) : 0;
}

function exibirTemplos(lista) {
  gradeTemplos.innerHTML = "";

  lista.forEach((templo) => {
    const cartao = document.createElement("article");
    cartao.classList.add("cartao-templo");

    const nome = document.createElement("h3");
    nome.textContent = templo.nomeDoTemplo;

    const local = document.createElement("p");
    local.innerHTML = `<strong>Localização:</strong> ${templo.localizacao}`;

    const consagracao = document.createElement("p");
    consagracao.innerHTML = `<strong>Consagração:</strong> ${templo.consagracao}`;

    const area = document.createElement("p");
    area.innerHTML = `<strong>Área:</strong> ${templo.area.toLocaleString("pt-BR")} pés²`;

    const foto = document.createElement("img");
    foto.src = templo.urlDaImagem;
    foto.alt = templo.nomeDoTemplo;
    foto.loading = "lazy";

    cartao.append(nome, local, consagracao, area, foto);
    gradeTemplos.appendChild(cartao);
  });
}

document.querySelector("#filtro-inicio").addEventListener("click", (e) => {
  e.preventDefault();
  tituloSecao.textContent = "Todos os Templos";
  exibirTemplos(templos);
});

document.querySelector("#filtro-antigos").addEventListener("click", (e) => {
  e.preventDefault();
  tituloSecao.textContent = "Templos Antigos (antes de 1900)";
  exibirTemplos(templos.filter((t) => obterAnoConsagracao(t.consagracao) < 1900));
});

document.querySelector("#filtro-novos").addEventListener("click", (e) => {
  e.preventDefault();
  tituloSecao.textContent = "Templos Novos (após 2000)";
  exibirTemplos(templos.filter((t) => obterAnoConsagracao(t.consagracao) > 2000));
});

document.querySelector("#filtro-grandes").addEventListener("click", (e) => {
  e.preventDefault();
  tituloSecao.textContent = "Templos Grandes (+90.000 pés²)";
  exibirTemplos(templos.filter((t) => t.area > 90000));
});

document.querySelector("#filtro-pequenos").addEventListener("click", (e) => {
  e.preventDefault();
  tituloSecao.textContent = "Templos Pequenos (-10.000 pés²)";
  exibirTemplos(templos.filter((t) => t.area < 10000));
});

const menuBtn = document.querySelector("#menu-btn");
const navList = document.querySelector("#nav-list");
if (menuBtn && navList) {
  menuBtn.addEventListener("click", () => {
    navList.classList.toggle("open");
  });
}

const anoAtual = document.querySelector("#ano-atual");
const ultimaModificacao = document.querySelector("#ultima-modificacao");
if (anoAtual) anoAtual.textContent = new Date().getFullYear();
if (ultimaModificacao) ultimaModificacao.textContent = document.lastModified;

exibirTemplos(templos);