// 1. COLE SUA CHAVE GRATUITA DO TMDB ENTRE AS ASPAS ABAIXO:
const TMDB_API_KEY = "COLE_SUA_CHAVE_TMDB_AQUI";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_CAPA = "https://image.tmdb.org/t/p/w500";
const IMG_FUNDO = "https://image.tmdb.org/t/p/original";

// BANCO DE FONTES E CRÉDITOS DE QUEM HOSPEDOU CADA VÍDEO
// Sempre que você ou um parceiro hospedar um vídeo licenciado/livre, basta adicionar aqui
// e o crédito aparece automaticamente na tela de carregamento estilo Stremio e no rodapé do player.
const fontesHospedadas = {
  padrao: {
    urlVideo: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    hospedadoPor: "Acervo Oficial CineVibe Ultra (Servidor 4K)"
  },
  // Exemplo de como cadastrar um vídeo específico com crédito para o colaborador:
  // "Vale Tudo": {
  //   urlVideo: "LINK_DO_SEU_SERVIDOR_MP4",
  //   hospedadoPor: "Carlos Silva (Parceiro Verificado)"
  // }
};

const gridTitulos = document.getElementById("grid-titulos");
const botoesCat = document.querySelectorAll(".cat-btn");
const campoBusca = document.getElementById("campo-busca");

// BUSCAR CONTEÚDO ATUALIZADO AUTOMATICAMENTE NA API OFICIAL
async function carregarCategoria(categoria) {
  let endpoint = `${BASE_URL}/trending/all/day?api_key=${TMDB_API_KEY}&language=pt-BR`;
  let tituloSecao = "Em Alta Hoje (Atualizado Automaticamente)";

  if (categoria === "filmes") {
    endpoint = `${BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}&language=pt-BR&region=BR`;
    tituloSecao = "Filmes em Cartaz e Lançamentos do Cinema";
  } else if (categoria === "series") {
    endpoint = `${BASE_URL}/tv/on_the_air?api_key=${TMDB_API_KEY}&language=pt-BR`;
    tituloSecao = "Séries com Novos Episódios";
  } else if (categoria === "novelas") {
    // Rede 60 = TV Globo / Globoplay no banco oficial do TMDB
    endpoint = `${BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&language=pt-BR&with_networks=60&sort_by=popularity.desc`;
    tituloSecao = "Novelas da Globo & Globoplay (Atualizadas)";
  } else if (categoria === "doramas") {
    endpoint = `${BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&language=pt-BR&with_original_language=ko&sort_by=popularity.desc`;
    tituloSecao = "Doramas Coreanos em Alta";
  } else if (categoria === "desenhos") {
    endpoint = `${BASE_URL}/discover/tv?api_key=${TMDB_API_KEY}&language=pt-BR&with_genres=16&sort_by=popularity.desc`;
    tituloSecao = "Desenhos e Animações";
  }

  document.getElementById("titulo-lista").innerText = tituloSecao;

  try {
    const resposta = await fetch(endpoint);
    const dados = await resposta.json();
    const lista = dados.results || [];

    if (lista.length > 0) {
      atualizarBannerDestaque(lista[0]);
      renderizarCards(lista);
    }
  } catch (erro) {
    console.error("Erro ao sincronizar catálogo:", erro);
  }
}

// ATUALIZA O BANNER GIGANTE DO TOPO COM O PRINCIPAL LANÇAMENTO
function atualizarBannerDestaque(item) {
  const titulo = item.title || item.name;
  const sinopse = item.overview || "Assista agora com qualidade máxima 4K Ultra HD e 1080p.";
  const capaUrl = item.poster_path ? `${IMG_CAPA}${item.poster_path}` : "";
  const fundoUrl = item.backdrop_path ? `${IMG_FUNDO}${item.backdrop_path}` : capaUrl;
  const nota = item.vote_average ? item.vote_average.toFixed(1) : "9.2";

  document.getElementById("hero-titulo").innerText = titulo;
  document.getElementById("hero-sinopse").innerText = sinopse;
  document.getElementById("hero-nota").innerText = `★ ${nota}`;
  document.getElementById("hero-banner").style.backgroundImage = `url('${fundoUrl}')`;

  document.getElementById("hero-btn-assistir").onclick = () => {
    abrirPlayerStremio(titulo, capaUrl, fundoUrl);
  };
}

// RENDERIZA AS CAPAS ORIGINAIS NA GRADE
function renderizarCards(lista) {
  gridTitulos.innerHTML = "";

  lista.forEach(item => {
    if (!item.poster_path) return;

    const titulo = item.title || item.name;
    const dataLancamento = item.release_date || item.first_air_date || "2026";
    const ano = dataLancamento.split("-")[0];
    const nota = item.vote_average ? item.vote_average.toFixed(1) : "Novo";
    const capaUrl = `${IMG_CAPA}${item.poster_path}`;
    const fundoUrl = item.backdrop_path ? `${IMG_FUNDO}${item.backdrop_path}` : capaUrl;

    const card = document.createElement("div");
    card.className = "card-obra";
    card.tabIndex = 0; // Navegação por controle remoto da TV Tizen
    card.onclick = () => abrirPlayerStremio(titulo, capaUrl, fundoUrl);

    card.innerHTML = `
      <div class="card-capa">
        <img src="${capaUrl}" alt="${titulo}" loading="lazy">
        <span class="card-tag-qualidade">4K / 1080p</span>
      </div>
      <div class="card-info">
        <h3>${titulo}</h3>
        <div class="card-meta">
          <span>★ ${nota}</span>
          <span>${ano}</span>
        </div>
      </div>
    `;
    gridTitulos.appendChild(card);
  });
}

// PESQUISA GLOBAL EM TEMPO REAL (FILMES, SÉRIES, NOVELAS E DORAMAS)
let timerBusca;
campoBusca.addEventListener("input", (e) => {
  clearTimeout(timerBusca);
  const termo = e.target.value.trim();

  timerBusca = setTimeout(async () => {
    if (termo.length < 2) {
      carregarCategoria("alta");
      return;
    }
    const urlBusca = `${BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&language=pt-BR&query=${encodeURIComponent(termo)}`;
    const res = await fetch(urlBusca);
    const dados = await res.json();
    document.getElementById("titulo-lista").innerText = `Resultados para "${termo}"`;
    renderizarCards(dados.results || []);
  }, 400);
});

// TROCA DE ABAS
botoesCat.forEach(btn => {
  btn.addEventListener("click", () => {
    botoesCat.forEach(b => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    carregarCategoria(btn.getAttribute("data-categoria"));
  });
});

// PLAYER COM TELA DE CARREGAMENTO ESTILO STREMIO + CRÉDITO DO HOSPEDEIRO
let intervaloLoading;

function abrirPlayerStremio(titulo, capaUrl, fundoUrl) {
  const modal = document.getElementById("modal-player");
  const telaLoading = document.getElementById("tela-stremio-loading");
  const telaVideo = document.getElementById("tela-video");
  const video = document.getElementById("video-principal");
  const source = document.getElementById("video-source");
  const barraProgresso = document.getElementById("progresso-fill");
  const contador = document.getElementById("contador-ad");

  // Verifica se há uma hospedagem específica cadastrada para este título e puxa o crédito
  const fonte = fontesHospedadas[titulo] || fontesHospedadas.padrao;

  document.getElementById("player-titulo-filme").innerText = titulo;
  document.getElementById("player-credito-hospedeiro").innerText = `Fonte: ${fonte.hospedadoPor}`;
  document.getElementById("stremio-credito-load").innerText = `Hospedado por: ${fonte.hospedadoPor}`;
  document.getElementById("credito-final-player").innerText = fonte.hospedadoPor;

  // Configura a capa original na tela de carregamento estilo Stremio
  document.getElementById("stremio-poster").src = capaUrl;
  document.getElementById("stremio-backdrop").style.backgroundImage = `url('${fundoUrl}')`;
  document.getElementById("stremio-titulo-load").innerText = `Carregando "${titulo}" em 4K...`;

  source.src = fonte.urlVideo;
  video.load();

  modal.style.display = "flex";
  telaLoading.style.display = "flex";
  telaVideo.style.display = "none";
  barraProgresso.style.width = "0%";

  let segundos = 5;
  contador.innerText = segundos;

  clearInterval(intervaloLoading);
  intervaloLoading = setInterval(() => {
    segundos--;
    contador.innerText = segundos;
    const porcentagem = ((5 - segundos) / 5) * 100;
    barraProgresso.style.width = `${porcentagem}%`;

    if (segundos <= 0) {
      clearInterval(intervaloLoading);
      telaLoading.style.display = "none";
      telaVideo.style.display = "block";
      video.play();
    }
  }, 1000);
}

function fecharPlayer() {
  const modal = document.getElementById("modal-player");
  const video = document.getElementById("video-principal");
  clearInterval(intervaloLoading);
  video.pause();
  modal.style.display = "none";
}

// INICIA O APP CARREGANDO AS NOVIDADES AUTOMATICAMENTE
carregarCategoria("alta");