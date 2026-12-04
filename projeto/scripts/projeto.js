const RECEITAS = [
  {
    id: "sanduiche-divertido",
    nome: "Sanduíche Divertido com Manga",
    imagem: "imagens/sanduiche-divertido.jpeg",
    alt: "Lancheira com sanduíche em formato de estrela, cubos de manga, iogurte natural e mirtilos",
    publico: "infantil",
    etiquetaIdade: "Crianças (3+ anos)",
    categoria: "salgado",
    tempo: "10 min",
    descricao: "Pão integral cortado em estrela com queijo e peito de peru, acompanhado de manga em cubos, iogurte natural e mirtilos."
  },
  {
    id: "wrap-frango",
    nome: "Wrap de Frango com Legumes",
    imagem: "imagens/wrap-frango.jpeg",
    alt: "Wrap integral cortado ao meio com frango, alface e cenoura ralada, acompanhado de uvas verdes",
    publico: "adolescente",
    etiquetaIdade: "Adolescentes (11+ anos)",
    categoria: "salgado",
    tempo: "15 min",
    descricao: "Tortilha integral recheada com frango desfiado, alface fresca e cenoura ralada, servida com uvas sem semente."
  },
  {
    id: "mini-muffins",
    nome: "Mini Muffins de Aveia e Banana",
    imagem: "imagens/mini-muffins.jpeg",
    alt: "Mini muffins de aveia e banana em forminhas de silicone ao lado de uma banana e um potinho de mel",
    publico: "infantil",
    etiquetaIdade: "Todas as idades",
    categoria: "doce",
    tempo: "25 min",
    descricao: "Bolinhos assados de aveia em flocos e banana madura, ideais para variar o lanche sem excesso de açúcar."
  }
];

const ITENS_LOJA = [
  {
    id: "lancheira-termica",
    nome: "Lancheira Térmica",
    imagem: "imagens/lancheira-termica.jpeg",
    alt: "Lancheira térmica cinza com detalhes em azul-marinho e revestimento interno prateado",
    categoria: "termica-hidratacao",
    etiqueta: "Conservação térmica",
    descricao: "Ajuda a manter a temperatura dos alimentos durante o período escolar, com interior de fácil limpeza e alça reforçada."
  },
  {
    id: "garrafa-antivazamento",
    nome: "Garrafa Antivazamento 500ml",
    imagem: "imagens/garrafa-antivazamento.jpeg",
    alt: "Garrafa de água azul-turquesa de 500ml com trava de segurança e alça lateral",
    categoria: "termica-hidratacao",
    etiqueta: "Hidratação diária",
    descricao: "Capacidade de 500ml com vedação segura e trava para evitar vazamentos dentro da mochila ou lancheira."
  },
  {
    id: "kit-potes",
    nome: "Kit de Potes com Divisórias",
    imagem: "imagens/kit-potes.jpeg",
    alt: "Dois potes transparentes empilháveis com tampa verde-oliva, travas azuis e divisórias internas",
    categoria: "organizacao",
    etiqueta: "Organização modular",
    descricao: "Potes empilháveis com divisórias que separam lanches principais, frutas e acompanhamentos sem misturar sabores."
  },
  {
    id: "talheres-portateis",
    nome: "Talheres Portáteis com Estojo",
    imagem: "imagens/talheres-portateis.jpeg",
    alt: "Garfo e colher de aço inoxidável guardados dentro de um estojo bege compacto",
    categoria: "organizacao",
    etiqueta: "Higiene e praticidade",
    descricao: "Garfo e colher em aço inoxidável acomodados em estojo compacto para manter os talheres protegidos até a hora do lanche."
  }
];

const COMBINACOES = [
  {
    publico: "infantil",
    lanche: "Sanduíche Divertido com Manga",
    fruta: "Cubos de manga + mirtilos",
    bebida: "Água fresca na garrafa de 500ml"
  },
  {
    publico: "infantil",
    lanche: "Mini Muffins de Aveia e Banana",
    fruta: "Banana ou maçã fatiada com limão",
    bebida: "Água fresca na garrafa de 500ml"
  },
  {
    publico: "adolescente",
    lanche: "Wrap de Frango com Legumes",
    fruta: "Uvas verdes sem semente",
    bebida: "Água fresca na garrafa de 500ml"
  },
  {
    publico: "adolescente",
    lanche: "Pão integral com queijo e ovo mexido",
    fruta: "Gomos de tangerina ou banana",
    bebida: "Água fresca na garrafa de 500ml"
  }
];

const CHAVE_FAVORITOS = "merendaPraticaFavoritos";
const CHAVE_KIT = "merendaPraticaKit";
const CHAVE_SUGESTOES = "merendaPraticaSugestoes";

function atualizarAnoRodape() {
  const elementoAno = document.getElementById("ano-atual");
  if (elementoAno) {
    elementoAno.textContent = `${new Date().getFullYear()}`;
  }
}

function configurarMenuMobile() {
  const botaoMenu = document.getElementById("botao-menu");
  const navegacao = document.getElementById("navegacao-principal");

  if (!botaoMenu || !navegacao) {
    return;
  }

  botaoMenu.addEventListener("click", () => {
    const estaAberto = navegacao.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", `${estaAberto}`);
  });
}

function obterListaStorage(chave) {
  const bruto = localStorage.getItem(chave);
  if (!bruto) {
    return [];
  }
  return JSON.parse(bruto);
}

function salvarListaStorage(chave, lista) {
  localStorage.setItem(chave, JSON.stringify(lista));
}

function atualizarContadorFavoritos(favoritos) {
  const contador = document.getElementById("contador-favoritos");
  if (contador) {
    contador.textContent = `Favoritos salvos: ${favoritos.length}`;
  }
}

function renderizarReceitas(filtro = "todas") {
  const grade = document.getElementById("grade-receitas");
  if (!grade) {
    return;
  }

  const favoritos = obterListaStorage(CHAVE_FAVORITOS);
  atualizarContadorFavoritos(favoritos);

  const receitasFiltradas = RECEITAS.filter((receita) => {
    if (filtro === "todas") {
      return true;
    }
    if (filtro === "doce") {
      return receita.categoria === "doce";
    }
    return receita.publico === filtro;
  });

  grade.innerHTML = receitasFiltradas
    .map((receita) => {
      const ehFavorito = favoritos.includes(receita.id);
      const textoBotao = ehFavorito ? "Favoritado" : "Favoritar";
      const classeBotao = ehFavorito ? "botao botao-primario" : "botao botao-secundario";

      return `
        <article class="cartao">
          <img src="${receita.imagem}" alt="${receita.alt}" loading="lazy">
          <span class="cartao-meta">${receita.etiquetaIdade} • ${receita.tempo}</span>
          <h3>${receita.nome}</h3>
          <p>${receita.descricao}</p>
          <div class="cartao-acoes">
            <button type="button" class="${classeBotao} btn-favoritar" data-id="${receita.id}">
              ${textoBotao}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function alternarFavorito(idReceita, filtroAtual) {
  const favoritos = obterListaStorage(CHAVE_FAVORITOS);
  let atualizados = [];

  if (favoritos.includes(idReceita)) {
    atualizados = favoritos.filter((item) => item !== idReceita);
  } else {
    atualizados = [...favoritos, idReceita];
  }

  salvarListaStorage(CHAVE_FAVORITOS, atualizados);
  renderizarReceitas(filtroAtual);
}

function configurarPaginaReceitas() {
  const grade = document.getElementById("grade-receitas");
  const botoesFiltro = document.querySelectorAll("[data-filtro]");
  const formulario = document.getElementById("form-sugestao-receita");
  const mensagemRetorno = document.getElementById("mensagem-sugestao");

  if (!grade) {
    return;
  }

  let filtroAtivo = "todas";
  renderizarReceitas(filtroAtivo);

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
      botao.classList.add("ativo");
      filtroAtivo = botao.dataset.filtro;
      renderizarReceitas(filtroAtivo);
    });
  });

  grade.addEventListener("click", (evento) => {
    const botaoFav = evento.target.closest(".btn-favoritar");
    if (botaoFav) {
      alternarFavorito(botaoFav.dataset.id, filtroAtivo);
    }
  });

  if (formulario && mensagemRetorno) {
    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();

      const nome = document.getElementById("nome-receita").value.trim();
      const faixa = document.getElementById("faixa-etaria").value;
      const tempo = document.getElementById("tempo-preparo").value.trim();
      const categoria = document.getElementById("categoria-lanche").value.trim();
      const preparo = document.getElementById("ingredientes-preparo").value.trim();

      if (!nome || !faixa || !tempo || !categoria || !preparo) {
        mensagemRetorno.textContent = "Preencha os campos obrigatórios antes de enviar.";
        return;
      }

      const sugestoes = obterListaStorage(CHAVE_SUGESTOES);
      sugestoes.push({
        nome,
        faixa,
        tempo,
        categoria,
        preparo
      });
      salvarListaStorage(CHAVE_SUGESTOES, sugestoes);

      mensagemRetorno.textContent = `Sugestão "${nome}" (${tempo} min • ${categoria}) guardada neste navegador. Total de ideias enviadas: ${sugestoes.length}.`;
      formulario.reset();
    });
  }
}

function atualizarResumoKit() {
  const resumo = document.getElementById("resumo-kit");
  if (!resumo) {
    return;
  }

  const idsSelecionados = obterListaStorage(CHAVE_KIT);
  const selecionados = ITENS_LOJA.filter((item) => idsSelecionados.includes(item.id));

  if (selecionados.length === 0) {
    resumo.innerHTML = "<p>Nenhum item selecionado ainda.</p>";
    return;
  }

  const listaItens = selecionados
    .map((item) => `<li><strong>${item.nome}</strong> — ${item.etiqueta}</li>`)
    .join("");

  resumo.innerHTML = `
    <p><strong>Itens selecionados (${selecionados.length}):</strong></p>
    <ul>${listaItens}</ul>
  `;
}

function renderizarItensLoja(filtro = "todos") {
  const grade = document.getElementById("grade-itens");
  if (!grade) {
    return;
  }

  const idsKit = obterListaStorage(CHAVE_KIT);
  const itensFiltrados = ITENS_LOJA.filter((item) => {
    if (filtro === "todos") {
      return true;
    }
    return item.categoria === filtro;
  });

  grade.innerHTML = itensFiltrados
    .map((item) => {
      const noKit = idsKit.includes(item.id);
      const textoBotao = noKit ? "Remover do kit" : "Adicionar ao kit";
      const classeBotao = noKit ? "botao botao-primario" : "botao botao-secundario";

      return `
        <article class="cartao">
          <img src="${item.imagem}" alt="${item.alt}" loading="lazy">
          <span class="cartao-meta">${item.etiqueta}</span>
          <h3>${item.nome}</h3>
          <p>${item.descricao}</p>
          <div class="cartao-acoes">
            <button type="button" class="${classeBotao} btn-kit" data-id="${item.id}">
              ${textoBotao}
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  atualizarResumoKit();
}

function configurarPaginaItens() {
  const grade = document.getElementById("grade-itens");
  const botoesFiltro = document.querySelectorAll("[data-filtro-item]");

  if (!grade) {
    return;
  }

  let filtroAtual = "todos";
  renderizarItensLoja(filtroAtual);

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesFiltro.forEach((btn) => btn.classList.remove("ativo"));
      botao.classList.add("ativo");
      filtroAtual = botao.dataset.filtroItem;
      renderizarItensLoja(filtroAtual);
    });
  });

  grade.addEventListener("click", (evento) => {
    const botaoKit = evento.target.closest(".btn-kit");
    if (!botaoKit) {
      return;
    }

    const idItem = botaoKit.dataset.id;
    const idsKit = obterListaStorage(CHAVE_KIT);
    let atualizados = [];

    if (idsKit.includes(idItem)) {
      atualizados = idsKit.filter((item) => item !== idItem);
    } else {
      atualizados = [...idsKit, idItem];
    }

    salvarListaStorage(CHAVE_KIT, atualizados);
    renderizarItensLoja(filtroAtual);
  });
}

function configurarGeradorCombinacoes() {
  const botaoGerar = document.getElementById("btn-gerar-combinacao");
  const selectIdade = document.getElementById("filtro-idade-gerador");
  const caixaResultado = document.getElementById("resultado-combinacao");

  if (!botaoGerar || !selectIdade || !caixaResultado) {
    return;
  }

  botaoGerar.addEventListener("click", () => {
    const idadeEscolhida = selectIdade.value;
    const opcoes = COMBINACOES.filter((item) => {
      if (idadeEscolhida === "todas") {
        return true;
      }
      return item.publico === idadeEscolhida;
    });

    const indiceAleatorio = Math.floor(Math.random() * opcoes.length);
    const escolhida = opcoes[indiceAleatorio];

    caixaResultado.innerHTML = `
      <p><strong>Lanche principal:</strong> ${escolhida.lanche}</p>
      <p><strong>Fruta:</strong> ${escolhida.fruta}</p>
      <p><strong>Hidratação:</strong> ${escolhida.bebida}</p>
    `;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  atualizarAnoRodape();
  configurarMenuMobile();
  configurarGeradorCombinacoes();
  configurarPaginaReceitas();
  configurarPaginaItens();
});