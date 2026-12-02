document.addEventListener("DOMContentLoaded", () => {
  const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll("nav a");

  links.forEach((link) => {
    const destino = link.getAttribute("href");
    if (destino === paginaAtual) {
      link.style.textDecoration = "underline";
      link.style.fontWeight = "bold";
    }
  });
});

const btnCuriosidade = document.getElementById("btn-curiosidade");
const textoCuriosidade = document.getElementById("texto-curiosidade");

if (btnCuriosidade && textoCuriosidade) {
  btnCuriosidade.addEventListener("click", () => {
    textoCuriosidade.classList.toggle("escondido");

    const estaVisivel = !textoCuriosidade.classList.contains("escondido");
    btnCuriosidade.textContent = estaVisivel ? "Esconder curiosidade" : "Ver curiosidade";
  });
}

const btnOpacidade = document.getElementById("btn-opacidade");
const caixa = document.querySelector(".caixa-magic");

if (btnOpacidade && caixa) {
  btnOpacidade.addEventListener("click", () => {
    caixa.classList.toggle("modo-transparente");

    const estaTransparente = caixa.classList.contains("modo-transparente");
    btnOpacidade.textContent = estaTransparente ? "Modo leitura (escuro)" : "Modo transparente";
  });
}

// 1. Copiar código HEX ao clicar nas amostras da paleta
const amostras = document.querySelectorAll(".amostra-cor");
amostras.forEach((botao) => {
  botao.addEventListener("click", () => {
    const hex = botao.getAttribute("data-hex");
    navigator.clipboard.writeText(hex);
    const textoOriginal = botao.textContent;
    botao.textContent = "Copiado!";
    setTimeout(() => {
      botao.textContent = textoOriginal;
    }, 1500);
  });
});

// 2. Gerador de dicas de design aleatórias
const btnDica = document.getElementById("btn-dica");
const textoDica = document.getElementById("texto-dica");

const dicasDesign = [
  "Regra 60-30-10: use 60% de cor dominante, 30% de secundária e 10% de destaque.",
  "Garanta sempre alto contraste entre o texto e o fundo para facilitar a leitura.",
  "Cores análogas (vizinhas no círculo cromático) criam interfaces suaves e harmônicas.",
  "Cores complementares (opostas) são ideais para destacar botões de ação (CTA).",
  "Tons escuros reduzem o cansaço visual e valorizam elementos coloridos brilhantes."
];

if (btnDica && textoDica) {
  btnDica.addEventListener("click", () => {
    const indice = Math.floor(Math.random() * dicasDesign.length);
    textoDica.textContent = "💡 " + dicasDesign[indice];
  });
}

// 3. Navegação entre páginas pelas setas do teclado (Esquerda / Direita)
const ordemPaginas = ["index.html", "page.html", "projetc.html", "contact.html", "purple.html"];
const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
const posicaoAtual = ordemPaginas.indexOf(paginaAtual);

document.addEventListener("keydown", (evento) => {
  if (evento.target.tagName === "INPUT" || evento.target.tagName === "TEXTAREA") return;

  if (evento.key === "ArrowRight" && posicaoAtual !== -1) {
    const proxima = (posicaoAtual + 1) % ordemPaginas.length;
    window.location.href = ordemPaginas[proxima];
  } else if (evento.key === "ArrowLeft" && posicaoAtual !== -1) {
    const anterior = (posicaoAtual - 1 + ordemPaginas.length) % ordemPaginas.length;
    window.location.href = ordemPaginas[anterior];
  }
});

// 4. Validação e feedback do formulário de contato
const formContato = document.getElementById("form-contato");
const feedbackForm = document.getElementById("feedback-form");

if (formContato && feedbackForm) {
  formContato.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    feedbackForm.textContent = `Obrigado, ${nome}! Sua mensagem foi registrada com sucesso.`;
    feedbackForm.classList.remove("escondido");
    formContato.reset();
  });
}

// 5. Ano automático no rodapé
const spanAno = document.getElementById("ano-atual");
if (spanAno) {
  spanAno.textContent = new Date().getFullYear();
}

const perguntasJogo = [
  {
    pergunta: "Qual cor costuma transmitir mais calma e confiança em interfaces?",
    opcoes: [
      { texto: "Azul", correta: true },
      { texto: "Vermelho", correta: false },
      { texto: "Laranja", correta: false }
    ],
    explicacao: "O azul costuma passar sensação de tranquilidade, equilíbrio e confiança."
  },
  {
    pergunta: "Qual cor é muito associada a energia, atenção e intensidade?",
    opcoes: [
      { texto: "Vermelho", correta: true },
      { texto: "Azul Céu", correta: false },
      { texto: "Lilás", correta: false }
    ],
    explicacao: "O vermelho chama bastante atenção visual e transmite intensidade."
  },
  {
    pergunta: "Qual cor mistura energia e criatividade com um ar acolhedor?",
    opcoes: [
      { texto: "Laranja", correta: true },
      { texto: "Vinho Escuro", correta: false },
      { texto: "Azul Marinho", correta: false }
    ],
    explicacao: "O laranja une vitalidade e criatividade de forma vibrante e acolhedora."
  }
];

const perguntaEl = document.getElementById("pergunta-jogo");
const opcoesContainer = document.querySelector(".opcoes-jogo");
const resultadoEl = document.getElementById("resultado-jogo");
const placarEl = document.getElementById("placar-jogo");
const btnProxima = document.getElementById("btn-proxima-pergunta");

if (perguntaEl && opcoesContainer && resultadoEl && placarEl && btnProxima) {
  let indiceAtual = 0;
  let pontos = 0;
  let respondeuNesta = false;

  function renderizarPergunta() {
    const atual = perguntasJogo[indiceAtual];
    perguntaEl.textContent = atual.pergunta;
    opcoesContainer.innerHTML = "";
    resultadoEl.textContent = "";
    resultadoEl.classList.add("escondido");
    btnProxima.classList.add("escondido");
    respondeuNesta = false;

    atual.opcoes.forEach((opcao) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "opcao-cor";
      botao.textContent = opcao.texto;

      botao.addEventListener("click", () => {
        if (respondeuNesta) return;
        respondeuNesta = true;
        resultadoEl.classList.remove("escondido");
        btnProxima.classList.remove("escondido");

        if (opcao.correta) {
          pontos += 1;
          placarEl.textContent = `Pontos: ${pontos}`;
          resultadoEl.textContent = `Acertou! ${atual.explicacao}`;
        } else {
          resultadoEl.textContent = `Quase! ${atual.explicacao}`;
        }
      });

      opcoesContainer.appendChild(botao);
    });
  }

  btnProxima.addEventListener("click", () => {
    indiceAtual = (indiceAtual + 1) % perguntasJogo.length;
    renderizarPergunta();
  });

  renderizarPergunta();
}

const itensBusca = [
  { titulo: "Início & Mini-jogo", palavras: ["inicio", "home", "magic", "jogo", "desafio", "curiosidade"], url: "index.html" },
  { titulo: "Blue (Azul)", palavras: ["blue", "azul", "calma", "confianca"], url: "page.html" },
  { titulo: "Red (Vermelho)", palavras: ["red", "vermelho", "energia", "quente"], url: "projetc.html" },
  { titulo: "Purple (Roxo)", palavras: ["purple", "roxo", "purpura", "criatividade"], url: "purple.html" },
  { titulo: "Orange (Laranja)", palavras: ["orange", "laranja", "vibrante", "quente"], url: "contact.html" }
];

const inputPesquisa = document.getElementById("input-pesquisa");
const listaResultados = document.getElementById("resultados-pesquisa");

if (inputPesquisa && listaResultados) {
  inputPesquisa.addEventListener("input", () => {
    const termo = inputPesquisa.value.trim().toLowerCase();
    listaResultados.innerHTML = "";

    if (!termo) return;

    const filtrados = itensBusca.filter(
      (item) =>
        item.titulo.toLowerCase().includes(termo) ||
        item.palavras.some((p) => p.includes(termo))
    );

    if (filtrados.length === 0) {
      listaResultados.innerHTML = `<li class="sem-resultado">Nada encontrado para "${termo}".</li>`;
      return;
    }

    filtrados.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${item.url}">${item.titulo}</a>`;
      listaResultados.appendChild(li);
    });
  });
}